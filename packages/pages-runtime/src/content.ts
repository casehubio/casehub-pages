import { marked } from "marked";

export function renderTitle(el: HTMLElement, props: Record<string, unknown>): void {
  const text = typeof props.text === "string" ? props.text : "";
  const size = typeof props.size === "string" ? props.size : "h1";
  const validSizes = ["h1", "h2", "h3", "h4", "h5", "h6"];
  const tag = validSizes.includes(size) ? size : "h1";
  const heading = document.createElement(tag);
  heading.textContent = text;
  el.appendChild(heading);
}

export function renderHtml(el: HTMLElement, props: Record<string, unknown>): void {
  if (typeof props.content === "string") {
    el.innerHTML = props.content;
  }
}

const MARKDOWN_STYLES = `
.pages-markdown h1, .pages-markdown h2, .pages-markdown h3,
.pages-markdown h4, .pages-markdown h5, .pages-markdown h6 { margin-top: 1em; margin-bottom: 0.5em; }
.pages-markdown h1:first-child, .pages-markdown h2:first-child,
.pages-markdown h3:first-child { margin-top: 0; }
.pages-markdown p { margin: 0.5em 0; }
.pages-markdown ul, .pages-markdown ol { padding-left: 1.5em; margin: 0.5em 0; }
.pages-markdown li { margin: 0.25em 0; }
`.trim();

let markdownStyleInjected = false;

export function renderMarkdown(el: HTMLElement, props: Record<string, unknown>): void {
  const content = typeof props.content === "string" ? props.content : "";
  const wrapper = document.createElement("div");
  wrapper.classList.add("pages-markdown");
  wrapper.innerHTML = marked.parse(content) as string;
  el.appendChild(wrapper);

  if (!markdownStyleInjected) {
    const style = document.createElement("style");
    style.textContent = MARKDOWN_STYLES;
    document.head.appendChild(style);
    markdownStyleInjected = true;
  }
}
