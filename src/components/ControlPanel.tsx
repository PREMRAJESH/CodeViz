"use client";

import { Play, Pause, SkipBack, SkipForward, RotateCcw, Gauge } from "lucide-react";

interface ControlPanelProps {
    isPlaying: boolean;
    currentStep: number;
    totalSteps: number;
    playbackSpeed: number;
    onStepControl: (action: "play" | "pause" | "next" | "prev" | "reset") => void;
    onSpeedChange: (speed: number) => void;
}

const SPEED_OPTIONS = [
    { value: 2000, label: "0.5x" },
    { value: 1000, label: "1x" },
    { value: 500, label: "2x" },
    { value: 250, label: "4x" },
];

export default function ControlPanel({
    isPlaying,
    currentStep,
    totalSteps,
    playbackSpeed,
    onStepControl,
    onSpeedChange,
}: ControlPanelProps) {
    const currentSpeed = SPEED_OPTIONS.find(s => s.value === playbackSpeed)?.label || "1x";

    return (
        <div className="space-y-3">
            <div className="flex items-center justify-between">
                <h3 className="font-semibold text-sm flex items-center gap-2">
                    <Gauge className="w-4 h-4 text-[var(--primary)]" />
                    Execution Controls
                </h3>
                <div className="text-xs text-gray-500">
                    Step {totalSteps > 0 ? currentStep + 1 : 0} of {totalSteps}
                </div>
            </div>

            {/* Progress Bar */}
            {totalSteps > 0 && (
                <div className="w-full bg-[var(--border)] rounded-full h-2 overflow-hidden">
                    <div
                        className="h-full bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] transition-all duration-300"
                        style={{ width: `${((currentStep + 1) / totalSteps) * 100}%` }}
                    />
                </div>
            )}

            {/* Control Buttons */}
            <div className="flex items-center gap-2 flex-wrap">
                <button
                    onClick={() => onStepControl("reset")}
                    disabled={totalSteps === 0}
                    className="p-2 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:border-[var(--primary)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    title="Reset to start"
                >
                    <RotateCcw className="w-4 h-4" />
                </button>

                <button
                    onClick={() => onStepControl("prev")}
                    disabled={currentStep === 0 || totalSteps === 0}
                    className="p-2 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:border-[var(--primary)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    title="Previous step"
                >
                    <SkipBack className="w-4 h-4" />
                </button>

                <button
                    onClick={() => onStepControl(isPlaying ? "pause" : "play")}
                    disabled={totalSteps === 0}
                    className="p-3 rounded-lg bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white hover:opacity-90 disabled:opacity-50 disabled:cursor-not-allowed transition-opacity shadow-md"
                    title={isPlaying ? "Pause" : "Play"}
                >
                    {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5" />}
                </button>

                <button
                    onClick={() => onStepControl("next")}
                    disabled={currentStep >= totalSteps - 1 || totalSteps === 0}
                    className="p-2 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:border-[var(--primary)] disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                    title="Next step"
                >
                    <SkipForward className="w-4 h-4" />
                </button>

                {/* Speed Control */}
                <div className="flex items-center gap-2 ml-4">
                    <span className="text-xs font-medium text-gray-500">Speed:</span>
                    {SPEED_OPTIONS.map((option) => (
                        <button
                            key={option.value}
                            onClick={() => onSpeedChange(option.value)}
                            className={`px-3 py-1 rounded-lg text-xs font-medium transition-colors ${playbackSpeed === option.value
                                    ? "bg-[var(--primary)] text-white"
                                    : "bg-[var(--background)] border border-[var(--border)] hover:border-[var(--primary)]"
                                }`}
                        >
                            {option.label}
                        </button>
                    ))}
                </div>
            </div>
        </div>
    );
}
