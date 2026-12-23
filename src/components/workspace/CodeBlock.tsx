"use client";

import { Fragment, useEffect, useRef } from "react";
import type { CodeLanguage } from "@/lib/store";

interface CodeBlockProps {
  lines: string[];
  activeLine: number;
  language: CodeLanguage | "js";
}

const KEYWORDS: Record<CodeLanguage | "js", Set<string>> = {
  cpp: new Set([
    "int", "void", "bool", "char", "auto", "const", "for", "while", "if", "else", "return",
    "true", "false", "nullptr", "struct", "class", "vector", "string", "unordered_map", "stack",
    "queue", "swap", "size_t", "new", "and", "or",
  ]),
  java: new Set([
    "int", "void", "boolean", "char", "final", "for", "while", "if", "else", "return", "true",
    "false", "null", "class", "new", "List", "ArrayList", "Map", "HashMap", "Deque", "ArrayDeque",
    "Queue", "LinkedList", "String", "public", "private",
  ]),
  python: new Set([
    "def", "for", "in", "while", "if", "elif", "else", "return", "True", "False", "None", "and",
    "or", "not", "class", "range", "len", "append", "pop", "popleft",
  ]),
  js: new Set([
    "function", "const", "let", "var", "for", "while", "if", "else", "return", "true", "false",
    "null", "new", "of", "in",
  ]),
};

const TOKEN_RE =
  /(\/\/.*|#.*|"(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b)/g;

function highlightLine(line: string, language: CodeLanguage | "js") {
  const kw = KEYWORDS[language];
  const parts = line.split(TOKEN_RE);

  return parts.map((part, idx) => {
    if (!part) return null;
    const isComment =
      (language === "python" && part.startsWith("#")) ||
      (language !== "python" && part.startsWith("//"));
    if (isComment) {
      return (
        <span key={idx} className="text-ink-muted/70 italic">
          {part}
        </span>
      );
    }
    if (part.startsWith('"') || part.startsWith("'")) {
      return (
        <span key={idx} className="text-state-final">
          {part}
        </span>
      );
    }
    if (/^\d+$/.test(part)) {
      return (
        <span key={idx} className="text-state-comparing">
          {part}
        </span>
      );
    }
    if (kw.has(part)) {
      return (
        <span key={idx} className="text-state-visited font-medium">
          {part}
        </span>
      );
    }
    return <Fragment key={idx}>{part}</Fragment>;
  });
}

export default function CodeBlock({ lines, activeLine, language }: CodeBlockProps) {
  const activeRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    activeRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [activeLine]);

  return (
    <div className="font-mono text-xs leading-6 tabular-nums">
      {lines.map((line, idx) => {
        const lineNum = idx + 1;
        const isActive = activeLine === lineNum;
        return (
          <div
            key={lineNum}
            ref={isActive ? activeRef : null}
            className={`flex items-start px-2.5 rounded-[6px] transition-colors ${
              isActive
                ? "bg-raised text-ink ring-1 ring-inset ring-accent/50"
                : "text-ink-muted"
            }`}
          >
            <span
              className={`w-6 shrink-0 select-none text-right pr-2.5 ${
                isActive ? "text-accent font-semibold" : "text-ink-muted/60"
              }`}
            >
              {lineNum}
            </span>
            <pre className="whitespace-pre overflow-x-auto">{highlightLine(line, language)}</pre>
          </div>
        );
      })}
    </div>
  );
}
