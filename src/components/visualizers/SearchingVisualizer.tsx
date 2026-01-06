"use client";

import { useEffect, useState, useMemo } from "react";
import { ExecutionStep } from "@/lib/codeExecutor";
import { motion } from "framer-motion";
import { Search, Target, CheckCircle, XCircle } from "lucide-react";

interface SearchingVisualizerProps {
    step: ExecutionStep;
    algorithm?: string;
}

export default function SearchingVisualizer({ step, algorithm }: SearchingVisualizerProps) {
    const [array, setArray] = useState<number[]>([]);
    const [target, setTarget] = useState<number | null>(null);
    const [currentIndex, setCurrentIndex] = useState<number>(-1);
    const [left, setLeft] = useState<number>(-1);
    const [right, setRight] = useState<number>(-1);
    const [mid, setMid] = useState<number>(-1);
    const [found, setFound] = useState<number>(-1);
    const [comparisonCount, setComparisonCount] = useState(0);
    const [searchComplete, setSearchComplete] = useState(false);

    useEffect(() => {
        const vars = step.variables;

        const arrayVar = Object.entries(vars).find(([key, value]) =>
            Array.isArray(value) && value.every(v => typeof v === 'number')
        );
        if (arrayVar) {
            setArray(arrayVar[1] as number[]);
        }

        if (vars.target !== undefined) setTarget(vars.target);
        if (vars.left !== undefined) setLeft(vars.left);
        if (vars.right !== undefined) setRight(vars.right);
        if (vars.mid !== undefined) {
            setMid(vars.mid);
            setCurrentIndex(vars.mid);
            setComparisonCount(prev => prev + 1);
        }
        if (vars.i !== undefined) {
            setCurrentIndex(vars.i);
            setComparisonCount(prev => prev + 1);
        }
        if (vars.result !== undefined) {
            if (vars.result === -1) {
                setSearchComplete(true);
            } else {
                setFound(vars.result);
                setSearchComplete(true);
            }
        }
    }, [step]);

    const complexity = useMemo(() => {
        if (algorithm === "binary") {
            return "O(log n)";
        } else if (algorithm === "linear") {
            return "O(n)";
        }
        return "";
    }, [algorithm]);

    if (array.length === 0) {
        return (
            <div className="text-center text-gray-500">
                <Search className="w-12 h-12 mx-auto mb-2 opacity-50" />
                <p className="text-sm">Waiting for array data...</p>
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Algorithm Info */}
            <div className="text-center">
                <h3 className="text-lg font-bold gradient-text mb-2 flex items-center justify-center gap-2">
                    <Search className="w-6 h-6" />
                    {algorithm === "binary" && "Binary Search"}
                    {algorithm === "linear" && "Linear Search"}
                    {!algorithm && "Search Visualization"}
                </h3>
                <div className="flex items-center justify-center gap-4 text-sm">
                    {target !== null && (
                        <div className="flex items-center gap-2">
                            <Target className="w-4 h-4 text-[var(--accent)]" />
                            <span>Target: <strong className="text-[var(--accent)]">{target}</strong></span>
                        </div>
                    )}
                    <div>
                        <span className="text-gray-500">Comparisons:</span>
                        <span className="ml-2 font-semibold text-[var(--warning)]">{comparisonCount}</span>
                    </div>
                    {complexity && (
                        <div>
                            <span className="text-gray-500">Complexity:</span>
                            <span className="ml-2 font-semibold text-[var(--primary)]">{complexity}</span>
                        </div>
                    )}
                </div>
            </div>

            {/* Array Visualization */}
            <div className="flex flex-wrap justify-center gap-2 px-4">
                {array.map((value, index) => {
                    let bgColor = "var(--background)";
                    let borderColor = "var(--border)";
                    let textColor = "var(--foreground)";
                    let scale = 1;

                    if (found === index) {
                        bgColor = "var(--success)";
                        borderColor = "var(--success)";
                        textColor = "white";
                        scale = 1.1;
                    } else if (currentIndex === index || mid === index) {
                        bgColor = "var(--warning)";
                        borderColor = "var(--warning)";
                        textColor = "white";
                        scale = 1.05;
                    } else if (index >= left && index <= right && algorithm === "binary") {
                        borderColor = "var(--primary)";
                    }

                    return (
                        <motion.div
                            key={index}
                            className="relative"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale, opacity: 1 }}
                            transition={{ duration: 0.3 }}
                        >
                            <div
                                className="w-14 h-14 rounded-lg flex flex-col items-center justify-center font-semibold border-2 transition-all"
                                style={{
                                    backgroundColor: bgColor,
                                    borderColor: borderColor,
                                    color: textColor,
                                }}
                            >
                                <div className="text-lg">{value}</div>
                                <div className="text-xs opacity-70">[{index}]</div>
                            </div>

                            {/* Indicators */}
                            {left === index && algorithm === "binary" && (
                                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-[var(--primary)]">
                                    L
                                </div>
                            )}
                            {right === index && algorithm === "binary" && (
                                <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-[var(--primary)]">
                                    R
                                </div>
                            )}
                            {mid === index && algorithm === "binary" && (
                                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-[var(--warning)]">
                                    MID
                                </div>
                            )}
                            {currentIndex === index && algorithm === "linear" && (
                                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold text-[var(--warning)]">
                                    ▲
                                </div>
                            )}
                        </motion.div>
                    );
                })}
            </div>

            {/* Binary Search Range Indicator */}
            {algorithm === "binary" && left >= 0 && right >= 0 && (
                <div className="text-center">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[var(--primary)]/10 border border-[var(--primary)] text-sm">
                        <span>Search Range:</span>
                        <span className="font-mono font-semibold">
                            [{left}, {right}]
                        </span>
                        {mid >= 0 && (
                            <>
                                <span className="mx-2">|</span>
                                <span>Mid:</span>
                                <span className="font-mono font-semibold">{mid}</span>
                            </>
                        )}
                    </div>
                </div>
            )}

            {/* Result */}
            {searchComplete && (
                <motion.div
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className={`text-center p-4 rounded-lg border ${found >= 0
                            ? 'bg-[var(--success)]/10 border-[var(--success)]'
                            : 'bg-[var(--error)]/10 border-[var(--error)]'
                        }`}
                >
                    {found >= 0 ? (
                        <div className="flex items-center justify-center gap-2">
                            <CheckCircle className="w-6 h-6 text-[var(--success)]" />
                            <p className="text-lg font-bold text-[var(--success)]">
                                Found at index {found}!
                            </p>
                        </div>
                    ) : (
                        <div className="flex items-center justify-center gap-2">
                            <XCircle className="w-6 h-6 text-[var(--error)]" />
                            <p className="text-lg font-bold text-[var(--error)]">
                                Not found in array
                            </p>
                        </div>
                    )}
                    <p className="text-sm text-gray-500 mt-1">
                        Checked in {comparisonCount} comparison{comparisonCount !== 1 ? 's' : ''}
                    </p>
                </motion.div>
            )}

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 text-xs">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded border-2" style={{ borderColor: "var(--border)" }} />
                    <span>Unsearched</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: "var(--warning)" }} />
                    <span>Checking</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: "var(--success)" }} />
                    <span>Found</span>
                </div>
                {algorithm === "binary" && (
                    <div className="flex items-center gap-2">
                        <div className="w-4 h-4 rounded border-2" style={{ borderColor: "var(--primary)" }} />
                        <span>In Range</span>
                    </div>
                )}
            </div>
        </div>
    );
}
