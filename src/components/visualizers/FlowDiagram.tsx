"use client";

import { ExecutionStep } from "@/lib/codeExecutor";
import { motion } from "framer-motion";
import { GitBranch, Code } from "lucide-react";

interface FlowDiagramProps {
    step: ExecutionStep;
    code: string;
}

export default function FlowDiagram({ step, code }: FlowDiagramProps) {
    const lines = code.split('\n');
    const currentLine = step.line;

    // Detect code structure
    const codeStructure = analyzeCodeStructure(code);

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="text-center">
                <h3 className="text-lg font-bold gradient-text mb-2 flex items-center justify-center gap-2">
                    <GitBranch className="w-6 h-6" />
                    Execution Flow
                </h3>
                <p className="text-sm text-gray-500">
                    Line {currentLine + 1} of {lines.length}
                </p>
            </div>

            {/* Code Flow Visualization */}
            <div className="max-w-2xl mx-auto space-y-3">
                {lines.map((line, index) => {
                    const isActive = index === currentLine;
                    const isPast = index < currentLine;
                    const trimmed = line.trim();

                    if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('#')) {
                        return null;
                    }

                    const lineType = getLineType(trimmed);

                    return (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{
                                opacity: isActive ? 1 : isPast ? 0.7 : 0.4,
                                x: 0,
                                scale: isActive ? 1.02 : 1
                            }}
                            transition={{ duration: 0.3 }}
                            className={`relative p-4 rounded-lg border-2 transition-all ${isActive
                                    ? 'border-[var(--primary)] bg-[var(--primary)]/10 shadow-lg'
                                    : 'border-[var(--border)] bg-[var(--background)]'
                                }`}
                        >
                            {/* Line Number */}
                            <div className={`absolute -left-10 top-1/2 -translate-y-1/2 text-xs font-mono ${isActive ? 'text-[var(--primary)] font-bold' : 'text-gray-500'
                                }`}>
                                {index + 1}
                            </div>

                            {/* Type Indicator */}
                            <div className="flex items-start gap-3">
                                <div className={`mt-1 w-2 h-2 rounded-full ${isActive ? 'bg-[var(--primary)] animate-pulse' :
                                        isPast ? 'bg-[var(--success)]' : 'bg-gray-300'
                                    }`} />

                                <div className="flex-1">
                                    {/* Line Type Badge */}
                                    {lineType && (
                                        <div className={`inline-block px-2 py-0.5 rounded text-xs font-medium mb-2 ${lineType.color
                                            }`}>
                                            {lineType.label}
                                        </div>
                                    )}

                                    {/* Code Content */}
                                    <pre className={`text-sm font-mono overflow-x-auto ${isActive ? 'font-semibold' : ''
                                        }`}>
                                        {trimmed}
                                    </pre>
                                </div>
                            </div>

                            {/* Active Indicator */}
                            {isActive && (
                                <div className="absolute -right-2 top-1/2 -translate-y-1/2">
                                    <div className="w-4 h-4 bg-[var(--primary)] rounded-full animate-pulse" />
                                </div>
                            )}
                        </motion.div>
                    );
                })}
            </div>

            {/* Code Statistics */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto mt-8">
                <div className="p-4 rounded-lg bg-[var(--card-bg)] border border-[var(--border)] text-center">
                    <div className="text-2xl font-bold text-[var(--primary)]">
                        {codeStructure.loops}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Loops</div>
                </div>
                <div className="p-4 rounded-lg bg-[var(--card-bg)] border border-[var(--border)] text-center">
                    <div className="text-2xl font-bold text-[var(--secondary)]">
                        {codeStructure.conditions}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Conditions</div>
                </div>
                <div className="p-4 rounded-lg bg-[var(--card-bg)] border border-[var(--border)] text-center">
                    <div className="text-2xl font-bold text-[var(--accent)]">
                        {codeStructure.functions}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Functions</div>
                </div>
                <div className="p-4 rounded-lg bg-[var(--card-bg)] border border-[var(--border)] text-center">
                    <div className="text-2xl font-bold text-[var(--success)]">
                        {codeStructure.variables}
                    </div>
                    <div className="text-xs text-gray-500 mt-1">Variables</div>
                </div>
            </div>
        </div>
    );
}

function getLineType(line: string): { label: string; color: string } | null {
    const lower = line.toLowerCase();

    if (lower.match(/^(for|while|do)\s*\(/)) {
        return { label: "LOOP", color: "bg-[var(--warning)]/20 text-[var(--warning)]" };
    }
    if (lower.match(/^if\s*\(/)) {
        return { label: "CONDITION", color: "bg-[var(--secondary)]/20 text-[var(--secondary)]" };
    }
    if (lower.match(/^(function|def|public|private|const\s+\w+\s*=\s*\()/)) {
        return { label: "FUNCTION", color: "bg-[var(--accent)]/20 text-[var(--accent)]" };
    }
    if (lower.match(/^(let|const|var)\s+/)) {
        return { label: "VARIABLE", color: "bg-[var(--primary)]/20 text-[var(--primary)]" };
    }
    if (lower.match(/^return\s+/)) {
        return { label: "RETURN", color: "bg-[var(--success)]/20 text-[var(--success)]" };
    }

    return null;
}

function analyzeCodeStructure(code: string) {
    const lower = code.toLowerCase();

    return {
        loops: (lower.match(/\b(for|while|do)\s*\(/g) || []).length,
        conditions: (lower.match(/\bif\s*\(/g) || []).length,
        functions: (lower.match(/\b(function|def)\s+/g) || []).length,
        variables: (lower.match(/\b(let|const|var)\s+/g) || []).length,
    };
}
