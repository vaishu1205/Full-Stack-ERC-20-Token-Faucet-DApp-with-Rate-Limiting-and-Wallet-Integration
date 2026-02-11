import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [
    react(),
    {
      name: "health-endpoint",
      configureServer(server) {
        server.middlewares.use("/health", (req, res) => {
          res.statusCode = 200;
          res.end("OK");
        });
      },
    },
  ],
});
