# 📊 Analytics Manager Project

## 🚀 Overview
The **Analytics Manager Project** is a full-stack application designed to simulate user interactions on an online course platform and analyze activity in real time. It leverages event-driven architecture using **Apache Kafka** for data streaming, along with monitoring and visualization tools to provide meaningful insights.

The system simulates multiple users performing actions like viewing, buying, and enrolling in courses, and processes this data for analytics and monitoring.


## 🏗️ Architecture

The project follows a microservices/event-driven architecture:

- **Backend**: Spring Boot
- **Message Broker**: Apache Kafka (with Zookeeper)
- **Monitoring**: Prometheus
- **Visualization**: Grafana
- **Frontend**: React (npm-based)
- **User Simulation**: Session-based multi-user simulation


## ⚙️ Tech Stack

### Backend
- Spring Boot
- Kafka Producer & Consumer
- REST APIs

### Messaging & Streaming
- Apache Kafka
- Zookeeper

### Monitoring & Visualization
- Prometheus (metrics collection)
- Grafana (dashboard visualization)

### Frontend
- React.js (npm)
- Session-based user simulation


## 🔁 Data Flow

1. Users interact with the frontend (view, buy, enroll in courses).
2. Backend APIs capture these events.
3. Events are published to Kafka topics via **Producer**.
4. Kafka **Consumers** process these events.
5. Metrics are exposed and collected by Prometheus.
6. Grafana dashboards visualize real-time analytics.


## 👥 User Simulation

- Multiple users are simulated using **session management**.
- Each session behaves like an independent user.
- Activities simulated:
  - Course Views
  - Course Purchases
  - Course Enrollments


## 📡 Kafka Integration

### Producer
- Sends user activity events to Kafka topics.
- Events include:
  - User ID
  - Action Type (view, buy, enroll)
  - Timestamp

### Consumer
- Listens to Kafka topics.
- Processes incoming events for analytics and monitoring.


## 📊 Monitoring with Prometheus

- Spring Boot exposes metrics endpoints.
- Prometheus scrapes these metrics at regular intervals.
- Metrics include:
  - Event counts
  - API usage
  - System performance


## 📈 Visualization with Grafana

- Grafana connects to Prometheus as a data source.
- Dashboards display:
  - User activity trends
  - Event frequency
  - System health metrics


## 📸 Screenshots

### Grafana Prometheus Dashboard
![Grafana Prometheus Dashboard](screenshots/grafana.png)


## 🖥️ Frontend Features

- Built using React.js
- Simulates:
  - Course browsing
  - Buying courses
  - Enrolling in courses
- Uses sessions to represent different users interacting simultaneously


## 🧪 How to Run

### Prerequisites
- Java (JDK 17+)
- Node.js & npm
- Docker (optional but recommended)
- Kafka & Zookeeper setup


### 1. Start Kafka & Zookeeper
```bash
# Start Zookeeper
.\bin\windows\zookeeper-server-start.bat .\config\zookeeper.properties

# Start Kafka
.\bin\windows\kafka-server-start.bat .\config\server.properties
```

### 2. Run Backend (Spring Boot)


### 3. Run Frontend (React)
```bash
npm start
```

### 4. Start Prometheus service


### 5. Start Grafana service
- Open Grafana at: `http://localhost:3000`
- Configure Prometheus as a data source
- Create dashboard
- Add queries


## 🎯 Key Features

- Real-time event streaming using Kafka
- Scalable producer-consumer architecture
- Multi-user simulation using sessions
- Metrics collection with Prometheus
- Interactive dashboards with Grafana
- Full-stack implementation with React + Spring Boot


## 🔮 Future Improvements

- Add authentication & authorization
- Persist analytics data in a database
- Advanced user behavior analytics
- Deploy using Kubernetes
- Add alerting with Prometheus Alertmanager