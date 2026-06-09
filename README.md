# 🍔 E-Foods — Microservices-Based Food Ordering System

**Cloud-Native Food Ordering & Delivery System** is a robust, scalable application built using a **Microservice Architecture** designed to streamline the end-to-end food ordering process. This system enables **restaurants**, **customers**, and **delivery agents** to interact seamlessly through independently deployable services.

Built using the **MERN stack** (MongoDB, Express.js, React.js, Node.js) and fully **Dockerized** for cloud-native deployments, each microservice (e.g., Authentication, Menu, Orders, Payments, Notifications, Delivery) functions independently, allowing for high **fault tolerance** and **easy maintenance**.


## 🚀 Key Features

- Modular microservices architecture
- Dynamic menu and restaurant management
- Real-time order status and tracking
- Multiple payment gateway integration
- User role management (Admin, Customer, Restaurant, Rider)
- API Gateway with service discovery
- Docker & container orchestration support

---

## Prerequisites

- Node.js and npm installed
- Docker and Docker Compose installed
- Kubernetes (minikube or any cluster) installed
- Git installed

---

## Backend Microservices

1. Clone the repository:

```bash
git clone https://github.com/aditibh19/e-foods.git
```

2. Navigate to the project folder:

```bash
cd e-foods
```

3. Each service (Restaurant Management, Order Management, Delivery Management, Payment Management) has its own folder.

4. Build Docker images for each service:

```bash
docker build -t restaurant-management-service-kashvi ./restaurant-management-service-kashvi
docker build -t payment-and-notification-management-service-aditi ./payment-and-notification-management-service-aditi
docker build -t order-management-service-himnish ./order-management-service-himnish
docker build -t delivery-management-service-arav ./delivery-management-service-arav
```

5. Apply Kubernetes configuration files:

```bash
kubectl apply -f k8s/restaurant-management-service-kashvi.yaml
kubectl apply -f k8s/payment-and-notification-management-service-aditi.yaml
kubectl apply -f k8s/order-management-service-himnish.yaml
kubectl apply -f k8s/delivery-management-service-arav.yaml
```

6. Set up Database Services (MongoDB) by applying the relevant deployment YAMLs:

```bash
kubectl apply -f k8s/database-deployment.yaml
```

7. Expose services using LoadBalancer.

---

## Frontend (React Web Client)

1. Navigate to the client folder:

```bash
cd eFoods-frontend
```

2. Install dependencies:

```bash
npm install
```

3. Start the frontend locally:

```bash
npm run dev
```

Build a production version:

```bash
npm run build
```

4. Dockerize the frontend:

```bash
docker build -t eFoods-frontend ./eFoods-frontend
```

5. Deploy frontend via Kubernetes:

```bash
kubectl apply -f k8s/eFoods-frontend.yaml
```

---

## Environment Variables

Create a `.env` file in each service folder with the following variables:

```env
PORT=5001
NODE_ENV=development

orderServiceDB_MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/orderServiceDB?retryWrites=true&w=majority
restaurantServiceDB_MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/restaurantServiceDB?retryWrites=true&w=majority
deliveryServiceDB_MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/deliveryServiceDB?retryWrites=true&w=majority
paymentServiceDB_MONGO_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/paymentServiceDB?retryWrites=true&w=majority

JWT_SECRET=your_jwt_secret
STRIPE_SECRET_KEY=sk_test_your_stripe_key
```

| Service | Port |
|---|---|
| Restaurant Management | 5000 |
| Order Management | 5001 |
| Delivery Management | 5003 |
| Payment & Notification | 5004 |

---

## Payment Integration Setup

- Configure payment gateway credentials (Stripe/PayHere/FriMi) in the environment variables.
- For sandbox testing, use provided test keys from [dashboard.stripe.com](https://dashboard.stripe.com).

---

## SMS and Email Notifications

- Sign up for SMS/Email service (e.g., Twilio, SendGrid).
- Set API keys in environment variables.

---

## Accessing the Platform

- Open browser and access frontend via LoadBalancer IP / Ingress domain.
- Customers can browse restaurants, order food, track deliveries.

---

## Monitoring & Debugging

Use the following commands to monitor deployment:

```bash
kubectl get pods
kubectl get services
```

Check pod logs:

```bash
kubectl logs [pod-name]
```

-