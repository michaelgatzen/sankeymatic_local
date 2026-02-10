# SankeyMATIC Command-Line Tool

This directory contains a command-line interface (CLI) for SankeyMATIC that allows you to generate Sankey diagram PNG files from text input files.

## Installation

1. Install Node.js (version 18 or higher)

2. Install dependencies:
   ```bash
   npm install
   ```

## Usage

```bash
node cli.js <input-file> <output-file> [options]
```

Or if installed globally:
```bash
npm install -g .
sankeymatic <input-file> <output-file> [options]
```

### Arguments

- `input-file`: Path to the text file containing diagram source code
- `output-file`: Path for the output PNG file

### Options

- `--scale=N`: Scale factor for output (1-6, default: 2)
  - 1 = normal size
  - 2 = 2x size (default)
  - 3 = 3x size
  - etc.
- `--width=N`: Diagram width in pixels (default: 960)
- `--height=N`: Diagram height in pixels (default: 600)

### Examples

Generate a diagram with default settings:
```bash
node cli.js examples/budget.txt output.png
```

Generate a high-resolution diagram:
```bash
node cli.js examples/budget.txt budget-hires.png --scale=4
```

Generate a diagram with custom dimensions:
```bash
node cli.js examples/energy.txt energy.png --width=1200 --height=800 --scale=3
```

## Input File Format

The input file should contain Sankey diagram source code in the same format used by the SankeyMATIC web application. Here's a simple example:

```
// Define flows between nodes
Source A [100] Target 1
Source A [50] Target 2
Source B [75] Target 1

// Set node colors
:Source A #ff0000
:Target 1 #00ff00

// Set individual flow colors
Source B [25] Target 2 #0000ff
```

### Basic Syntax

- **Flow definition**: `Source [Amount] Target`
- **Node color**: `:NodeName #hexcolor`
- **Flow color**: `Source [Amount] Target #hexcolor`
- **Comments**: Lines starting with `//` are ignored

See the web version at http://sankeymatic.com/build/ for full documentation on the input format.

## Example Files

The `examples/` directory contains sample input files:
- `budget.txt` - Simple budget flow diagram
- `energy.txt` - Energy distribution diagram

## How It Works

The CLI tool:
1. Reads your diagram source code from the input file
2. Launches a headless Chrome browser using Puppeteer
3. Loads the SankeyMATIC rendering engine
4. Processes your diagram
5. Renders it to an SVG
6. Converts the SVG to a PNG using the Canvg library
7. Saves the PNG file

## Troubleshooting

### Error: "Command not found"
Make sure you have Node.js installed and in your PATH.

### Error: "Chromium download failed"
Puppeteer downloads Chromium automatically. If it fails, check your internet connection and try:
```bash
rm -rf node_modules
npm install
```

### Low quality output
Increase the `--scale` parameter for higher resolution:
```bash
node cli.js input.txt output.png --scale=4
```

### Diagram looks wrong
Make sure your input file uses the correct SankeyMATIC syntax. Test it on the web version first: http://sankeymatic.com/build/

## License

SankeyMATIC is licensed under GPL-3.0. See LICENSE.txt for details.

## Credits

- Original SankeyMATIC web application by Steve Bogart
- CLI wrapper created for command-line usage
- Uses D3.js and Canvg libraries
