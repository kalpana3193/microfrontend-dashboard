import { registerApplication, start } from "single-spa";

registerApplication({
  name: "@mfe-dashboard/host-app",
  app: () => System.import("@mfe-dashboard/host-app"),
  activeWhen: "/",
  customProps: {
    domElementGetter: () => document.getElementById("host-app"),
  },
});

registerApplication({
  name: "@mfe-dashboard/state-manager",
  app: () => System.import("@mfe-dashboard/state-manager"),
  activeWhen: "/",
  customProps: {
    domElementGetter: () => document.getElementById("state-manager"),
  },
});

registerApplication({
  name: "@mfe-dashboard/weather-reporter",
  app: () => System.import("@mfe-dashboard/weather-reporter"),
  activeWhen: "/",
  customProps: {
    domElementGetter: () => document.getElementById("weather-reporter"),
  },
});

start();