const { merge } = require("webpack-merge");
const singleSpaDefaults = require("webpack-config-single-spa-react");

module.exports = (webpackConfigEnv, argv) => {
  const config = singleSpaDefaults({
    orgName: "mfe-dashboard",
    projectName: "state-manager",
    webpackConfigEnv,
    argv,
    outputSystemJS: true,
  });

  return config;
};