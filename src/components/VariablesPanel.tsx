"use client";

import { Database, Terminal } from "lucide-react";
import { ExecutionStep } from "@/lib/codeExecutor";

interface VariablesPanelProps {
    step?: ExecutionStep;
}

export default function VariablesPanel({ step }: VariablesPanelProps) {
    if (!step) {
        return (
            <div className="h-full flex items-center justify-center text-gray-500">
                <div className="text-center">
                    <Database className="w-12 h-12 mx-auto mb-2 opacity-50" />
                    <p className="text-sm">Run code to see variables</p>
                </div>
            </div>
        );
    }

    const hasVariables = Object.keys(step.variables).length > 0;
    const hasOutput = step.output && step.output.trim().length > 0;

    return (
        <div className="space-y-4 h-full">
            {/* Variables Section */}
            <div>
                <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
                    <Database className="w-4 h-4 text-[var(--primary)]" />
                    Variables
                </h3>

                {hasVariables ? (
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {Object.entries(step.variables).map(([key, value]) => (
                            <div
                                key={key}
                                className="p-3 rounded-lg bg-[var(--background)] border border-[var(--border)] animate-scale-in"
                            >
                                <div className="text-xs font-medium text-gray-500 mb-1">{key}</div>
                                <div className="text-sm font-mono font-semibold text-[var(--primary)]">
                                    {typeof value === 'object'
                                        ? JSON.stringify(value, null, 2)
                                        : String(value)}
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <div className="text-xs text-gray-500 italic">No variables in current scope</div>
                )}
            </div>

            {/* Console Output */}
            {hasOutput && (
                <div>
                    <h3 className="font-semibold text-sm mb-3 flex items-center gap-2">
                        <Terminal className="w-4 h-4 text-[var(--success)]" />
                        Console Output
                    </h3>
                    <div className="p-3 rounded-lg bg-[var(--background)] border border-[var(--border)] font-mono text-xs whitespace-pre-wrap">
                        {step.output}
                    </div>
                </div>
            )}

            {/* Call Stack */}
            {step.callStack && step.callStack.length > 0 && (
                <div>
                    <h3 className="font-semibold text-sm mb-2">Call Stack</h3>
                    <div className="space-y-1">
                        {step.callStack.map((frame, index) => (
                            <div
                                key={index}
                                className="p-2 rounded bg-[var(--background)] border border-[var(--border)] text-xs"
                            >
                                <span className="font-semibold">{frame.function}</span>
                                <span className="text-gray-500 ml-2">Line {frame.line}</span>
                            </div>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
