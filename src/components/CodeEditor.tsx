"use client";

import { Editor } from "@monaco-editor/react";
import { useTheme } from "./ThemeProvider";
import { Play, FileCode, ChevronDown } from "lucide-react";
import { ExampleKey, LanguageKey } from "@/lib/exampleCodes";
import { useState } from "react";

interface CodeEditorProps {
    code: string;
    language: LanguageKey;
    currentLine?: number;
    onCodeChange: (code: string) => void;
    onLanguageChange: (language: LanguageKey) => void;
    onRun: () => void;
    onLoadExample: (example: ExampleKey) => void;
    error?: string;
}

const LANGUAGES: { value: LanguageKey; label: string; monacoLang: string }[] = [
    { value: "javascript", label: "JavaScript", monacoLang: "javascript" },
    { value: "python", label: "Python", monacoLang: "python" },
    { value: "java", label: "Java", monacoLang: "java" },
    { value: "c", label: "C", monacoLang: "c" },
    { value: "cpp", label: "C++", monacoLang: "cpp" },
];

const EXAMPLES: { value: ExampleKey; label: string }[] = [
    { value: "bubbleSort", label: "Bubble Sort" },
    { value: "quickSort", label: "Quick Sort" },
    { value: "binarySearch", label: "Binary Search" },
    { value: "fibonacci", label: "Fibonacci" },
    { value: "factorial", label: "Factorial" },
];

export default function CodeEditor({
    code,
    language,
    currentLine,
    onCodeChange,
    onLanguageChange,
    onRun,
    onLoadExample,
    error
}: CodeEditorProps) {
    const { theme } = useTheme();
    const [showExamples, setShowExamples] = useState(false);
    const [showLanguages, setShowLanguages] = useState(false);

    const currentLanguage = LANGUAGES.find(l => l.value === language) || LANGUAGES[0];

    return (
        <div className="flex flex-col h-full">
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-3 p-4 border-b border-[var(--border)] bg-[var(--card-bg)]">
                <div className="flex items-center gap-2">
                    <FileCode className="w-5 h-5 text-[var(--primary)]" />
                    <span className="font-semibold text-sm">Code Editor</span>
                </div>

                {/* Language Selector */}
                <div className="relative">
                    <button
                        onClick={() => setShowLanguages(!showLanguages)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:border-[var(--primary)] transition-colors text-sm font-medium"
                    >
                        <span>{currentLanguage.label}</span>
                        <ChevronDown className="w-4 h-4" />
                    </button>

                    {showLanguages && (
                        <div className="absolute top-full left-0 mt-1 w-40 bg-[var(--card-bg)] border border-[var(--border)] rounded-lg shadow-lg z-10 animate-scale-in">
                            {LANGUAGES.map((lang) => (
                                <button
                                    key={lang.value}
                                    onClick={() => {
                                        onLanguageChange(lang.value);
                                        setShowLanguages(false);
                                    }}
                                    className="w-full px-4 py-2 text-left hover:bg-[var(--hover)] transition-colors text-sm first:rounded-t-lg last:rounded-b-lg"
                                >
                                    {lang.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Examples Dropdown */}
                <div className="relative">
                    <button
                        onClick={() => setShowExamples(!showExamples)}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-[var(--background)] border border-[var(--border)] hover:border-[var(--primary)] transition-colors text-sm font-medium"
                    >
                        <span>Load Example</span>
                        <ChevronDown className="w-4 h-4" />
                    </button>

                    {showExamples && (
                        <div className="absolute top-full left-0 mt-1 w-48 bg-[var(--card-bg)] border border-[var(--border)] rounded-lg shadow-lg z-10 animate-scale-in">
                            {EXAMPLES.map((example) => (
                                <button
                                    key={example.value}
                                    onClick={() => {
                                        onLoadExample(example.value);
                                        setShowExamples(false);
                                    }}
                                    className="w-full px-4 py-2 text-left hover:bg-[var(--hover)] transition-colors text-sm first:rounded-t-lg last:rounded-b-lg"
                                >
                                    {example.label}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Run Button */}
                <button
                    onClick={onRun}
                    className="ml-auto flex items-center gap-2 px-4 py-2 rounded-lg bg-gradient-to-r from-[var(--primary)] to-[var(--secondary)] text-white font-semibold hover:opacity-90 transition-opacity shadow-lg text-sm"
                >
                    <Play className="w-4 h-4" />
                    <span>Run Visualization</span>
                </button>
            </div>

            {/* Error Message */}
            {error && (
                <div className="px-4 py-3 bg-[var(--error)]/10 border-b border-[var(--error)] text-[var(--error)] text-sm">
                    <strong>Error:</strong> {error}
                </div>
            )}

            {/* Editor */}
            <div className="flex-1 min-h-0">
                <Editor
                    height="100%"
                    language={currentLanguage.monacoLang}
                    value={code}
                    onChange={(value) => onCodeChange(value || "")}
                    theme={theme === "dark" ? "vs-dark" : "light"}
                    options={{
                        minimap: { enabled: false },
                        fontSize: 14,
                        lineNumbers: "on",
                        scrollBeyondLastLine: false,
                        automaticLayout: true,
                        tabSize: 2,
                        wordWrap: "on",
                        formatOnPaste: true,
                        formatOnType: true,
                        renderLineHighlight: "all",
                        lineDecorationsWidth: 10,
                        lineNumbersMinChars: 3,
                        glyphMargin: true,
                    }}
                    onMount={(editor) => {
                        if (currentLine !== undefined) {
                            editor.revealLineInCenter(currentLine + 1);
                            editor.deltaDecorations([], [
                                {
                                    range: {
                                        startLineNumber: currentLine + 1,
                                        startColumn: 1,
                                        endLineNumber: currentLine + 1,
                                        endColumn: 1
                                    },
                                    options: {
                                        isWholeLine: true,
                                        className: "current-line-highlight",
                                        glyphMarginClassName: "current-line-glyph"
                                    }
                                }
                            ]);
                        }
                    }}
                />
            </div>
        </div>
    );
}
