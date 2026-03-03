// for testing purposes
import React from "react";

type Props = React.PropsWithChildren<{}>;
type State = { hasError: boolean; error?: unknown };

export class ErrorBoundary extends React.Component<Props, State> {
  state: State = { hasError: false, error: undefined };

  static getDerivedStateFromError(error: unknown): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: unknown, info: React.ErrorInfo) {
    // eslint-disable-next-line no-console
    console.error("[ErrorBoundary]", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div
          style={{
            padding: 24,
            fontFamily: "Sora, ui-sans-serif, system-ui",
            color: "#b00020",
          }}
        >
          <h2>Render error</h2>
          <pre style={{ whiteSpace: "pre-wrap" }}>
            {String(
              (this.state.error as any)?.message ??
                this.state.error ??
                "Unknown error"
            )}
          </pre>
          <p style={{ marginTop: 12 }}>
            Likely causes: wrong import path/casing, missing dependency, or
            using a value before it exists.
          </p>
        </div>
      );
    }
    return this.props.children;
  }
}
