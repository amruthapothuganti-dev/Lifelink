# LifeLink+ – Smart Emergency Healthcare Resource Management Platform

> "Connecting Lives, Resources, and Care in Real Time."

LifeLink+ is a centralized smart healthcare platform that connects hospitals, blood donors, ambulances, blood banks, patients, and emergency responders in real time. It reduces emergency response times and improves patient survival rates.

---

## 🚀 Key Features

1. **Smart Blood Donor Network**:
   - Register voluntary blood donors with name, phone, email, and region.
   - GPS-based donor mapping: Automatically geolocates region inputs and places donor droplets on Leaflet maps.

2. **Live Blood Transportation Tracker**:
   - Simulated real-time routing of blood packages from source blood banks to destination hospitals.
   - Temperature sensor monitoring (visualizing active cold-chain IoT simulation).

3. **Live Bed Availability**:
   - Real-time updates of ICU, emergency, and general beds availability.
   - Visual bed occupancy analysis charts.

4. **Ambulance Tracking System**:
   - Simulated live ambulance movement towards emergency destinations.

5. **Disaster Management Command Center**:
   - Activates a red-alert theme to coordinate mass casualty routing and resource allocation.

6. **Speech Recognition System**:
   - Native Web Speech API integration to process voice commands (e.g., "Need O- blood" or "Activate Disaster Mode").

7. **AI Emergency Assistant**:
   - Simulates predictive analytics for resources demand and suggests re-allocation plans.

---

## 🛠️ Technology Stack

- **Frontend**: HTML5, CSS3, JavaScript (Vanilla ES6), Leaflet.js (Mapping), Chart.js (Data Analytics), FontAwesome.
- **Backend**: Python, Flask, Gunicorn.
- **Database**: SQL (SQLAlchemy supporting SQLite/MySQL).
- **Containerization**: Docker.

---

## ⚙️ Installation & Running Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/YOUR_USERNAME/lifelink-plus.git
   cd lifelink-plus
   ```

2. **Install Python dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Run the Flask application**:
   ```bash
   python app.py
   ```
   Open your browser and navigate to `http://localhost:80` (or the port shown in the console logs).

---

## 🐳 Running with Docker

1. **Build the container image**:
   ```bash
   docker build -t lifelink-plus .
   ```

2. **Run the container**:
   ```bash
   docker run -p 80:80 lifelink-plus
   ```
