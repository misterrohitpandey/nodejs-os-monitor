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

## Running with Kubernetes

### Prerequisites

- [Docker Desktop](https://www.docker.com/products/docker-desktop/) installed and running.
- Kubernetes enabled in Docker Desktop.
- [kubectl](https://kubernetes.io/docs/tasks/tools/) installed.

### Start the local Kubernetes cluster

Enable Kubernetes in Docker Desktop settings and verify the cluster:

```bash
kubectl config use-context docker-desktop
kubectl get nodes
```

Ensure the node is in the `Ready` state.

### Deploy the monitor

Build the Docker image first if you haven't already:

```bash
docker build -t nodejs-os-monitor:1.0 .
```

Apply the Kubernetes Deployment:

```bash
kubectl apply -f k8s/deployment.yaml
```

### Check the Deployment and Pod

```bash
kubectl get deployments
kubectl get pods
```

### View application logs

```bash
kubectl logs -f deployment/nodejs-os-monitor
```

Press `Ctrl+C` to stop following the logs. This does not stop the application running in Kubernetes.

### Remove the Deployment

```bash
kubectl delete -f k8s/deployment.yaml
```

### Notes

This application runs as a long-lived Kubernetes workload. It does not require a Service because it does not expose a network endpoint.

The monitor reports CPU and memory statistics visible to the container environment, which may differ from host operating-system statistics.

The local Docker Desktop Kubernetes cluster can be stopped when it is not needed.

## License

This project is licensed under the ISC License. See [package.json](package.json) for the license declaration.
