import {describe, expect, it, vi} from "vitest";
import {ServerQueryClient} from "./server-query.js";
import {dataSetId} from "../../types.js";
import type {DataSetLookup} from "../../lookup.js";

function makeLookup(id: string): DataSetLookup {
  return { dataSetId: dataSetId(id), operations: [] };
}

function mockFetch(body: unknown, status = 200): typeof globalThis.fetch {
  return vi.fn().mockResolvedValue({
    ok: status >= 200 && status < 300,
    status,
    json: () => Promise.resolve(body),
    text: () => Promise.resolve(JSON.stringify(body)),
  });
}

describe("ServerQueryClient", () => {
  it("POSTs DataSetLookup and returns dataset with remainingOps", async () => {
    const response = {
      result: {
        columns: [{ id: "name", name: "Name", type: "LABEL" }],
        rows: [["Alice"], ["Bob"]],
      },
      remainingOps: [],
    };
    const fetchFn = mockFetch(response);
    const client = new ServerQueryClient("/api/dataset/query", fetchFn);

    const { dataset, remainingOps } = await client.query(makeLookup("ds-1"));

    expect(fetchFn).toHaveBeenCalledWith("/api/dataset/query", expect.objectContaining({
      method: "POST",
      headers: { "Content-Type": "application/json" },
    }));
    expect(dataset.columns).toHaveLength(1);
    expect(dataset.columns[0]!.name).toBe("Name");
    expect(dataset.rows).toHaveLength(2);
    expect(remainingOps).toHaveLength(0);
  });

  it("adds Authorization header when tokenFn returns a token", async () => {
    const response = { result: { columns: [], rows: [] }, remainingOps: [] };
    const fetchFn = mockFetch(response);
    const tokenFn = () => "jwt-token-123";
    const client = new ServerQueryClient("/api/dataset/query", fetchFn, tokenFn);

    await client.query(makeLookup("ds-1"));

    expect(fetchFn).toHaveBeenCalledWith("/api/dataset/query", expect.objectContaining({
      headers: { "Content-Type": "application/json", "Authorization": "Bearer jwt-token-123" },
    }));
  });

  it("omits Authorization header when tokenFn returns null", async () => {
    const response = { result: { columns: [], rows: [] }, remainingOps: [] };
    const fetchFn = mockFetch(response);
    const tokenFn = () => null;
    const client = new ServerQueryClient("/api/dataset/query", fetchFn, tokenFn);

    await client.query(makeLookup("ds-1"));

    const calledHeaders = (fetchFn as ReturnType<typeof vi.fn>).mock.calls[0]![1]!.headers as Record<string, string>;
    expect(calledHeaders["Authorization"]).toBeUndefined();
  });

  it("dispatches pages-auth-expired on 401 and throws", async () => {
    const fetchFn = mockFetch({ error: "Unauthorized" }, 401);
    const client = new ServerQueryClient("/api/dataset/query", fetchFn);

    // Mock document.dispatchEvent for the test
    const mockDispatchEvent = vi.fn();
    const originalDocument = globalThis.document;
    (globalThis as unknown as { document?: { dispatchEvent: typeof mockDispatchEvent } }).document = { dispatchEvent: mockDispatchEvent };

    await expect(client.query(makeLookup("ds-1"))).rejects.toThrow("FETCH_FAILED");
    expect(mockDispatchEvent).toHaveBeenCalledWith(expect.objectContaining({ type: "pages-auth-expired" }));

    // Restore original document
    if (originalDocument) {
      (globalThis as { document?: Document }).document = originalDocument;
    } else {
      delete (globalThis as { document?: unknown }).document;
    }
  });

  it("throws DataSetError on non-ok response", async () => {
    const fetchFn = mockFetch({ error: "Server error" }, 500);
    const client = new ServerQueryClient("/api/dataset/query", fetchFn);

    await expect(client.query(makeLookup("ds-1"))).rejects.toThrow("FETCH_FAILED");
  });

  it("maps null values in rows correctly", async () => {
    const response = {
      result: {
        columns: [
          { id: "name", name: "Name", type: "LABEL" },
          { id: "age", name: "Age", type: "NUMBER" },
        ],
        rows: [["Alice", "30"], [null, null]],
      },
      remainingOps: [],
    };
    const fetchFn = mockFetch(response);
    const client = new ServerQueryClient("/api/dataset/query", fetchFn);

    const { dataset } = await client.query(makeLookup("ds-1"));

    expect(dataset.rows).toHaveLength(2);
    expect(dataset.rows[1]!.cells[0]!.type).toBe("NULL");
    expect(dataset.rows[1]!.cells[1]!.type).toBe("NULL");
  });

  it("defaults remainingOps to empty when not present", async () => {
    const response = {
      result: {
        columns: [{ id: "name", name: "Name", type: "LABEL" }],
        rows: [["Alice"]],
      },
    };
    const fetchFn = mockFetch(response);
    const client = new ServerQueryClient("/api/dataset/query", fetchFn);

    const { dataset, remainingOps } = await client.query(makeLookup("ds-1"));

    expect(dataset.rows).toHaveLength(1);
    expect(remainingOps).toHaveLength(0);
  });

  it("injects X-Provider-Token-Google header when google provider token is present", async () => {
    const response = { result: { columns: [], rows: [] }, remainingOps: [] };
    const fetchFn = mockFetch(response);
    const tokenFn = () => "jwt-token";
    const providerTokens = { google: () => "google-access-token" };
    const client = new ServerQueryClient("/api/dataset/query", fetchFn, tokenFn, providerTokens);

    await client.query(makeLookup("ds-1"));

    const calledHeaders = (fetchFn as ReturnType<typeof vi.fn>).mock.calls[0]![1]!.headers as Record<string, string>;
    expect(calledHeaders["X-Provider-Token-Google"]).toBe("google-access-token");
    expect(calledHeaders["Authorization"]).toBe("Bearer jwt-token");
  });

  it("injects multiple provider token headers when multiple providers are configured", async () => {
    const response = { result: { columns: [], rows: [] }, remainingOps: [] };
    const fetchFn = mockFetch(response);
    const providerTokens = {
      google: () => "google-token",
      github: () => "github-token",
    };
    const client = new ServerQueryClient("/api/dataset/query", fetchFn, undefined, providerTokens);

    await client.query(makeLookup("ds-1"));

    const calledHeaders = (fetchFn as ReturnType<typeof vi.fn>).mock.calls[0]![1]!.headers as Record<string, string>;
    expect(calledHeaders["X-Provider-Token-Google"]).toBe("google-token");
    expect(calledHeaders["X-Provider-Token-Github"]).toBe("github-token");
  });

  it("omits X-Provider-Token header when provider token function returns null", async () => {
    const response = { result: { columns: [], rows: [] }, remainingOps: [] };
    const fetchFn = mockFetch(response);
    const providerTokens = { google: () => null };
    const client = new ServerQueryClient("/api/dataset/query", fetchFn, undefined, providerTokens);

    await client.query(makeLookup("ds-1"));

    const calledHeaders = (fetchFn as ReturnType<typeof vi.fn>).mock.calls[0]![1]!.headers as Record<string, string>;
    expect(calledHeaders["X-Provider-Token-Google"]).toBeUndefined();
  });

  it("does not inject any provider token headers when providerTokens is not set", async () => {
    const response = { result: { columns: [], rows: [] }, remainingOps: [] };
    const fetchFn = mockFetch(response);
    const client = new ServerQueryClient("/api/dataset/query", fetchFn);

    await client.query(makeLookup("ds-1"));

    const calledHeaders = (fetchFn as ReturnType<typeof vi.fn>).mock.calls[0]![1]!.headers as Record<string, string>;
    const providerKeys = Object.keys(calledHeaders).filter(k => k.startsWith("X-Provider-Token-"));
    expect(providerKeys).toHaveLength(0);
  });

  it("includes provider in request body when specified", async () => {
    const response = { result: { columns: [], rows: [] }, remainingOps: [] };
    const fetchFn = mockFetch(response);
    const client = new ServerQueryClient("/api/dataset/query", fetchFn);

    await client.query(makeLookup("ds-1"), "github");

    const calledBody = JSON.parse((fetchFn as ReturnType<typeof vi.fn>).mock.calls[0]![1]!.body as string);
    expect(calledBody.provider).toBe("github");
    expect(calledBody.dataSetId).toBe("ds-1");
  });

  it("omits provider from request body when not specified", async () => {
    const response = { result: { columns: [], rows: [] }, remainingOps: [] };
    const fetchFn = mockFetch(response);
    const client = new ServerQueryClient("/api/dataset/query", fetchFn);

    await client.query(makeLookup("ds-1"));

    const calledBody = JSON.parse((fetchFn as ReturnType<typeof vi.fn>).mock.calls[0]![1]!.body as string);
    expect(calledBody.provider).toBeUndefined();
  });
});
