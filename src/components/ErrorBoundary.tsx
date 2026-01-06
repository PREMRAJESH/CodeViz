"use client";

import React, { Component, ReactNode } from "react";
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
                <div className="min-h-screen flex items-center justify-center bg-[var(--background)] p-4">
                    <div className="max-w-md w-full">
                        <div className="bg-[var(--card-bg)] border-2 border-[var(--error)] rounded-lg p-6 text-center">
                            <AlertTriangle className="w-16 h-16 text-[var(--error)] mx-auto mb-4" />
                            <h2 className="text-xl font-bold mb-2 text-[var(--error)]">
                                Oops! Something went wrong
                            </h2>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                The application encountered an unexpected error. Don't worry, your code is safe!
                            </p>
                            <details className="text-left mb-4">
                                <summary className="cursor-pointer text-sm font-medium text-gray-500 hover:text-[var(--primary)]">
                                    Error Details
                                </summary>
                                <pre className="mt-2 p-3 bg-[var(--background)] rounded text-xs overflow-auto max-h-32">
                                    {this.state.error?.toString()}
                                </pre>
                            </details>
                            <button
                                onClick={() => {
                                    this.setState({ hasError: false, error: null });
                                    window.location.reload();
                                }}
                                className="px-6 py-2 bg-[var(--primary)] text-white rounded-lg hover:opacity-90 transition-opacity font-semibold"
                            >
                                Reload Application
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}
