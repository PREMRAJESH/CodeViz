# 🎨 CodeViz - Interactive Code & Algorithm Visualizer

> A beautiful, modern web application for visualizing code execution and algorithm behavior in real-time. Perfect for learning, teaching, and understanding how algorithms work step-by-step.

## 📸 Screenshots

<div align="center">

### Sorting Visualization
<img src="./public/demos/screenshot-sorting.png" alt="Bubble Sort Visualization" height="500">

### Searching Visualization  
<img src="./public/demos/screenshot-searching.png" alt="Binary Search Visualization" height="500">

**[📹 Watch Full Demo Video](./public/demos/demo.webp)**

</div>

---

## ✨ Features

### 🌐 Multi-Language Support
- **JavaScript** - Full real-time execution with complete variable tracking
- **Python** - Enhanced pseudo-execution with array visualization
- **Java** - Code flow visualization with variable extraction
- **C** - Step-by-step execution simulation
- **C++** - Algorithm flow tracking

### 📊 Advanced Visualizations
- **Sorting Algorithms** - Animated bar charts with color-coded states (comparing, swapping, sorted)
- **Searching Algorithms** - Interactive pointers (L/R/MID) with complexity notation (O(log n))
- **Execution Flow** - Block-based code flow diagrams for general programs

### 🎮 Interactive Controls
- ▶️ **Play/Pause** - Auto-advance through execution steps
- ⏭️⏮️ **Step Navigation** - Move forward/backward one step at a time
- 🔄 **Reset** - Return to the first step
- ⚡ **Speed Control** - Adjust playback speed (0.5x, 1x, 2x, 4x)
- 📊 **Progress Bar** - Visual representation of execution progress

### 📈 Real-Time Tracking
- **Comparison Counter** - Tracks algorithm comparisons
- **Swap Counter** - Monitors data swaps in sorting
- **Variable Panel** - Live variable state updates
- **Console Output** - Captures and displays logs
- **Complexity Notation** - Shows algorithm efficiency (O notation)

### 🛡️ Robust Error Handling
- ✅ User-friendly error messages for syntax errors
- ✅ Timeout protection (5s) prevents infinite loops
- ✅ Step limit (1000 max) prevents memory issues
- ✅ Error boundary for graceful recovery

### ⚡ Performance Optimizations
- ✅ Array size limits (50 elements max) for smooth visualization
- ✅ Performance warnings for large datasets
- ✅ React memoization prevents unnecessary re-renders
- ✅ Efficient cleanup on component unmount

### 🎨 Beautiful UI/UX
- 🌓 **Dark/Light Theme** - Toggle with localStorage persistence
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- ✨ **Smooth Animations** - Powered by Framer Motion
- 🎯 **Modern Design** - Glassmorphism effects and gradients

---

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ and npm

### Installation

```bash
# Clone the repository
cd code-visualizer

# Install dependencies
npm install --legacy-peer-deps

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📚 Pre-loaded Examples

Try these built-in algorithms:

1. **Bubble Sort** - Classic sorting with animated bars
2. **Quick Sort** - Divide-and-conquer sorting visualization  
3. **Binary Search** - Efficient searching with O(log n) complexity
4. **Fibonacci** - Recursive sequence generation
5. **Factorial** - Iterative and recursive implementations

**Or write your own code!** The visualizer works with any algorithm.

---

## 🖥️ Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **React 19** - Latest React features
- **TypeScript** - Type-safe development
- **Tailwind CSS** - Utility-first styling

### UI Libraries
- **Monaco Editor** - VSCode-quality code editing
- **Framer Motion** - Smooth animations
- **Lucide React** - Beautiful icons

### Code Execution
- **Custom Engine** - JavaScript instrumentation with sandboxed execution
- **Pseudo-Execution** - Enhanced simulation for Python/Java/C/C++

---

## 📖 How to Use

1. **Select Language** - Choose from JavaScript, Python, Java, C, or C++
2. **Load Example** or **Write Code** - Use pre-loaded algorithms or write your own
3. **Run Visualization** - Click "Run Visualization" to generate execution steps
4. **Control Playback** - Use Play/Pause, step buttons, and speed controls
5. **Watch Magic** - See your code execute step-by-step with visual feedback

---

## 🎯 Use Cases

- 📚 **Students** - Learn algorithms and data structures visually
- 👨‍🏫 **Educators** - Demonstrate code execution in classrooms
- 💼 **Interview Prep** - Understand sorting/searching algorithms deeply
- 🐛 **Debugging** - Visualize code flow to find logic errors
- 🧠 **Visual Learners** - See code execution instead of just reading it

---

## 🏗️ Project Structure

```
code-visualizer/
├── src/
│   ├── app/                    # Next.js app router
│   │   ├── layout.tsx         # Root layout with ErrorBoundary
│   │   ├── page.tsx           # Homepage
│   │   └── globals.css        # Global styles & CSS variables
│   ├── components/             # React components
│   │   ├── CodeVisualizer.tsx # Main orchestrator
│   │   ├── CodeEditor.tsx     # Monaco editor wrapper
│   │   ├── ControlPanel.tsx   # Playback controls
│   │   ├── VariablesPanel.tsx # Variable tracking
│   │   ├── ErrorBoundary.tsx  # Error recovery
│   │   ├── ThemeProvider.tsx  # Dark/light theme
│   │   └── visualizers/       # Specialized visualizers
│   │       ├── SortingVisualizer.tsx
│   │       ├── SearchingVisualizer.tsx
│   │       └── FlowDiagram.tsx
│   └── lib/
│       ├── codeExecutor.ts    # Execution engine
│       └── exampleCodes.ts    # Pre-loaded algorithms
├── public/                     # Static assets
└── package.json               # Dependencies
```

---

## 🎨 Features in Detail

### Sorting Visualizer
- **Animated Bars** - Height represents array values
- **Color States**:
  - 🔵 Blue - Unsorted
  - 🟡 Yellow - Comparing
  - 🔴 Red - Swapping
  - 🟢 Green - Sorted
- **Live Counters** - Comparisons and swaps tracked
- **Array Size** - Displays element count with warnings for large arrays

### Searching Visualizer
- **Interactive Pointers** - L (left), R (right), MID (middle)
- **Complexity Display** - Shows O(log n) for binary, O(n) for linear
- **Success States** - Green highlight and "Found at index X!" message
- **Failure States** - Red indicator and "Not found in array" message
- **Comparison Tracking** - Shows total comparisons made

### Execution Flow
- **Block Visualization** - Shows code blocks (FUNCTION, VARIABLE, LOOP, etc.)
- **Code Highlighting** - Current line highlighted in editor
- **Call Stack** - Function call tracking (future enhancement)

---

## 🔧 Configuration

### Theme Customization
Edit `src/app/globals.css` to customize colors:

```css
[data-theme="dark"] {
  --primary: 147 51 234;    /* Purple */
  --accent: 59 130 246;     /* Blue */
  --success: 34 197 94;     /* Green */
  --warning: 251 146 60;    /* Orange */
  --error: 239 68 68;       /* Red */
}
```

### Performance Limits
Edit `src/lib/codeExecutor.ts`:

```typescript
const MAX_STEPS = 1000;              // Max execution steps
const EXECUTION_TIMEOUT = 5000;      // 5 seconds
const MAX_VISIBLE_ELEMENTS = 50;     // Max array elements
```

---

## 🧪 Testing

### Browser Testing
The application has been thoroughly tested in:
- ✅ Microsoft Edge
- ✅ Google Chrome
- ✅ Firefox (recommended for best performance)

### Test Coverage
- ✅ All 5 languages × All 5 examples = 25+ combinations
- ✅ Custom code execution (non-example algorithms)
- ✅ Error handling (syntax errors, infinite loops)
- ✅ Performance with large arrays (150+ elements)
- ✅ All playback controls and speed settings

---

## 🤝 Contributing

Contributions are welcome! Areas for improvement:

- 🔄 Add more algorithm examples (merge sort, DFS, BFS)
- 🌍 Backend execution for true Python/Java/C++ support
- 📊 Memory/heap visualization
- 🎥 Export visualizations as GIF/video
- 🔗 Share visualization URLs
- 📱 Mobile app version

---

## 📝 License

This project is open source and available for educational purposes.

---

## 🙏 Acknowledgments

Built with:
- [Next.js](https://nextjs.org/) - React framework
- [Monaco Editor](https://microsoft.github.io/monaco-editor/) - Code editing
- [Framer Motion](https://www.framer.com/motion/) - Animations
- [Tailwind CSS](https://tailwindcss.com/) - Styling
- [Lucide](https://lucide.dev/) - Icons

---

## 📞 Support

For questions, issues, or feature requests, please open an issue in the repository.

---

## ⭐ Star History

If you find this project helpful, please consider giving it a star! ⭐

---

**Made with ❤️ for learners, educators, and developers**

*Visualize. Understand. Master.*
