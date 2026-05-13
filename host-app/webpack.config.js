const { merge } = require("webpack-merge");
const singleSpaDefaults = require("webpack-config-single-spa-react");
const HtmlWebpackPlugin = require("html-webpack-plugin");

module.exports = (webpackConfigEnv, argv) => {
  const config = singleSpaDefaults({
    orgName: "mfe-dashboard",
    projectName: "host-app",
    webpackConfigEnv,
    argv,
    outputSystemJS: true,
  });

  return config;
};