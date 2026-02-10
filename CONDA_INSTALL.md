# Installing with Conda

This guide shows how to set up the SankeyMATIC CLI in a conda environment on Linux.

## Quick Start

### 1. Create the Conda Environment

```bash
conda env create -f environment.yml
```

This installs Node.js and all the system libraries that Puppeteer's Chrome needs.

### 2. Activate the Environment

```bash
conda activate sankeymatic
```

### 3. Install Node Dependencies

```bash
npm install
```

### 4. Run the CLI

```bash
node cli.js examples/cells.txt cells.png
```

## Troubleshooting

### If you still get library errors

Some Chrome dependencies might not be available in conda. Check what's missing:

```bash
ldd ~/.cache/puppeteer/chrome/*/chrome-linux64/chrome | grep "not found"
```

If libraries are still missing, you have two options:

#### Option A: Install missing system packages

Use your system package manager (requires sudo):

**Ubuntu/Debian:**
```bash
sudo apt-get install -y libnss3 libatk-bridge2.0-0 libgtk-3-0
```

**CentOS/RHEL:**
```bash
sudo yum install -y nss atk gtk3
```

#### Option B: Use system Chrome

If Chrome/Chromium is already installed on your system:

```bash
# Find Chrome
which google-chrome || which chromium-browser

# Tell Puppeteer to use it
export PUPPETEER_EXECUTABLE_PATH=$(which google-chrome)

# Run CLI
node cli.js examples/cells.txt cells.png
```

To make this permanent, add to your `~/.bashrc` or activate script:
```bash
echo 'export PUPPETEER_EXECUTABLE_PATH=$(which google-chrome)' >> ~/.bashrc
```

Or create a conda activate script:
```bash
mkdir -p $CONDA_PREFIX/etc/conda/activate.d
echo 'export PUPPETEER_EXECUTABLE_PATH=/usr/bin/google-chrome' > $CONDA_PREFIX/etc/conda/activate.d/env_vars.sh
```

### Skip Chromium download during npm install

If you want to use system Chrome and skip downloading Puppeteer's Chromium:

```bash
export PUPPETEER_SKIP_DOWNLOAD=true
npm install
```

Then always set `PUPPETEER_EXECUTABLE_PATH` when running.

## Updating the Environment

To update dependencies:

```bash
conda env update -f environment.yml
npm install
```

## Removing the Environment

```bash
conda deactivate
conda env remove -n sankeymatic
```

## Using in Scripts

Make sure to activate the environment first:

```bash
#!/bin/bash
eval "$(conda shell.bash hook)"
conda activate sankeymatic

node cli.js input.txt output.png
```

## Integration with Workflows

### For Nextflow with Conda

Create a `nextflow.config`:

```groovy
process {
    conda = 'environment.yml'
}
```

Or specify in the process:

```groovy
process SANKEY {
    conda 'environment.yml'
    
    input:
    path input_file
    
    output:
    path "*.png"
    
    script:
    """
    node ${projectDir}/cli.js ${input_file} output.png --scale=3
    """
}
```

### For Snakemake

In your Snakefile:

```python
rule sankey:
    input:
        "data/{sample}.txt"
    output:
        "results/{sample}.png"
    conda:
        "environment.yml"
    shell:
        "node cli.js {input} {output} --scale=3"
```

## Best Practices

1. **Always activate the environment** before running the CLI
2. **Don't mix conda and system pip** - use npm for JavaScript packages
3. **Keep environment.yml in version control** for reproducibility
4. **Consider using mamba** for faster environment creation: `mamba env create -f environment.yml`
