# Memory Allocation Algorithms Frontend

A modern, interactive web interface for exploring three fundamental memory allocation algorithms: First Fit, Best Fit, and Worst Fit.

## 🌟 Features

- **Interactive Algorithm Selection**: Choose between First Fit, Best Fit, and Worst Fit algorithms
- **Detailed Explanations**: Understand how each algorithm works with comprehensive descriptions
- **Source Code Display**: View the core implementation of each algorithm
- **Compilation Instructions**: Get exact commands to compile and run each program
- **Memory Visualization**: See a visual representation of memory allocation
- **Copy-to-Clipboard**: Easy copying of commands and code snippets
- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices

## 🚀 Getting Started

### Prerequisites

- A modern web browser (Chrome, Firefox, Safari, Edge)
- GCC compiler (for compiling the C programs)
- Terminal/Command Prompt

### Installation

1. **Download the Files**: Make sure you have all the files in your project directory:
   ```
   Memory-Allocation-in-OS-main/
   ├── index.html
   ├── styles.css
   ├── script.js
   ├── First_Fit.c
   ├── Best_Fit.c
   ├── Worst_Fit.c
   └── README_FRONTEND.md
   ```

2. **Open the Frontend**: 
   - Double-click `index.html` to open it in your browser
   - Or drag and drop `index.html` into your browser window
   - Or use a local server (recommended for best experience)

### Using a Local Server (Recommended)

For the best experience, serve the files using a local server:

**Using Python:**
```bash
# Python 3
python -m http.server 8000

# Python 2
python -m SimpleHTTPServer 8000
```

**Using Node.js:**
```bash
# Install http-server globally
npm install -g http-server

# Run the server
http-server
```

Then open `http://localhost:8000` in your browser.

## 📖 How to Use

### 1. Algorithm Selection
- Click on any of the three algorithm cards (First Fit, Best Fit, or Worst Fit)
- Each card shows the algorithm's characteristics and benefits

### 2. Understanding the Algorithm
- **How it Works**: Read the detailed explanation of the algorithm's logic
- **Implementation**: View the core source code with syntax highlighting
- **Compilation Instructions**: Get the exact commands to compile the program

### 3. Running the Programs

#### First Fit Algorithm
```bash
# Compile
gcc -o first_fit First_Fit.c

# Run
./first_fit
```

#### Best Fit Algorithm
```bash
# Compile
gcc -o best_fit Best_Fit.c

# Run
./best_fit
```

#### Worst Fit Algorithm
```bash
# Compile
gcc -o worst_fit Worst_Fit.c

# Run
./worst_fit
```

### 4. Program Usage

When you run any of the programs, you'll be prompted to:

1. **Enter total memory size** (in KB)
2. **Choose an operation**:
   - **1. Allocation**: Add a new program to memory
   - **2. Deallocation**: Remove a program from memory
   - **3. Compaction**: Defragment memory
   - **4. Exit**: Close the program

3. **For Allocation**: Enter program ID and size
4. **For Deallocation**: Enter program ID to remove

## 🎯 Algorithm Comparison

| Algorithm | Strategy | Pros | Cons |
|-----------|----------|------|------|
| **First Fit** | Allocates to first suitable block | Fast, Simple | May cause external fragmentation |
| **Best Fit** | Allocates to smallest suitable block | Minimizes internal fragmentation | Slower, may cause external fragmentation |
| **Worst Fit** | Allocates to largest available block | Reduces external fragmentation | May waste memory, slower |

## 🎨 Features Explained

### Interactive Cards
- Hover effects with smooth animations
- Color-coded features for each algorithm
- Responsive design that works on all devices

### Code Display
- Syntax-highlighted code snippets
- Copy-to-clipboard functionality
- Proper formatting and indentation

### Memory Visualization
- Visual representation of memory layout
- Color-coded blocks (allocated vs free)
- Real-time memory statistics

### Navigation
- Keyboard shortcuts (ESC to go back)
- Smooth scrolling and transitions
- Intuitive user interface

## 🔧 Technical Details

### Technologies Used
- **HTML5**: Semantic markup
- **CSS3**: Modern styling with gradients and animations
- **JavaScript**: Interactive functionality
- **Font Awesome**: Icons
- **Google Fonts**: Typography

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Performance
- Optimized animations (60fps)
- Efficient DOM manipulation
- Minimal dependencies

## 🐛 Troubleshooting

### Common Issues

1. **Copy to Clipboard Not Working**
   - Make sure you're using HTTPS or localhost
   - Try clicking the copy button again
   - Manual copy: Select text and Ctrl+C

2. **C Programs Won't Compile**
   - Ensure GCC is installed
   - Check file permissions
   - Verify all C files are in the same directory

3. **Page Not Loading**
   - Check if all files are in the same directory
   - Try using a local server instead of file:// protocol
   - Clear browser cache

### Getting Help

If you encounter any issues:
1. Check the browser console for errors (F12)
2. Ensure all files are present and named correctly
3. Try a different browser
4. Use a local server instead of opening the file directly

## 📝 Contributing

Feel free to contribute improvements:
- Add more algorithms
- Enhance the visualization
- Improve the UI/UX
- Add more interactive features

## 📄 License

This project is open source and available under the MIT License.

---

**Happy Learning! 🎓**

Explore the fascinating world of memory allocation algorithms with this interactive frontend. Each algorithm has its own strengths and use cases, making them essential knowledge for operating system design and computer science education. 