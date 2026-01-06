"use client";

import { useEffect, useState, useMemo } from "react";
import { ExecutionStep } from "@/lib/codeExecutor";
import { motion } from "framer-motion";

interface SortingVisualizerProps {
    step: ExecutionStep;
    algorithm?: string;
}

const MAX_VISIBLE_ELEMENTS = 50;

export default function SortingVisualizer({ step, algorithm }: SortingVisualizerProps) {
    const [array, setArray] = useState<number[]>([]);
    const [comparing, setComparing] = useState<number[]>([]);
    const [swapping, setSwapping] = useState<number[]>([]);
    const [sorted, setSorted] = useState<number[]>([]);
    const [comparisonCount, setComparisonCount] = useState(0);
    const [swapCount, setSwapCount] = useState(0);

    useEffect(() => {
        const arrayVar = Object.entries(step.variables).find(([key, value]) =>
            Array.isArray(value) && value.every(v => typeof v === 'number')
        );

        if (arrayVar) {
            const fullArray = arrayVar[1] as number[];

            // Limit array for performance
            if (fullArray.length > MAX_VISIBLE_ELEMENTS) {
                setArray(fullArray.slice(0, MAX_VISIBLE_ELEMENTS));
            } else {
                setArray(fullArray);
            }
        }

        // Count operations
        if (step.operation === "swap") {
            setSwapCount(prev => prev + 1);
            setSwapping([0, 1]);
            setTimeout(() => setSwapping([]), 500);
        }

        // Detect comparison (simplified)
        if (step.variables.i !== undefined && step.variables.j !== undefined) {
            const i = step.variables.i;
            const j = step.variables.j;
            if (typeof i === 'number' && typeof j === 'number' && i !== j) {
                setComparisonCount(prev => prev + 1);
                setComparing([i, j]);
                setTimeout(() => setComparing([]), 300);
            }
        }
    }, [step]);

    // Memoize calculations for performance
    const { maxValue, minValue, range } = useMemo(() => {
        if (array.length === 0) return { maxValue: 0, minValue: 0, range: 1 };
        const max = Math.max(...array);
        const min = Math.min(...array);
        return { maxValue: max, minValue: min, range: max - min || 1 };
    }, [array]);

    if (array.length === 0) {
        return (
            <div className="text-center text-gray-500">
                <p className="text-sm">Waiting for array data...</p>
                <p className="text-xs mt-2">Make sure your code creates an array variable</p>
            </div>
        );
    }

    const algorithmName = algorithm === "bubble" ? "Bubble Sort"
        : algorithm === "quick" ? "Quick Sort"
            : algorithm === "merge" ? "Merge Sort"
                : "Sorting Visualization";

    return (
        <div className="space-y-6">
            {/* Algorithm Info & Stats */}
            <div className="text-center">
                <h3 className="text-lg font-bold gradient-text mb-2">{algorithmName}</h3>
                <div className="flex items-center justify-center gap-6 text-sm">
                    <div>
                        <span className="text-gray-500">Array size:</span>
                        <span className="ml-2 font-semibold">{array.length}</span>
                        {step.variables.arr && step.variables.arr.length > MAX_VISIBLE_ELEMENTS && (
                            <span className="ml-2 text-[var(--warning)] text-xs">
                                (showing first {MAX_VISIBLE_ELEMENTS})
                            </span>
                        )}
                    </div>
                    <div>
                        <span className="text-gray-500">Comparisons:</span>
                        <span className="ml-2 font-semibold text-[var(--warning)]">{comparisonCount}</span>
                    </div>
                    <div>
                        <span className="text-gray-500">Swaps:</span>
                        <span className="ml-2 font-semibold text-[var(--error)]">{swapCount}</span>
                    </div>
                </div>
            </div>

            {/* Bar Chart Visualization */}
            <div className="flex items-end justify-center gap-1 h-64 px-4">
                {array.map((value, index) => {
                    const height = ((value - minValue) / range) * 100;
                    const isComparing = comparing.includes(index);
                    const isSwapping = swapping.includes(index);
                    const isSorted = sorted.includes(index);

                    let barColor = "var(--primary)";
                    if (isSorted) barColor = "var(--success)";
                    else if (isSwapping) barColor = "var(--error)";
                    else if (isComparing) barColor = "var(--warning)";

                    return (
                        <motion.div
                            key={index}
                            className="flex-1 max-w-[60px] rounded-t-lg relative group"
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{ duration: 0.3, ease: "easeOut" }}
                            style={{
                                backgroundColor: barColor,
                                minHeight: "20px",
                            }}
                        >
                            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
                                {value}
                            </div>
                            <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs text-gray-500">
                                {index}
                            </div>
                        </motion.div>
                    );
                })}
            </div>

            {/* Legend */}
            <div className="flex items-center justify-center gap-6 text-xs">
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: "var(--primary)" }} />
                    <span>Unsorted</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: "var(--warning)" }} />
                    <span>Comparing</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: "var(--error)" }} />
                    <span>Swapping</span>
                </div>
                <div className="flex items-center gap-2">
                    <div className="w-4 h-4 rounded" style={{ backgroundColor: "var(--success)" }} />
                    <span>Sorted</span>
                </div>
            </div>

            {/* Array View */}
            <div className="mt-6">
                <h4 className="text-sm font-semibold mb-3 text-center">Array Values</h4>
                <div className="flex flex-wrap justify-center gap-2">
                    {array.map((value, index) => (
                        <motion.div
                            key={index}
                            className="w-12 h-12 rounded-lg flex items-center justify-center font-semibold border-2"
                            initial={{ scale: 0.8, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: index * 0.05 }}
                            style={{
                                backgroundColor: swapping.includes(index)
                                    ? "var(--error)"
                                    : comparing.includes(index)
                                        ? "var(--warning)"
                                        : "var(--background)",
                                borderColor: sorted.includes(index) ? "var(--success)" : "var(--border)",
                                color: swapping.includes(index) || comparing.includes(index) ? "white" : "var(--foreground)"
                            }}
                        >
                            {value}
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}
