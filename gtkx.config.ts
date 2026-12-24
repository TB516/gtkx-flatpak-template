import { defineConfig } from "@gtkx/config";

export default defineConfig({
  girPath: ["/app/share/gir-1.0", "/usr/share/gir-1.0"],
  applicationId: "io.github.example.GtkxApp",
  agents: {
    reference: false,
    rules: false,
  },
  future: {
    v3ControlledRestore: true,
    v3SettingWriteErrors: true,
    v3ToastShowErrors: true,
    v3StyleManagerElementErrors: true,
    v3ChildPlacementErrors: true,
    v3CollectWrappers: true,
    v3UntouchedEnvironment: true,
    v3PointerCrossings: true,
    v3RealKeyEvents: true,
    v3SpokenNames: true,
    v3SignalHandlerArguments: true,
    v3InterfaceMethodPrecedence: true,
    v3NullArrayReturns: true,
    v3NullableGetters: true,
    v3UseGlitter: true,
    v3KeptSplitViewContent: true,
    v3WiderPropTypes: true,
    v3NullableReturns: true,
  },
});
