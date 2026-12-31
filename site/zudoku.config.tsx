import type { ZudokuConfig } from "zudoku";

const config: ZudokuConfig = {
  basePath: "/task-management-api-1-/",
  redirects: [{ from: "/", to: "/installation" }],
  header: {
    navigation: [{ label: "About", to: "/about" }],
  },
  navigation: [
    { type: "link", to: "/api", label: "API Reference" },
    { type: "doc", file: "installation", label: "Installation" },
    { type: "doc", file: "authorization", label: "Authorization" },
    { type: "doc", file: "about", label: "About" },
  ],
  apis: [{ type: "file", input: "./openapi.yaml", path: "/api" }],
};

export default config;