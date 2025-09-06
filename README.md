# 🚦 Adaptive Traffic Management System

An **AI + IoT powered Smart Traffic Light Control System** that uses **vehicle detection, machine learning, and IoT-based interconnected traffic signals** to optimize urban traffic flow.

---

## 📂 Project Structure

adaptive-traffic-management/
│── README.md # Project documentation
│── package.json # Root scripts for running backend + frontend
│── requirements.txt # Python requirements for ML & IoT
│── docker-compose.yml # Optional container setup
│── .gitignore # Ignore unnecessary files
│
├── backend/ # Backend API & business logic (Express.js)
│ ├── app.js # Main backend entry point
│ ├── routes/ # API routes
│ │ ├── traffic.js
│ │ └── signals.js
│ ├── controllers/ # Request handling
│ │ ├── trafficController.js
│ │ └── signalController.js
│ ├── models/ # Database schemas (MongoDB)
│ │ ├── Traffic.js
│ │ └── Signal.js
│ ├── services/ # Business logic
│ ├── middleware/ # Auth, validation
│ └── config/ # DB connection
│
├── frontend/ # Web dashboard (React + Tailwind + Vite)
│ ├── src/
│ │ ├── components/ # Navbar, TrafficCard
│ │ ├── pages/ # Home, LiveTraffic, Analytics
│ │ └── services/ # API integration
│ └── package.json
│
├── ml_model/ # AI/ML models (Python)
│ ├── notebooks/ # Jupyter notebooks
│ ├── training/ # Training scripts
│ │ ├── vehicle_detection.py
│ │ └── traffic_forecast.py
│ ├── models/ # Saved ML models
│ ├── inference/ # Real-time inference
│ │ ├── signal_controller.py
│ │ └── congestion_predictor.py
│ └── utils/ # Helper functions
│
├── iot/ # IoT edge device code
│ ├── raspberry_pi/ # Vehicle detection & MQTT publisher
│ │ ├── camera_module.py
│ │ └── mqtt_publisher.py
│ ├── esp32/ # Traffic light hardware control
│ │ ├── signal_control.ino
│ │ └── emergency_mode.ino
│ └── config/
│
├── database/ # Database setup
│ ├── migrations/
│ ├── traffic_schema.sql
│ └── seed_data.sql
│
└── deployment/ # Deployment setup
├── docker/ # Dockerfiles for backend & ML
├── k8s/ # Kubernetes manifests
├── ci-cd/ # Pipeline configs
└── monitoring/ # Grafana/Prometheus

yaml
Copy code

---

## 🛠️ Tech Stack

- **Frontend** → React + Tailwind (Vite)
- **Backend** → Node.js (Express) + MongoDB/PostgreSQL
- **ML** → Python (OpenCV, TensorFlow/PyTorch, Scikit-learn)
- **IoT** → Raspberry Pi (Python + MQTT), ESP32 (Arduino C++)
- **Deployment** → Docker, Kubernetes, Grafana, Prometheus

---

## ⚡ Setup Instructions

### 1️⃣ Clone the Repo
```bash
git clone https://github.com/your-username/adaptive-traffic-management.git
cd adaptive-traffic-management
2️⃣ Install Dependencies
bash
Copy code
# Install backend + frontend dependencies
npm run install:all
3️⃣ Database Setup
PostgreSQL (example)
bash
Copy code
psql -U postgres
CREATE DATABASE trafficdb;
\i database/traffic_schema.sql;
\i database/seed_data.sql;
🚀 Run Project
Backend (Express.js)
bash
Copy code
npm run start:backend
# Runs on http://localhost:5000
Frontend (React + Tailwind + Vite)
bash
Copy code
npm run start:frontend
# Runs on http://localhost:5173
Machine Learning (Python)
bash
Copy code
cd ml_model
pip install -r ../requirements.txt
python inference/signal_controller.py
IoT (Raspberry Pi)
bash
Copy code
cd iot/raspberry_pi
pip install opencv-python paho-mqtt
python camera_module.py
python mqtt_publisher.py
IoT (ESP32 - Arduino IDE)
Open Arduino IDE

Load iot/esp32/signal_control.ino

Select Board: ESP32

Upload

⚡ Run Everything Together
bash
Copy code
# Start backend + frontend together
npm run start:all
Optional (if using Docker):

bash
Copy code
docker-compose up --build
🔄 Workflow (Data Flow)
yaml
Copy code
[ IoT (Raspberry Pi / ESP32) ]
         |
         v
[ Backend (Express API) ]  <---->  [ Database (PostgreSQL/MongoDB) ]
         |
         v
[ ML Model (Python Inference) ]
         |
         v
[ Frontend Dashboard (React + Tailwind) ]
IoT devices detect vehicles → publish counts via MQTT

Backend receives data → stores in DB → forwards to ML

ML decides signal timings → updates backend → IoT ESP32 controls lights

Frontend fetches live data → displays traffic + analytics