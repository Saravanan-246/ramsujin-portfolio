import { Component } from "react";

export default class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error) {
    if (import.meta.env.DEV) {
      console.error("ErrorBoundary caught:", error);
    }
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-[100svh] w-full bg-white text-[#0A0A0A] flex flex-col items-center justify-center px-6 text-center">
          <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#D31027]">
            SIGNAL INTERRUPTED
          </p>
          <h1 className="mt-4 font-iron text-[clamp(3rem,10vw,7rem)] uppercase leading-[0.88]">
            UNEXPECTED ERROR<span className="text-[#D31027]">.</span>
          </h1>
          <p className="mt-4 max-w-md font-flow text-xl text-black/65">
            The archive hit a temporary rendering error. Reload to return to the monograph.
          </p>
          <button
            type="button"
            onClick={() => window.location.assign("/")}
            className="mt-8 inline-flex min-h-[44px] items-center justify-center bg-[#D31027] px-7 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-white transition-colors hover:bg-[#0A0A0A] cursor-pointer"
          >
            RETURN HOME
          </button>
        </div>
      );
    }

    return this.props.children;
  }
}
