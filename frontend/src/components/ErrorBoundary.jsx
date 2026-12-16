import React, { Component } from "react";

class ErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { error: null };
  }
  static getDerivedStateFromError(error) { return { error }; }
  render() {
    if (this.state.error) {
      return (
        <div className="min-h-screen bg-cream flex items-center justify-center p-8">
          <div className="text-center max-w-md">
            <h1 className="font-display text-4xl font-semibold text-ink">Something spilled</h1>
            <p className="mt-3 text-cocoa/70 text-sm">An unexpected error occurred. Refresh the page to continue.</p>
            <button onClick={() => window.location.reload()} className="mt-6 bg-ink text-cream px-6 py-3 rounded-full text-sm font-semibold">Refresh</button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

export default ErrorBoundary;
