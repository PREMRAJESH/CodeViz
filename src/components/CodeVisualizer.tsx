"use client";

import { useState, useEffect } from "react";
import { Moon, Sun, Code2, Sparkles } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import CodeEditor from "./CodeEditor";
import VisualizationPanel from "./VisualizationPanel";
import ControlPanel from "./ControlPanel";
import VariablesPanel from "./VariablesPanel";
import { CodeExecutor, ExecutionStep, analyzeAlgorithm } from "@/lib/codeExecutor";
import { EXAMPLE_CODES, ExampleKey, LanguageKey } from "@/lib/exampleCodes";

export default function CodeVisualizer() {
    const { theme, toggleTheme } = useTheme();
    const [code, setCode] = useState(EXAMPLE_CODES.bubbleSort.javascript);
    const [language, setLanguage] = useState<LanguageKey>("javascript");
    const [executionSteps, setExecutionSteps] = useState<ExecutionStep[]>([]);
    const [currentStep, setCurrentStep] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [playbackSpeed, setPlaybackSpeed] = useState(1000);
    const [error, setError] = useState<string>("");

    // Auto-play effect
    useEffect(() => {
        if (isPlaying && currentStep < executionSteps.length - 1) {
            const timer = setTimeout(() => {
                setCurrentStep(currentStep + 1);
            }, playbackSpeed);
            return () => clearTimeout(timer);
        } else if (isPlaying && currentStep >= executionSteps.length - 1) {
            setIsPlaying(false); // Stop at the end
        }
    }, [isPlaying, currentStep, playbackSpeed, executionSteps.length]);

    const handleRunCode = () => {
        try {
            setError("");
            const executor = new CodeExecutor();
            const steps = executor.execute(code, language);
            setExecutionSteps(steps);
            setCurrentStep(0);
            setIsPlaying(false);
        } catch (err: any) {
            setError(err.message || "Failed to execute code");
            setExecutionSteps([]);
        }
    };

    const handleStepControl = (action: "play" | "pause" | "next" | "prev" | "reset") => {
        if (action === "play") {
            setIsPlaying(true);
        } else if (action === "pause") {
            setIsPlaying(false);
        } else if (action === "next" && currentStep < executionSteps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else if (action === "prev" && currentStep > 0) {
            setCurrentStep(currentStep - 1);
        } else if (action === "reset") {
            setCurrentStep(0);
            setIsPlaying(false);
        }
    };

    const handleSpeedChange = (speed: number) => {
        setPlaybackSpeed(speed);
    };

    const handleLoadExample = (exampleKey: ExampleKey) => {
        const example = EXAMPLE_CODES[exampleKey];
        const exampleCode = example[language] || example.javascript;
        setCode(exampleCode);
        setExecutionSteps([]);
        setCurrentStep(0);
        setError("");
    };

    const algorithmInfo = analyzeAlgorithm(code);

    return (
        <div className="flex flex-col h-screen bg-[var(--background)]">
            {/* Header */}
            <header className="border-b border-[var(--border)] bg-[var(--card-bg)] px-6 py-4 card-shadow">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex items-center gap-2 text-2xl font-bold">
                            <Code2 className="w-8 h-8 text-[var(--primary)]" />
                            <span className="gradient-text">CodeViz</span>
                        </div>
                        <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--primary)]/10 text-[var(--primary)] text-sm font-medium">
                            <Sparkles className="w-4 h-4" />
                            <span>Interactive Algorithm Visualizer</span>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <button
                            onClick={toggleTheme}
                            className="p-2 rounded-lg hover:bg-[var(--hover)] transition-colors"
                            aria-label="Toggle theme"
                        >
                            {theme === "dark" ? (
                                <Sun className="w-5 h-5 text-[var(--warning)]" />
                            ) : (
                                <Moon className="w-5 h-5 text-[var(--primary)]" />
                            )}
                        </button>
                    </div>
                </div>
            </header>

            {/* Main Content */}
            <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
                {/* Left Panel - Code Editor */}
                <div className="flex-1 flex flex-col border-r border-[var(--border)] min-h-0">
                    <CodeEditor
                        code={code}
                        language={language}
                        currentLine={executionSteps[currentStep]?.line}
                        onCodeChange={setCode}
                        onLanguageChange={setLanguage}
                        onRun={handleRunCode}
                        onLoadExample={handleLoadExample}
                        error={error}
                    />
                </div>

                {/* Right Panel - Visualization */}
                <div className="flex-1 flex flex-col min-h-0">
                    <VisualizationPanel
                        step={executionSteps[currentStep]}
                        algorithmInfo={algorithmInfo}
                        code={code}
                    />
                </div>
            </div>

            {/* Bottom Panel - Controls & Variables */}
            <div className="border-t border-[var(--border)] bg-[var(--card-bg)] flex flex-col lg:flex-row">
                <div className="flex-1 p-4">
                    <ControlPanel
                        isPlaying={isPlaying}
                        currentStep={currentStep}
                        totalSteps={executionSteps.length}
                        playbackSpeed={playbackSpeed}
                        onStepControl={handleStepControl}
                        onSpeedChange={handleSpeedChange}
                    />
                </div>

                <div className="flex-1 border-t lg:border-t-0 lg:border-l border-[var(--border)] p-4 max-h-48 overflow-y-auto">
                    <VariablesPanel step={executionSteps[currentStep]} />
                </div>
            </div>
        </div>
    );
}
