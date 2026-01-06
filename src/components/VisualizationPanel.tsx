"use client";

import { Eye, Activity, GitBranch, Layers } from "lucide-react";
import { ExecutionStep } from "@/lib/codeExecutor";
import SortingVisualizer from "./visualizers/SortingVisualizer";
import SearchingVisualizer from "./visualizers/SearchingVisualizer";
import FlowDiagram from "./visualizers/FlowDiagram";

interface VisualizationPanelProps {
    step?: ExecutionStep;
    algorithmInfo: {
        type: "sorting" | "searching" | "recursion" | "loops" | "general";
        algorithm?: string;
        arrayName?: string;
    };
    code: string;
}

export default function VisualizationPanel({ step, algorithmInfo, code }: VisualizationPanelProps) {
    const renderVisualization = () => {
        if (!step) {
            return (
                <div className="h-full flex items-center justify-center">
                    <div className="text-center max-w-md px-4">
                        <Eye className="w-16 h-16 mx-auto mb-4 text-[var(--primary)] opacity-50" />
                        <h3 className="text-xl font-bold mb-2 gradient-text">Ready to Visualize</h3>
                        <p className="text-gray-500 text-sm">
                            Click <span className="font-semibold">Run Visualization</span> to see your code execute step-by-step
                        </p>
                    </div>
                </div>
            );
        }

        if (algorithmInfo.type === "sorting") {
            return <SortingVisualizer step={step} algorithm={algorithmInfo.algorithm} />;
        }

        if (algorithmInfo.type === "searching") {
            return <SearchingVisualizer step={step} algorithm={algorithmInfo.algorithm} />;
        }

        return <FlowDiagram step={step} code={code} />;
    };

    const getVisualizationType = () => {
        if (!step) return null;

        switch (algorithmInfo.type) {
            case "sorting":
                return { icon: Activity, label: "Sorting Algorithm", color: "var(--primary)" };
            case "searching":
                return { icon: Activity, label: "Searching Algorithm", color: "var(--secondary)" };
            case "recursion":
                return { icon: GitBranch, label: "Recursion Tree", color: "var(--accent)" };
            case "loops":
                return { icon: Layers, label: "Loop Execution", color: "var(--warning)" };
            default:
                return { icon: Activity, label: "Execution Flow", color: "var(--success)" };
        }
    };

    const vizType = getVisualizationType();

    return (
        <div className="flex flex-col h-full">
            {/* Header */}
            <div className="p-4 border-b border-[var(--border)] bg-[var(--card-bg)]">
                <div className="flex items-center gap-2">
                    {vizType ? (
                        <>
                            <vizType.icon className="w-5 h-5" style={{ color: vizType.color }} />
                            <span className="font-semibold text-sm">{vizType.label}</span>
                            {step?.operation && (
                                <span className="ml-auto px-2 py-1 rounded text-xs font-medium bg-[var(--primary)]/10 text-[var(--primary)]">
                                    {step.operation}
                                </span>
                            )}
                        </>
                    ) : (
                        <>
                            <Eye className="w-5 h-5 text-[var(--primary)]" />
                            <span className="font-semibold text-sm">Visualization Panel</span>
                        </>
                    )}
                </div>
            </div>

            {/* Visualization Area */}
            <div className="flex-1 overflow-auto p-6">
                {renderVisualization()}
            </div>
        </div>
    );
}
