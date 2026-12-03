/**
 * Module Federation runtime, re-exported through a local module so the build can
 * bundle it into dist (see the "build:vendor" script).
 *
 * Consumers link pages packages from .casehub-packages without installing their
 * third-party npm dependencies, so dist must not import "@module-federation/*"
 * directly (#760). tsc emits a plain re-export here; esbuild then overwrites
 * dist/vendor/module-federation-runtime.js with a self-contained bundle.
 */
export { init, loadRemote } from "@module-federation/enhanced/runtime";
