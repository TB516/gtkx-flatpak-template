import { defineConfig } from "@gtkx/config";

export default defineConfig({
  girPath: ["/app/share/gir-1.0", "/usr/share/gir-1.0"],
  applicationId: "io.github.example.GtkxApp",
  agents: {
    reference: false,
    rules: false,
  },
});
