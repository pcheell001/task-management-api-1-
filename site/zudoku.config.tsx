import type { ZudokuConfig } from "zudoku";

const config: ZudokuConfig = {
  basePath: "/task-management-api-1-/",
  header: {
    navigation: [{ label: "About", to: "/about" }],
  },
  navigation: [
    { type: "doc", file: "home", path: "/", label: "Home" },
    { type: "link", to: "/api", label: "API Reference" },
    { type: "doc", file: "installation", label: "Installation" },
    { type: "doc", file: "authorization", label: "Authorization" },
    { type: "doc", file: "about", label: "About" },
  ],
  apis: [{ type: "file", input: "./openapi.yaml", path: "/api" }],
};

export default config;