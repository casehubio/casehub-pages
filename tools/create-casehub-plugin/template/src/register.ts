import { registerPanel } from "@casehubio/pages-component/hosting";
import { ExampleElement } from "./example-element.js";

export function register(): void {
  if (!customElements.get("pages-plugin-example")) {
    customElements.define("pages-plugin-example", ExampleElement);
  }
  registerPanel("example-plugin", "pages-plugin-example");
}
