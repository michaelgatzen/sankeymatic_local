#!/bin/bash

# Quick Start Script for SankeyMATIC CLI

echo "SankeyMATIC CLI Setup"
echo "===================="
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "Error: Node.js is not installed"
    echo "Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "Node.js version: $(node --version)"
echo ""

# Install dependencies
echo "Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✓ Installation complete!"
    echo ""
    echo "Try the example:"
    echo "  node cli.js examples/budget.txt output.png"
    echo ""
    echo "For more options, see CLI_README.md"
else
    echo ""
    echo "✗ Installation failed"
    exit 1
fi
