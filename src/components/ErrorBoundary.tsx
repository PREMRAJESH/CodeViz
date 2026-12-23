"use client";

import React, { Component, type ReactNode } from "react";
import { AlertTriangle } from "lucide-react";

interface Props {
  children: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
}

export class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false, error: null };
  }

  static getDerivedStateFromError(error: Error): State {
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error("Error caught by boundary:", error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex items-center justify-center bg-[#F7F5F0] text-[#1A1D1A] p-6">
          <div className="max-w-md w-full rounded-[8px] border border-[#E4E0D7] bg-[#FFFFFF] p-6 text-center space-y-4">
            <AlertTriangle className="w-10 h-10 text-[#B84A3E] mx-auto" />
            <h2 className="text-lg font-semibold">Something went wrong</h2>
            <p className="text-sm text-[#5F635D]">
              An unexpected rendering error occurred. Reload to restore the workspace.
            </p>
            <details className="text-left">
              <summary className="cursor-pointer font-mono text-xs text-[#5F635D]">
                Error details
              </summary>
              <pre className="mt-2 p-3 rounded-[6px] bg-[#F7F5F0] border border-[#E4E0D7] font-mono text-xs overflow-auto max-h-32">
                {this.state.error?.toString()}
              </pre>
            </details>
            <button
              type="button"
              onClick={() => {
                this.setState({ hasError: false, error: null });
                window.location.reload();
              }}
              className="px-5 py-2 rounded-[6px] bg-[#B86B35] text-white text-sm font-medium hover:bg-[#9E5A2B] transition-colors"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }

    return this.props.children;
  }
}
