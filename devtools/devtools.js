const api = globalThis.browser || globalThis.chrome;

api.devtools.panels.create(
  "Performance Analyzer",
  "/icons/16x16.png",
  "/devtools/panel/panel.html"
);