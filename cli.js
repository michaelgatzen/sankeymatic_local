#!/usr/bin/env node

/**
 * SankeyMATIC CLI
 * Command-line tool to generate Sankey diagram PNG files from source code
 */

const fs = require('fs');
const path = require('path');
const puppeteer = require('puppeteer');

// Parse command-line arguments
const args = process.argv.slice(2);

if (args.length < 2) {
  console.error('Usage: sankeymatic <input-file> <output-file> [options]');
  console.error('');
  console.error('Arguments:');
  console.error('  input-file   Path to the text file containing diagram source code');
  console.error('  output-file  Path for the output PNG file');
  console.error('');
  console.error('Options:');
  console.error('  --scale=N    Scale factor for output (1-6, default: 2)');
  console.error('  --width=N    Diagram width in pixels (default: 960)');
  console.error('  --height=N   Diagram height in pixels (default: 600)');
  console.error('');
  console.error('Example:');
  console.error('  sankeymatic diagram.txt output.png --scale=3');
  process.exit(1);
}

const inputFile = args[0];
const outputFile = args[1];

// Parse options
const options = {
  scale: 2,
  width: 960,
  height: 600
};

for (let i = 2; i < args.length; i++) {
  const arg = args[i];
  if (arg.startsWith('--scale=')) {
    options.scale = parseInt(arg.split('=')[1], 10);
    if (options.scale < 1 || options.scale > 6) {
      console.error('Error: Scale must be between 1 and 6');
      process.exit(1);
    }
  } else if (arg.startsWith('--width=')) {
    options.width = parseInt(arg.split('=')[1], 10);
  } else if (arg.startsWith('--height=')) {
    options.height = parseInt(arg.split('=')[1], 10);
  }
}

// Main function
async function generateDiagram() {
  try {
    // Read the input file
    if (!fs.existsSync(inputFile)) {
      console.error(`Error: Input file '${inputFile}' not found`);
      process.exit(1);
    }

    const diagramSource = fs.readFileSync(inputFile, 'utf8');
    console.log(`Read diagram source from: ${inputFile}`);

    // Launch headless browser
    console.log('Launching headless browser...');
    const browser = await puppeteer.launch({
      executablePath: '/usr/bin/chromium',
      headless: 'new',
      args: [
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-crash-reporter',
        '--disable-dev-shm-usage'
      ]
    });

    const page = await browser.newPage();

    // Set viewport size
    await page.setViewport({
      width: options.width + 100,
      height: options.height + 100,
      deviceScaleFactor: 1
    });

    // Load the HTML file
    const htmlPath = path.join(__dirname, 'build', 'cli.html');
    await page.goto(`file://${htmlPath}`, { waitUntil: 'networkidle0' });

    console.log('Rendering diagram...');

    // Inject the diagram source and trigger rendering
    const result = await page.evaluate(async (source, width, height, scale) => {
      // Add better error tracking
      const originalGetElementById = document.getElementById.bind(document);
      let lastAccessedId = null;
      document.getElementById = function(id) {
        lastAccessedId = id;
        return originalGetElementById(id);
      };

      try {
        // Set the diagram dimensions
        if (window.setDiagramSize) {
          window.setDiagramSize(width, height);
        }

        // Set the input
        const flowsInput = document.getElementById('flows_in');
        if (!flowsInput) {
          throw new Error('flows_in element not found');
        }
        flowsInput.value = source;

        // Process the diagram
        if (!window.process_sankey) {
          throw new Error('process_sankey function not found');
        }
        window.process_sankey();

        // Wait longer for rendering to complete (D3 animations, etc.)
        await new Promise(resolve => setTimeout(resolve, 2000));

        // Get the SVG element
        const svgEl = document.getElementById('sankey_svg');
        if (!svgEl) {
          throw new Error('sankey_svg element not found');
        }

        // Debug: Check what's in the SVG
        const svgChildren = svgEl.children.length;
        const paths = svgEl.querySelectorAll('path').length;
        const texts = svgEl.querySelectorAll('text').length;
        const rects = svgEl.querySelectorAll('rect').length;

        // Get the canvas element
        const canvasEl = document.getElementById('png_preview');
        if (!canvasEl) {
          throw new Error('png_preview element not found');
        }

        const chartEl = document.getElementById('chart');
        const orig = { 
          w: chartEl.clientWidth || width, 
          h: chartEl.clientHeight || height 
        };

        const scaleFactor = scale;
        const scaled = { 
          w: orig.w * scaleFactor, 
          h: orig.h * scaleFactor 
        };

        const offset = {
          x: (scaled.w - orig.w) / (2 * scaleFactor),
          y: (scaled.h - orig.h) / (2 * scaleFactor),
        };

        const canvasContext = canvasEl.getContext('2d');
        const svgContent = (new XMLSerializer()).serializeToString(svgEl);

        canvasEl.width = scaled.w;
        canvasEl.height = scaled.h;

        // Use Canvg to render SVG to canvas
        if (!window.canvg || !window.canvg.Canvg) {
          throw new Error('Canvg library not loaded');
        }

        const canvgObj = window.canvg.Canvg.fromString(
          canvasContext,
          svgContent,
          {
            ignoreMouse: true,
            ignoreAnimation: true,
            ignoreDimensions: true,
            scaleWidth: scaled.w,
            scaleHeight: scaled.h,
            offsetX: offset.x,
            offsetY: offset.y,
          }
        );

        await canvgObj.render();

        // Get the data URL
        const dataURL = canvasEl.toDataURL('image/png');
        
        return { 
          success: true, 
          dataURL: dataURL,
          width: scaled.w,
          height: scaled.h,
          debug: {
            svgChildren,
            paths,
            texts,
            rects
          }
        };
      } catch (error) {
        return { 
          success: false, 
          error: error.message,
          lastElement: lastAccessedId,
          stack: error.stack
        };
      }
    }, diagramSource, options.width, options.height, options.scale);

    if (!result.success) {
      let errorMsg = `Diagram rendering failed: ${result.error}`;
      if (result.lastElement) {
        errorMsg += `\nLast accessed element ID: ${result.lastElement}`;
      }
      if (result.stack) {
        errorMsg += `\nStack: ${result.stack}`;
      }
      throw new Error(errorMsg);
    }

    console.log(`Generated ${result.width}x${result.height} PNG`);
    
    if (result.debug) {
      console.log(`SVG contains: ${result.debug.svgChildren} children, ${result.debug.paths} paths, ${result.debug.texts} texts, ${result.debug.rects} rects`);
    }

    // Convert data URL to buffer and save
    const base64Data = result.dataURL.replace(/^data:image\/png;base64,/, '');
    const buffer = Buffer.from(base64Data, 'base64');

    // Ensure output directory exists
    const outputDir = path.dirname(outputFile);
    if (outputDir && !fs.existsSync(outputDir)) {
      fs.mkdirSync(outputDir, { recursive: true });
    }

    fs.writeFileSync(outputFile, buffer);
    console.log(`Saved diagram to: ${outputFile}`);

    await browser.close();
    console.log('Done!');

  } catch (error) {
    console.error('Error:', error.message);
    process.exit(1);
  }
}

// Run the main function
generateDiagram();
