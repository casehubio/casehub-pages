const path = require("path");
const webpack = require("webpack");
const commonConfig = require("@casehubio/pages-webpack-base/webpack.common.config");

module.exports = (env = {}) => {
  const common = commonConfig({ dev: !!env.dev });

  // Filter out the importsNotUsedAsValues option injected by webpack-base
  // in dev mode — removed in TypeScript 5.x (replaced by verbatimModuleSyntax)
  const rules = (common.module?.rules || []).map((rule) => {
    if (rule && rule.test && rule.test.toString() === "/\\.tsx?$/") {
      return {
        ...rule,
        use: (rule.use || []).map((loader) => {
          if (loader && loader.loader && loader.options?.compilerOptions) {
            const { importsNotUsedAsValues, ...restCompilerOptions } = loader.options.compilerOptions;
            return {
              ...loader,
              options: {
                ...loader.options,
                compilerOptions: {
                  ...restCompilerOptions,
                  rootDir: path.resolve(__dirname, ".."),
                  experimentalDecorators: true,
                  useDefineForClassFields: false,
                },
              },
            };
          }
          return loader;
        }),
      };
    }
    return rule;
  });

  return {
    ...common,
    module: {
      ...common.module,
      rules: [
        ...rules.map((rule) => {
          if (rule && rule.test && rule.test.toString() === '/\\.css$/') {
            return { ...rule, resourceQuery: { not: [/raw/] } };
          }
          return rule;
        }),
        {
          test: /\.css$/,
          resourceQuery: /raw/,
          type: 'asset/source',
        },
        {
          test: /pages-ui-components[\/]dist[\/]/,
          sideEffects: true,
        },
        {
          test: /graph-renderer[\/]dist[\/]/,
          sideEffects: true,
        },
        {
          test: /pages-property-palette[\/]dist[\/]/,
          sideEffects: true,
        },
        {
          test: /pages-diagram-palette[\/]dist[\/]/,
          sideEffects: true,
        },
        {
          test: /pages-code-editor[\/]dist[\/]/,
          sideEffects: true,
        },
        {
          test: /pages-document-diff[\/]dist[\/]/,
          sideEffects: true,
        },
        {
          test: /pages-markdown-editor[\/]dist[\/]/,
          sideEffects: true,
        },
        {
          test: /topology-viewer[\/]dist[\/]/,
          sideEffects: true,
        },
        {
          test: /pages-aria[\/]dist[\/]/,
          sideEffects: true,
        },
        {
          test: /pages-primitives[\/](?:dist|src)[\/]dock/,
          sideEffects: true,
        },
      ],
    },
    entry: {
      "casehub-bundle": path.resolve(__dirname, "src/casehub-entry.ts"),
      "dock-test-bundle": path.resolve(__dirname, "src/dock-test-entry.ts"),
      "diagram-export-tool": path.resolve(__dirname, "src/diagram-export-tool.ts"),
      "builder-bundle": path.resolve(__dirname, "src/builder-entry.ts"),
      "dashboard-bundle": path.resolve(__dirname, "src/dashboard-entry.ts"),
    },
    output: {
      path: path.resolve(__dirname, "dist"),
      filename: "[name].js",
      library: {
        name: "casehubPages",
        type: "umd",
      },
      globalObject: "this",
    },
    devServer: {
      port: 8080,
      static: [
        { directory: path.resolve(__dirname, "src"), publicPath: "/" },
        { directory: path.resolve(__dirname, "samples"), publicPath: "/samples" },
        { directory: path.resolve(__dirname, "fixtures"), publicPath: "/fixtures" },
        { directory: path.resolve(__dirname), publicPath: "/", staticOptions: { extensions: ["html"] } },
      ],
      proxy: [
        {
          context: ["/api/", "/ws/"],
          target: "http://localhost:8090",
          ws: true,
          changeOrigin: true,
        },
      ],
      historyApiFallback: true,
      client: {
        overlay: { errors: true, warnings: false },
      },
    },
    resolve: {
      ...common.resolve,
      extensionAlias: { '.js': ['.ts', '.tsx', '.js'] },
      alias: {
        "@casehubio/pages-runtime": path.resolve(__dirname, "../packages/pages-runtime"),
        "@casehubio/pages-viz": path.resolve(__dirname, "../packages/pages-viz"),
        "@casehubio/pages-ui": path.resolve(__dirname, "../packages/pages-ui"),
        "@casehubio/pages-component/hosting": path.resolve(__dirname, "../packages/pages-component/src/hosting"),
        "@casehubio/pages-component": path.resolve(__dirname, "../packages/pages-component"),
        "@casehubio/pages-data": path.resolve(__dirname, "../packages/pages-data"),
        "@casehubio/pages-primitives/dock": path.resolve(__dirname, "../packages/pages-primitives/dist/dock"),
        "@casehubio/pages-primitives/a11y": path.resolve(__dirname, "../packages/pages-primitives/dist/a11y"),
        "@casehubio/pages-primitives/context-menu": path.resolve(__dirname, "../packages/pages-primitives/dist/context-menu"),
        "@casehubio/pages-primitives/status-step": path.resolve(__dirname, "../packages/pages-primitives/dist/status-step"),
        "@casehubio/pages-primitives": path.resolve(__dirname, "../packages/pages-primitives"),
        "@casehubio/yaml-core/expand": path.resolve(__dirname, "../packages/yaml-core/src/expand"),
        "@casehubio/yaml-core/schema": path.resolve(__dirname, "../packages/yaml-core/src/schema"),
        "@casehubio/yaml-core/orchestration": path.resolve(__dirname, "../packages/yaml-core/src/orchestration"),
        "@casehubio/yaml-core/condition": path.resolve(__dirname, "../packages/yaml-core/src/condition/condition-evaluator"),
        "@casehubio/yaml-core/step": path.resolve(__dirname, "../packages/yaml-core/src/step"),
        "@casehubio/yaml-core/manifest": path.resolve(__dirname, "../packages/yaml-core/src/manifest"),
        "@casehubio/yaml-core": path.resolve(__dirname, "../packages/yaml-core"),
        "@casehubio/pages-ui-tokens": path.resolve(__dirname, "../packages/pages-ui-tokens"),
        "@casehubio/pages-aria/scenario": path.resolve(__dirname, "../packages/pages-aria/src/scenario"),
        "@casehubio/pages-aria/dist/controller": path.resolve(__dirname, "../packages/pages-aria/src/controller/standalone.ts"),
        "@casehubio/pages-table": path.resolve(__dirname, "../packages/pages-table"),
        "@casehubio/pages-ui-components/input": path.resolve(__dirname, "../packages/pages-ui-components/dist/input"),
        "@casehubio/pages-ui-components/select": path.resolve(__dirname, "../packages/pages-ui-components/dist/select"),
        "@casehubio/pages-ui-components/textarea": path.resolve(__dirname, "../packages/pages-ui-components/dist/textarea"),
        "@casehubio/pages-ui-components/checkbox": path.resolve(__dirname, "../packages/pages-ui-components/dist/checkbox"),
        "@casehubio/pages-ui-components/button": path.resolve(__dirname, "../packages/pages-ui-components/dist/button"),
        "@casehubio/pages-ui-components/badge": path.resolve(__dirname, "../packages/pages-ui-components/dist/badge"),
        "@casehubio/pages-ui-components/status-dot": path.resolve(__dirname, "../packages/pages-ui-components/dist/status-dot"),
        "@casehubio/pages-ui-components/number-input": path.resolve(__dirname, "../packages/pages-ui-components/dist/number-input"),
        "@casehubio/pages-ui-components/date-input": path.resolve(__dirname, "../packages/pages-ui-components/dist/date-input"),
        "@casehubio/pages-ui-components/datetime-input": path.resolve(__dirname, "../packages/pages-ui-components/dist/datetime-input"),
        "@casehubio/pages-ui-components/color-swatch": path.resolve(__dirname, "../packages/pages-ui-components/dist/color-swatch"),
        "@casehubio/pages-ui-components/slider": path.resolve(__dirname, "../packages/pages-ui-components/dist/slider"),
        "@casehubio/pages-ui-components/tag-editor": path.resolve(__dirname, "../packages/pages-ui-components/dist/tag-editor"),
        "@casehubio/pages-ui-components/duration-input": path.resolve(__dirname, "../packages/pages-ui-components/dist/duration-input"),
        "@casehubio/pages-ui-components/validation": path.resolve(__dirname, "../packages/pages-ui-components/dist/validation"),
        "@casehubio/pages-ui-components/types": path.resolve(__dirname, "../packages/pages-ui-components/dist/types"),
        "@casehubio/pages-ui-components": path.resolve(__dirname, "../packages/pages-ui-components"),
        "@casehubio/pages-code-editor": path.resolve(__dirname, "../packages/pages-code-editor"),
        "@casehubio/pages-goal-progress": path.resolve(__dirname, "../packages/pages-goal-progress"),
        "@casehubio/pages-step-viewer": path.resolve(__dirname, "../packages/pages-step-viewer"),
        "@casehubio/pages-step-wizard": path.resolve(__dirname, "../packages/pages-step-wizard"),
        "@casehubio/pages-three-way-viewer": path.resolve(__dirname, "../packages/pages-three-way-viewer"),
        "@casehubio/pages-filter-bar": path.resolve(__dirname, "../packages/pages-filter-bar"),
        "@casehubio/topology-viewer": path.resolve(__dirname, "../packages/topology-viewer"),
        "@casehubio/pages-schema": path.resolve(__dirname, "../packages/pages-schema"),
        "@casehubio/graph-core": path.resolve(__dirname, "../packages/graph-core"),
        "@casehubio/graph-renderer": path.resolve(__dirname, "../packages/graph-renderer"),
        "@casehubio/pages-property-palette": path.resolve(__dirname, "../packages/pages-property-palette"),
        "@casehubio/pages-builder": path.resolve(__dirname, "../packages/pages-builder"),
        "@casehubio/pages-document": path.resolve(__dirname, "../packages/pages-document"),
        "@xyflow/react/dist/style.css": path.resolve(__dirname, "../packages/graph-renderer/node_modules/@xyflow/react/dist/style.css"),
      },
    },
    ignoreWarnings: [
      { module: /source-map-loader/, message: /Failed to parse source map/ },
    ],
    plugins: [
      ...(common.plugins || []),
      new webpack.NormalModuleReplacementPlugin(/^node:/, (resource) => {
        resource.request = resource.request.replace(/^node:/, '');
      }),
    ],
  };
};
