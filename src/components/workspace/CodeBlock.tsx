"use client";

import { Fragment, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import type { CodeLanguage } from "@/lib/store";

interface CodeBlockProps {
  lines: string[];
  activeLine: number | null;
  language: CodeLanguage | "js";
}

const KEYWORDS: Record<CodeLanguage | "js", Set<string>> = {
  cpp: new Set([
    "int", "long", "double", "float", "void", "bool", "char", "auto", "const", "for", "while",
    "do", "if", "else", "switch", "case", "default", "break", "continue", "return", "true", "false",
    "nullptr", "struct", "class", "public", "private", "vector", "string", "pair", "tuple",
    "unordered_map", "unordered_set", "map", "set", "stack", "queue", "deque", "priority_queue",
    "swap", "size_t", "new", "and", "or", "cout", "cin", "endl", "using", "namespace",
  ]),
  java: new Set([
    "int", "long", "double", "float", "void", "boolean", "char", "final", "for", "while", "do",
    "if", "else", "switch", "case", "default", "break", "continue", "return", "true", "false",
    "null", "class", "new", "List", "ArrayList", "Map", "HashMap", "Set", "HashSet", "Deque",
    "ArrayDeque", "Queue", "LinkedList", "PriorityQueue", "Arrays", "Collections", "Math",
    "String", "StringBuilder", "System", "public", "private", "static",
  ]),
  python: new Set([
    "def", "lambda", "for", "in", "while", "if", "elif", "else", "match", "case", "break",
    "continue", "pass", "return", "True", "False", "None", "and", "or", "not", "is", "class",
    "nonlocal", "global", "range", "len", "append", "pop", "popleft", "set", "dict", "list",
    "enumerate", "sorted", "zip", "sum", "max", "min", "abs", "any", "all",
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
    if (activeLine === null) return;
    activeRef.current?.scrollIntoView({ block: "nearest", behavior: "smooth" });
  }, [activeLine]);

  return (
    <div className="font-mono text-xs leading-6 tabular-nums">
      {lines.map((line, idx) => {
        const lineNum = idx + 1;
        const isActive = activeLine !== null && activeLine === lineNum;
        return (
          <div
            key={lineNum}
            ref={isActive ? activeRef : null}
            className={`relative flex items-start px-2.5 rounded-[6px] transition-colors duration-200 ${
              isActive ? "text-ink" : "text-ink-muted"
            }`}
          >
            {isActive && (
              <motion.span
                layoutId="cv-active-code-line"
                transition={{ type: "spring", stiffness: 360, damping: 32, mass: 0.7 }}
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 rounded-[6px] bg-raised ring-1 ring-inset ring-accent/50"
              />
            )}
            <span
              className={`relative z-10 w-6 shrink-0 select-none text-right pr-2.5 transition-colors duration-200 ${
                isActive ? "text-accent font-semibold" : "text-ink-muted/60"
              }`}
            >
              {lineNum}
            </span>
            <pre className="relative z-10 whitespace-pre overflow-x-auto">
              {highlightLine(line, language)}
            </pre>
          </div>
        );
      })}
    </div>
  );
}
