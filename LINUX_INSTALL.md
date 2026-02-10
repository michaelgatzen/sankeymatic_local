# Installing on Linux (Without Docker)

If you're running the CLI tool directly on a Linux system (not in Docker), you need to install system dependencies for Puppeteer's Chrome browser.

## Quick Install

### Ubuntu/Debian

```bash
sudo apt-get update
sudo apt-get install -y \
    ca-certificates \
    fonts-liberation \
    libasound2 \
    libatk-bridge2.0-0 \
    libatk1.0-0 \
    libcups2 \
    libdbus-1-3 \
    libgbm1 \
    libgtk-3-0 \
    libnspr4 \
    libnss3 \
    libxcomposite1 \
    libxdamage1 \
    libxrandr2 \
    xdg-utils \
    wget
```

### CentOS/RHEL/Fedora

```bash
sudo yum install -y \
    alsa-lib \
    atk \
    cups-libs \
    gtk3 \
    libXcomposite \
    libXdamage \
    libXrandr \
    libXScrnSaver \
    nss \
    pango
```

## Or Use the Install Script

```bash
chmod +x install-linux-deps.sh
sudo ./install-linux-deps.sh
```

## Then Install Node Dependencies

```bash
npm install
```

## Test It

```bash
node cli.js examples/budget.txt test.png
```

## Troubleshooting

### Still getting "cannot open shared object file" errors?

Run this to see which libraries are missing:
```bash
ldd ~/.cache/puppeteer/chrome/*/chrome-linux64/chrome | grep "not found"
```

Then install the missing packages.

### Alternative: Use System Chrome

If you have Chrome or Chromium already installed, you can tell Puppeteer to use it instead:

```bash
# Find Chrome path
which google-chrome || which chromium-browser || which chromium

# Set environment variable
export PUPPETEER_EXECUTABLE_PATH=/usr/bin/google-chrome

# Run the CLI
node cli.js examples/cells.txt cells.png
```

### Run in Docker Instead

If dependency installation is difficult, use Docker:

```bash
docker build -t sankeymatic-cli .
docker run --rm -v $(pwd):/data sankeymatic-cli /data/examples/cells.txt /data/cells.png
```

This avoids all system dependency issues.
