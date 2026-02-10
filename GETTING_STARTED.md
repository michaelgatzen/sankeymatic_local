# SankeyMATIC CLI - Getting Started

## What Has Been Created

I've successfully converted the SankeyMATIC web application into a command-line tool! Here's what was added:

### New Files

1. **cli.js** - The main command-line script
2. **package.json** - Node.js project configuration with dependencies
3. **build/cli.html** - Minimal HTML wrapper for headless browser rendering
4. **CLI_README.md** - Full documentation for using the CLI
5. **setup.sh** - Quick setup script
6. **examples/** - Example input files:
   - budget.txt - Simple budget flow diagram
   - energy.txt - Energy distribution diagram

## Installation Steps

### 1. Install Node.js ✅

You already have Node.js installed! (If you need to install it on another system, see below)

Download from https://nodejs.org/ (get the LTS version)
- Or use a package manager:
  - macOS: `brew install node`
  - Ubuntu/Debian: `sudo apt install nodejs npm`
  - Windows: Download installer from nodejs.org

### 2. Install Dependencies ✅

You've already run this step! For reference:
```bash
npm install
```

This installs Puppeteer (headless Chrome automation library) which is needed to render the diagrams.

## Usage ✅ Ready to Use!

The CLI tool is now fully working! Here's how to use it:

### Basic Command

```bash
node cli.js <input-file> <output-file>
```

### Examples

**Simple diagram with default settings:**
```bash
node cli.js examples/budget.txt my-diagram.png
```

**High-resolution diagram:**
```bash
node cli.js examples/budget.txt budget-hires.png --scale=4
```

**Custom dimensions:**
```bash
node cli.js examples/energy.txt energy.png --width=1200 --height=800 --scale=3
```

### Options

- `--scale=N` - Scale factor (1-6, default: 2)
  - Higher values = higher resolution
  - Recommended: 2-3 for web, 4-6 for print
- `--width=N` - Diagram width in pixels (default: 960)
- `--height=N` - Diagram height in pixels (default: 600)

## Input File Format

Create a text file with your diagram source code using the SankeyMATIC syntax:

```
// Define flows: Source [Amount] Target
Wages [1500] Budget
Other [250] Budget

Budget [450] Taxes
Budget [420] Housing
Budget [400] Food

// Set node colors
:Budget #057

// Set individual flow colors
Budget [160] Other Necessities #606
```

**Syntax Rules:**
- `Source [Amount] Target` - Define a flow
- `:NodeName #hexcolor` - Set node color
- `Source [Amount] Target #hexcolor` - Set flow color
- `// Comment` - Add comments

For full syntax documentation, see: http://sankeymatic.com/build/

## How It Works

The CLI tool:
1. Reads your diagram source from the input file
2. Launches a headless Chrome browser (via Puppeteer)
3. Loads the SankeyMATIC rendering engine
4. Processes and renders your diagram
5. Converts SVG → Canvas → PNG
6. Saves the output file

## Next Steps

### Test It Out

1. Install dependencies: `npm install`
2. Try the example: `node cli.js examples/budget.txt test-output.png`
3. Open `test-output.png` to see your diagram!

### Create Your Own Diagrams

1. Create a new text file with your data
2. Use the web version to test syntax: http://sankeymatic.com/build/
3. Save the source code to a file
4. Run: `node cli.js your-file.txt output.png`

### Optional: Install Globally

To use `sankeymatic` command anywhere:
```bash
npm install -g .
```

Then use:
```bash
sankeymatic input.txt output.png --scale=3
```

## Troubleshooting

**"npm: command not found"**
- Node.js is not installed. Install it from https://nodejs.org/

**"Chromium download failed"**
- Check internet connection
- Try: `rm -rf node_modules && npm install`

**Low quality output**
- Increase scale: `--scale=4` or higher

**Diagram looks wrong**
- Test syntax on web version first
- Check for syntax errors in input file

## Additional Resources

- **Full CLI Documentation**: See CLI_README.md
- **Web Version**: http://sankeymatic.com/build/
- **SankeyMATIC Manual**: http://sankeymatic.com/manual/

---

**Ready to use!** Just install Node.js and run `npm install` to get started.
