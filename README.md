# Node.js OS Monitor

A simple command-line system monitor built with Node.js. It displays per-core CPU usage and system memory statistics, refreshing every second.

## Features

- Shows CPU usage for each logical CPU core
- Displays total, used, and free memory
- Refreshes the display every second
- Uses colors to distinguish the monitor heading and memory status

## Requirements

- [Node.js](https://nodejs.org/) (includes npm)

## Installation

Clone the repository and install its dependencies:

```bash
git clone <repository-url>
cd nodejs-os-monitor
npm install
```

Replace `<repository-url>` with the URL of your GitHub repository.

## Usage

Start the monitor with:

```bash
node monitor.js
```

The display updates every second. Press **Ctrl+C** to stop the monitor.

## Screenshot

Save a screenshot of the monitor as `screenshots/monitor.png` in the repository. GitHub will display it here:

![Node.js OS Monitor running in PowerShell](./screenshots/monitor.png)

## License

This project is licensed under the ISC License. See [package.json](package.json) for the license declaration.
