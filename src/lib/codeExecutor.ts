export interface ExecutionStep {
    line: number;
    variables: Record<string, any>;
    scope: string;
    arrayStates?: ArrayState[];
    operation?: string;
    callStack: StackFrame[];
    output?: string;
}

export interface ArrayState {
    name: string;
    values: number[];
    comparing?: number[];
    swapping?: number[];
    sorted?: number[];
    pivot?: number;
    mid?: number;
    left?: number;
    right?: number;
}

export interface StackFrame {
    function: string;
    line: number;
    variables: Record<string, any>;
}

const MAX_STEPS = 1000;
const EXECUTION_TIMEOUT = 5000; // 5 seconds

export class CodeExecutor {
    private steps: ExecutionStep[] = [];
    private outputs: string[] = [];
    private startTime: number = 0;

    execute(code: string, language: string): ExecutionStep[] {
        this.steps = [];
        this.outputs = [];
        this.startTime = Date.now();

        try {
            if (language === "javascript") {
                this.executeJavaScript(code);
            } else {
                this.createEnhancedPseudoSteps(code, language);
            }

            // Check if we hit the step limit
            if (this.steps.length >= MAX_STEPS) {
                this.steps.push({
                    line: 0,
                    variables: { warning: "Step limit reached" },
                    scope: "warning",
                    callStack: [],
                    output: `⚠️ Execution stopped: Generated ${MAX_STEPS} steps. Your code may have too many operations or an infinite loop.`
                });
            }
        } catch (error: any) {
            console.error("Execution error:", error);

            // Provide user-friendly error messages
            let errorMessage = error.message || "Unknown error occurred";
            let errorType = "Error";

            if (error instanceof SyntaxError) {
                errorType = "Syntax Error";
                errorMessage = this.getFriendlySyntaxError(error.message);
            } else if (error.message.includes("undefined")) {
                errorType = "Reference Error";
                errorMessage = "You're trying to use a variable or function that doesn't exist. Check for typos!";
            } else if (error.message.includes("timeout") || error.message.includes("Execution time")) {
                errorType = "Timeout Error";
                errorMessage = "Your code took too long to run. You might have an infinite loop!";
            }

            this.steps.push({
                line: 0,
                variables: { error: errorMessage, errorType },
                scope: "error",
                callStack: [],
                output: `❌ ${errorType}: ${errorMessage}`
            });
        }

        return this.steps;
    }

    private getFriendlySyntaxError(message: string): string {
        if (message.includes("Unexpected token")) {
            return "There's a syntax error in your code. Check for missing brackets, parentheses, or semicolons.";
        }
        if (message.includes("Unexpected end")) {
            return "Your code is incomplete. You might be missing a closing bracket or brace.";
        }
        if (message.includes("Unexpected identifier")) {
            return "There's an unexpected word in your code. Check for missing operators or keywords.";
        }
        return "There's a syntax error in your code. Please check your code structure.";
    }

    private checkTimeout() {
        if (Date.now() - this.startTime > EXECUTION_TIMEOUT) {
            throw new Error("Execution time exceeded limit. Possible infinite loop detected.");
        }
    }

    private executeJavaScript(code: string) {
        const wrappedCode = this.wrapCodeForExecution(code);

        const captureStep = (line: number, vars: any, operation?: string) => {
            // Check for step limit and timeout
            if (this.steps.length >= MAX_STEPS) {
                throw new Error("Step limit reached");
            }
            this.checkTimeout();

            this.steps.push({
                line: line - 1,
                variables: { ...vars },
                scope: "global",
                operation,
                callStack: [],
                output: this.outputs.join('\n')
            });
        };

        const customConsole = {
            log: (...args: any[]) => {
                const output = args.map(a =>
                    typeof a === 'object' ? JSON.stringify(a) : String(a)
                ).join(' ');
                this.outputs.push(output);
            }
        };

        try {
            const func = new Function('__capture', 'console', wrappedCode);
            func(captureStep, customConsole);
        } catch (error: any) {
            if (error.message === "Step limit reached") {
                throw error;
            }
            throw new Error(`Execution failed: ${error.message}`);
        }
    }

    private wrapCodeForExecution(code: string): string {
        const lines = code.split('\n');
        let wrapped: string[] = [];
        let lineNum = 0;

        for (let line of lines) {
            lineNum++;
            const trimmed = line.trim();

            if (!trimmed || trimmed.startsWith('//') || trimmed.startsWith('/*') || trimmed.startsWith('*')) {
                wrapped.push(line);
                continue;
            }

            wrapped.push(line);

            if (this.shouldCapture(trimmed)) {
                const vars = this.extractVarsFromLine(trimmed, lineNum, code);
                wrapped.push(`  try { __capture(${lineNum}, {${vars}}); } catch(e) { if (e.message === "Step limit reached") throw e; }`);
            }
        }

        return wrapped.join('\n');
    }

    private shouldCapture(line: string): boolean {
        return (
            /(?:let|const|var)\s+\w+/.test(line) ||
            /\w+\s*=\s*/.test(line) ||
            /for\s*\(/.test(line) ||
            /while\s*\(/.test(line) ||
            /if\s*\(/.test(line) ||
            /console\.log/.test(line) ||
            /return\s+/.test(line)
        );
    }

    private extractVarsFromLine(line: string, lineNum: number, fullCode: string): string {
        const precedingCode = fullCode.split('\n').slice(0, lineNum).join('\n');
        const varNames = new Set<string>();

        const varMatches = precedingCode.matchAll(/(?:let|const|var)\s+(\w+)/g);
        for (const match of varMatches) {
            varNames.add(match[1]);
        }

        const funcMatches = precedingCode.matchAll(/function\s+\w+\s*\(([^)]*)\)/g);
        for (const match of funcMatches) {
            const params = match[1].split(',');
            params.forEach(p => {
                const paramName = p.trim().split('=')[0].trim();
                if (paramName) varNames.add(paramName);
            });
        }

        return Array.from(varNames)
            .filter(v => v && v !== 'undefined')
            .map(v => `${v}: typeof ${v} !== 'undefined' ? ${v} : undefined`)
            .join(', ');
    }

    private createEnhancedPseudoSteps(code: string, language: string) {
        const lines = code.split('\n');
        const variables: Record<string, any> = {};

        const arrayPattern = language === 'python'
            ? /\[(\d+(?:,\s*\d+)*)\]/
            : /\{(\d+(?:,\s*\d+)*)\}/;

        const arrayMatch = code.match(arrayPattern);
        if (arrayMatch) {
            const arrayValues = arrayMatch[1].split(',').map(n => parseInt(n.trim())).filter(n => !isNaN(n));

            // Limit array size for performance
            if (arrayValues.length > 100) {
                variables.warning = `Array has ${arrayValues.length} elements. Showing first 100.`;
                variables.arr = arrayValues.slice(0, 100);
            } else {
                variables.arr = arrayValues;
            }
            variables.numbers = variables.arr;
        }

        const numMatches = code.matchAll(/(?:range|length|size|len)\((\d+)\)|=\s*(\d+)/g);
        for (const match of numMatches) {
            const num = parseInt(match[1] || match[2]);
            if (!isNaN(num)) {
                if (variables.arr) {
                    variables.n = variables.arr.length || num;
                } else {
                    variables.n = num;
                }
            }
        }

        lines.forEach((line, index) => {
            // Check step limit
            if (this.steps.length >= MAX_STEPS) {
                return;
            }

            const trimmed = line.trim();
            if (!trimmed || this.isComment(trimmed, language)) {
                return;
            }

            const stepVars = { ...variables };

            if (language === 'python') {
                const forMatch = trimmed.match(/for\s+(\w+)\s+in\s+range\((\d+)\)/);
                if (forMatch) {
                    stepVars[forMatch[1]] = 0;
                    stepVars.range_end = parseInt(forMatch[2]);
                }
            } else {
                const forMatch = trimmed.match(/for\s*\(\s*(?:int|let|var)?\s*(\w+)\s*=\s*(\d+)/);
                if (forMatch) {
                    stepVars[forMatch[1]] = parseInt(forMatch[2]);
                }
            }

            const assignMatch = trimmed.match(/(\w+)\s*=\s*(\d+)/);
            if (assignMatch && !trimmed.includes('for')) {
                stepVars[assignMatch[1]] = parseInt(assignMatch[2]);
            }

            this.steps.push({
                line: index,
                variables: stepVars,
                scope: "global",
                callStack: [],
                output: ""
            });
        });
    }

    private isComment(line: string, language: string): boolean {
        if (language === 'python') {
            return line.startsWith('#');
        } else if (language === 'java' || language === 'c' || language === 'cpp' || language === 'javascript') {
            return line.startsWith('//') || line.startsWith('/*') || line.startsWith('*');
        }
        return false;
    }
}

export function analyzeAlgorithm(code: string): {
    type: "sorting" | "searching" | "recursion" | "loops" | "general";
    algorithm?: string;
    arrayName?: string;
} {
    const lowerCode = code.toLowerCase();

    if (lowerCode.includes('bubble') ||
        (lowerCode.includes('for') && lowerCode.includes('swap') && lowerCode.includes('arr[j]'))) {
        return { type: "sorting", algorithm: "bubble", arrayName: "arr" };
    }

    if (lowerCode.includes('quick') || lowerCode.includes('partition')) {
        return { type: "sorting", algorithm: "quick", arrayName: "arr" };
    }

    if (lowerCode.includes('merge') && lowerCode.includes('sort')) {
        return { type: "sorting", algorithm: "merge", arrayName: "arr" };
    }

    if (lowerCode.includes('binary') && lowerCode.includes('search')) {
        return { type: "searching", algorithm: "binary", arrayName: "arr" };
    }

    if (lowerCode.includes('linear') && lowerCode.includes('search')) {
        return { type: "searching", algorithm: "linear", arrayName: "arr" };
    }

    if (lowerCode.match(/function\s+\w+\s*\([^)]*\)\s*{[\s\S]*\1\s*\(/)) {
        return { type: "recursion" };
    }

    if (lowerCode.includes('for') || lowerCode.includes('while')) {
        return { type: "loops" };
    }

    return { type: "general" };
}
