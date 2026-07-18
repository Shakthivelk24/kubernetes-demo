# 🚀 Kubernetes Demo

A simple Kubernetes deployment demo for a Node.js application. This project demonstrates how to containerize an application using Docker and deploy it on Kubernetes with Minikube.

---

## 📌 Features

- Dockerized Node.js application
- Kubernetes Deployment
- Kubernetes Service
- Docker Compose support
- Automated deployment script
- Minikube compatible
- Easy local Kubernetes setup

---

## 📂 Project Structure

```
kubernetes-demo/
│── k8s/
│   ├── deployment.yaml
│   ├── service.yaml
│
│── Dockerfile
│── docker-compose.yaml
│── deploy.sh
│── commands.txt
│── .dockerignore
│── .gitignore
│── package.json
│── README.md
```

---

## 🛠️ Tech Stack

- Node.js
- Docker
- Kubernetes
- Minikube
- Docker Compose

---

## 📋 Prerequisites

Make sure the following tools are installed:

- Node.js
- Docker Desktop
- Kubernetes
- kubectl
- Minikube

Verify installation:

```bash
docker --version
kubectl version --client
minikube version
node -v
```

---

## 📥 Clone Repository

```bash
git clone https://github.com/Shakthivelk24/kubernetes-demo.git

cd kubernetes-demo
```

---

# 🐳 Build Docker Image

```bash
docker build -t kubernetes-demo .
```

Check image

```bash
docker images
```

---

# ▶️ Run with Docker

```bash
docker run -p 3000:3000 kubernetes-demo
```

Open

```
http://localhost:3000
```

---

# 🐳 Run with Docker Compose

```bash
docker compose up --build
```

Stop containers

```bash
docker compose down
```

---

# ☸️ Start Minikube

```bash
minikube start
```

Check status

```bash
minikube status
```

---

# 📦 Deploy to Kubernetes

Apply Deployment

```bash
kubectl apply -f k8s/deployment.yaml
```

Apply Service

```bash
kubectl apply -f k8s/service.yaml
```

Or apply everything

```bash
kubectl apply -f k8s/
```

---

# 📋 Verify Resources

Pods

```bash
kubectl get pods
```

Deployments

```bash
kubectl get deployments
```

Services

```bash
kubectl get svc
```

---

# 🌐 Access Application

If using Minikube

```bash
minikube service <service-name>
```

Or

```bash
kubectl port-forward service/<service-name> 3000:3000
```

Then open

```
http://localhost:3000
```

---

# 📜 Useful Commands

View pods

```bash
kubectl get pods
```

Describe pod

```bash
kubectl describe pod <pod-name>
```

Logs

```bash
kubectl logs <pod-name>
```

Delete deployment

```bash
kubectl delete deployment <deployment-name>
```

Delete service

```bash
kubectl delete service <service-name>
```

Delete all resources

```bash
kubectl delete -f k8s/
```

---

# ⚡ Deployment Script

Run the deployment automation script

```bash
chmod +x deploy.sh

./deploy.sh
```

---

# 📚 Learning Objectives

- Build Docker images
- Containerize a Node.js application
- Deploy applications on Kubernetes
- Create Deployments and Services
- Expose applications using Kubernetes Services
- Manage pods using kubectl
- Deploy applications with Minikube

---

# 📷 Project Workflow

```
Node.js Application
        │
        ▼
Docker Image
        │
        ▼
Docker Container
        │
        ▼
Kubernetes Deployment
        │
        ▼
Pods
        │
        ▼
Service
        │
        ▼
Browser
```

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch

```bash
git checkout -b feature-name
```

3. Commit changes

```bash
git commit -m "Added new feature"
```

4. Push

```bash
git push origin feature-name
```

5. Create a Pull Request

---

## 📄 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

**Shakthivel K**

- GitHub: https://github.com/Shakthivelk24
- LinkedIn: https://www.linkedin.com/in/shakthi-vel-k-b35484343/

⭐ If you found this project helpful, don't forget to star the repository.
