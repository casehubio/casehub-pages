
const CopyPlugin = require("copy-webpack-plugin");
const { ModuleFederationPlugin } = require("@module-federation/enhanced/webpack");
const { merge } = require("webpack-merge");
const common = require("@casehubio/pages-webpack-base/webpack.common.config");

module.exports = async (webpackEnv) => {
  const components = ["llm-prompter", "svg-heatmap"];
  const copyResources = [];

  components.forEach((component) => {
    copyResources.push({
      from: `../components/pages-component-${component}/dist/`,
      to: `./pages/component/${component}/`,
    });
  });

  return merge(common(webpackEnv), {
    entry: {},
    plugins: [
      new ModuleFederationPlugin({
        name: "casehub_host",
        shared: {
          "lit": { singleton: true, requiredVersion: "^3.0.0" },
          "@lit/reactive-element": { singleton: true, requiredVersion: "*" },
          "lit-html": { singleton: true, requiredVersion: "*" },
          "lit-element": { singleton: true, requiredVersion: "*" },
          "@casehubio/pages-component": { singleton: true, requiredVersion: "*" },
          "@casehubio/pages-viz": { singleton: true, requiredVersion: "*" },
          "@casehubio/pages-data": { singleton: true, requiredVersion: "*" },
          "@casehubio/pages-ui-tokens": { singleton: true, requiredVersion: "*" },
          "echarts": { singleton: true, requiredVersion: "^5.0.0" },
        },
      }),
      new CopyPlugin({
        patterns: [...copyResources],
      }),
    ]
  });
};
