#!/bin/bash

# Quick test to verify the CLI tool structure
# This doesn't run the actual CLI (which requires npm install)
# but verifies all files are in place

echo "SankeyMATIC CLI - File Check"
echo "============================="
echo ""

errors=0

check_file() {
    if [ -f "$1" ]; then
        echo "✓ $1"
    else
        echo "✗ $1 - MISSING"
        ((errors++))
    fi
}

echo "Checking core files..."
check_file "cli.js"
check_file "package.json"
check_file "build/cli.html"
check_file "build/sankeymatic.js"
check_file "build/sankey.js"
check_file "build/constants.js"

echo ""
echo "Checking documentation..."
check_file "CLI_README.md"
check_file "GETTING_STARTED.md"

echo ""
echo "Checking examples..."
check_file "examples/budget.txt"
check_file "examples/energy.txt"

echo ""
echo "---"
if [ $errors -eq 0 ]; then
    echo "✓ All files present!"
    echo ""
    echo "Next steps:"
    echo "1. Install Node.js from https://nodejs.org/"
    echo "2. Run: npm install"
    echo "3. Test: node cli.js examples/budget.txt output.png"
    echo ""
    echo "See GETTING_STARTED.md for detailed instructions."
else
    echo "✗ $errors file(s) missing"
    echo "Please check the installation."
fi
