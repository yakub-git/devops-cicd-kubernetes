# DevOps CI/CD Kubernetes Project

A containerized Node.js application deployed to Kubernetes with an automated GitHub Actions CI pipeline.

## Architecture

GitHub
   ↓
GitHub Actions
   ↓
Docker Build
   ↓
Kubernetes Deployment
   ↓
Kubernetes Service
   ↓
Node.js Application

## Technologies Used

- Linux
- Git
- GitHub
- GitHub Actions
- Docker
- Kubernetes
- kind
- Node.js

## Project Features

- Created a Node.js web application
- Containerized the application using Docker
- Created an automated GitHub Actions CI pipeline
- Built Docker images through GitHub Actions
- Created a Kubernetes Deployment
- Deployed two application replicas
- Exposed the application using a Kubernetes NodePort Service
- Demonstrated Kubernetes self-healing
- Scaled the application from 2 to 3 replicas
- Performed a rolling update from Docker image 1.0 to 2.0
- Verified application availability through Kubernetes

## Kubernetes

### Deployment

The application runs with multiple replicas for availability.

```bash
kubectl get deployment devops-app
