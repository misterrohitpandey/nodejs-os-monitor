# Node.js OS Monitor

A simple command-line system monitor built with Node.js. It displays per-core CPU usage and system memory statistics, refreshing every second.

## Screenshot

![Node.js OS Monitor running in PowerShell](./screenshots/monitor.png)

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
npm start
```

The display updates every second. Press **Ctrl+C** to stop the monitor.

## Running with Docker

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.

### Build the Docker image

Run the following command from the project root directory:

```bash
docker build -t nodejs-os-monitor:1.0 .
```

### Run the monitor

```bash
docker run --rm -it --name os-monitor nodejs-os-monitor:1.0
```

The monitor displays CPU usage and memory statistics, refreshing every second. Press `Ctrl+C` to stop it. If the terminal does not respond to the interrupt, stop the container from another terminal:

```bash
docker stop --time 2 os-monitor
```

### View running containers

```bash
docker ps
```

### Notes

This application uses Node.js's operating-system APIs to retrieve CPU and memory statistics. When running inside Docker, the reported statistics may differ from those of the host operating system, depending on the container runtime and resource limits.

## License

This project is licensed under the ISC License. See [package.json](package.json) for the license declaration.
