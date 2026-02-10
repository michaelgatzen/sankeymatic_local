#!/bin/bash
# Install system dependencies for SankeyMATIC CLI on Linux
# Run with sudo: sudo ./install-linux-deps.sh

set -e

echo "Installing system dependencies for Puppeteer/Chrome..."
echo ""

# Detect the Linux distribution
if [ -f /etc/os-release ]; then
    . /etc/os-release
    OS=$ID
else
    echo "Cannot detect Linux distribution"
    exit 1
fi

case $OS in
    ubuntu|debian)
        echo "Detected Ubuntu/Debian"
        apt-get update
        apt-get install -y \
            ca-certificates \
            fonts-liberation \
            libasound2 \
            libatk-bridge2.0-0 \
            libatk1.0-0 \
            libc6 \
            libcairo2 \
            libcups2 \
            libdbus-1-3 \
            libexpat1 \
            libfontconfig1 \
            libgbm1 \
            libgcc1 \
            libglib2.0-0 \
            libgtk-3-0 \
            libnspr4 \
            libnss3 \
            libpango-1.0-0 \
            libpangocairo-1.0-0 \
            libstdc++6 \
            libx11-6 \
            libx11-xcb1 \
            libxcb1 \
            libxcomposite1 \
            libxcursor1 \
            libxdamage1 \
            libxext6 \
            libxfixes3 \
            libxi6 \
            libxrandr2 \
            libxrender1 \
            libxss1 \
            libxtst6 \
            lsb-release \
            wget \
            xdg-utils
        ;;
    
    centos|rhel|fedora|rocky|almalinux)
        echo "Detected CentOS/RHEL/Fedora"
        yum install -y \
            alsa-lib \
            atk \
            cups-libs \
            gtk3 \
            libXcomposite \
            libXcursor \
            libXdamage \
            libXext \
            libXi \
            libXrandr \
            libXScrnSaver \
            libXtst \
            pango \
            xorg-x11-fonts-100dpi \
            xorg-x11-fonts-75dpi \
            xorg-x11-fonts-cyrillic \
            xorg-x11-fonts-misc \
            xorg-x11-fonts-Type1 \
            xorg-x11-utils \
            nss \
            nspr
        ;;
    
    *)
        echo "Unsupported distribution: $OS"
        echo "Please install Chrome/Chromium dependencies manually"
        exit 1
        ;;
esac

echo ""
echo "✓ Dependencies installed successfully!"
echo ""
echo "Now you can run:"
echo "  npm install"
echo "  node cli.js examples/cells.txt cells.png"
echo ""
