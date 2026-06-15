import os
from flask import Flask, render_template, jsonify, request
from flask_sqlalchemy import SQLAlchemy
import json

app = Flask(__name__)

# Use SQLite for default local setup, but support environment variables (e.g. MySQL on GCP)
database_url = os.environ.get('DATABASE_URL', 'sqlite:///lifelink.db')
if database_url.startswith("postgres://"):
    database_url = database_url.replace("postgres://", "postgresql://", 1)
app.config['SQLALCHEMY_DATABASE_URI'] = database_url
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db = SQLAlchemy(app)

# Database Models
class Donor(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    phone = db.Column(db.String(20), nullable=False)
    email = db.Column(db.String(100), nullable=False)
    region = db.Column(db.String(100), nullable=False)
    blood_group = db.Column(db.String(10), nullable=False)
    age = db.Column(db.Integer, nullable=False)
    gender = db.Column(db.String(20), nullable=False)
    last_donation = db.Column(db.String(50), nullable=True)
    latitude = db.Column(db.Float, nullable=False)
    longitude = db.Column(db.Float, nullable=False)
    available = db.Column(db.Boolean, default=True)

    def to_dict(self):
        return {
            "id": self.id, "name": self.name, "phone": self.phone, "email": self.email,
            "region": self.region, "bloodGroup": self.blood_group, "age": self.age,
            "gender": self.gender, "lastDonation": self.last_donation,
            "location": [self.latitude, self.longitude], "city": self.region, "available": self.available
        }

class Ambulance(db.Model):
    id = db.Column(db.String(50), primary_key=True)
    driver = db.Column(db.String(100), nullable=False)
    contact = db.Column(db.String(20), nullable=False)
    status = db.Column(db.String(50), nullable=False) # available, transit, delayed
    latitude = db.Column(db.Float, nullable=False)
    longitude = db.Column(db.Float, nullable=False)
    type = db.Column(db.String(50), nullable=False)
    eta = db.Column(db.String(50), nullable=True)
    path_data = db.Column(db.Text, default="[]") # JSON list of coords
    progress = db.Column(db.Float, default=0.0)

    def to_dict(self):
        return {
            "id": self.id, "driver": self.driver, "contact": self.contact, "status": self.status,
            "location": [self.latitude, self.longitude], "type": self.type, "eta": self.eta,
            "path": json.loads(self.path_data), "progress": self.progress
        }

class Hospital(db.Model):
    id = db.Column(db.String(50), primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    latitude = db.Column(db.Float, nullable=False)
    longitude = db.Column(db.Float, nullable=False)
    icu = db.Column(db.Integer, nullable=False)
    icu_max = db.Column(db.Integer, nullable=False)
    emergency = db.Column(db.Integer, nullable=False)
    emergency_max = db.Column(db.Integer, nullable=False)
    general = db.Column(db.Integer, nullable=False)
    general_max = db.Column(db.Integer, nullable=False)
    district = db.Column(db.String(100), nullable=True)
    state = db.Column(db.String(100), nullable=True)

    def to_dict(self):
        return {
            "id": self.id, "name": self.name, "location": [self.latitude, self.longitude],
            "icu": self.icu, "icuMax": self.icu_max, "emergency": self.emergency,
            "emergencyMax": self.emergency_max, "general": self.general, "generalMax": self.general_max,
            "district": self.district or "NTR", "state": self.state or "Andhra Pradesh"
        }


class Broadcast(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    hospital = db.Column(db.String(100), nullable=False)
    details = db.Column(db.Text, nullable=False)
    level = db.Column(db.String(50), nullable=False) # Critical, High, Medium
    time = db.Column(db.String(50), nullable=False)

    def to_dict(self):
        return {
            "id": self.id, "hospital": self.hospital, "details": self.details,
            "level": self.level, "time": self.time
        }

class Shipment(db.Model):
    id = db.Column(db.String(50), primary_key=True)
    blood_type = db.Column(db.String(10), nullable=False)
    source = db.Column(db.String(100), nullable=False)
    destination = db.Column(db.String(100), nullable=False)
    temp = db.Column(db.Float, nullable=False)
    status = db.Column(db.String(50), nullable=False)
    eta = db.Column(db.String(50), nullable=False)
    route_data = db.Column(db.Text, default="[]") # JSON list of coords
    progress = db.Column(db.Float, default=0.0)
    latitude = db.Column(db.Float, nullable=False)
    longitude = db.Column(db.Float, nullable=False)

    def to_dict(self):
        return {
            "id": self.id, "bloodType": self.blood_type, "source": self.source,
            "destination": self.destination, "temp": self.temp, "status": self.status,
            "eta": self.eta, "route": json.loads(self.route_data), "progress": self.progress,
            "location": [self.latitude, self.longitude]
        }

class Camp(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(150), nullable=False)
    venue = db.Column(db.String(150), nullable=False)
    date = db.Column(db.String(50), nullable=False)
    time = db.Column(db.String(50), nullable=False)
    registered = db.Column(db.Integer, default=0)

    def to_dict(self):
        return {
            "id": self.id, "name": self.name, "venue": self.venue,
            "date": self.date, "time": self.time, "registered": self.registered
        }


# Seed Database Helper
def seed_database():
    db.create_all()
    
    # Donors Seed
    if Donor.query.count() == 0:
        db.session.add_all([
            Donor(name="Sai Krishna V.", blood_group="O-", phone="9848012345", email="saikrishna@gmail.com", region="Benz Circle", age=28, gender="Male", latitude=16.5122, longitude=80.6380, available=True),
            Donor(name="Anusha Reddy", blood_group="AB-", phone="9123456789", email="anusha@gmail.com", region="Governorpet", age=31, gender="Female", latitude=16.5020, longitude=80.6550, available=True),
            Donor(name="Rahul Sharma", blood_group="O+", phone="9876543210", email="rahul@gmail.com", region="One Town", age=25, gender="Male", latitude=16.4950, longitude=80.6220, available=True),
            Donor(name="Priya Das", blood_group="A-", phone="8886665554", email="priya@gmail.com", region="Gunadala", age=29, gender="Female", latitude=16.5200, longitude=80.6620, available=False),
            Donor(name="Suresh Babu", blood_group="B+", phone="7775553331", email="suresh@gmail.com", region="Kanuru", age=45, gender="Male", latitude=16.4820, longitude=80.6410, available=True)
        ])

    # Ambulances Seed
    if Ambulance.query.count() == 0:
        db.session.add_all([
            Ambulance(id="AMB-101", driver="Narayana Rao", contact="9900887766", status="available", latitude=16.5090, longitude=80.6320, type="ALS (Advanced)", eta="", path_data="[]", progress=0.0),
            Ambulance(id="AMB-204", driver="K. Prasad", contact="9887766554", status="transit", latitude=16.4910, longitude=80.6590, type="BLS (Basic)", eta="6 mins", path_data=json.dumps([[16.4910, 80.6590], [16.4980, 80.6520], [16.5062, 80.6480]]), progress=0.2),
            Ambulance(id="AMB-309", driver="Md. Ali", contact="9112233445", status="delayed", latitude=16.5310, longitude=80.6180, type="ALS (Advanced)", eta="14 mins", path_data=json.dumps([[16.5310, 80.6180], [16.5150, 80.6380]]), progress=0.1)
        ])

    # Hospitals Seed
    if Hospital.query.count() == 0:
        db.session.add_all([
            Hospital(id="H-01", name="City General Hospital (You)", latitude=16.5062, longitude=80.6480, icu=12, icu_max=50, emergency=4, emergency_max=30, general=18, general_max=100, district="NTR", state="Andhra Pradesh"),
            Hospital(id="H-02", name="Metro Care & Trauma Center", latitude=16.5180, longitude=80.6320, icu=2, icu_max=20, emergency=1, emergency_max=15, general=24, general_max=80, district="NTR", state="Andhra Pradesh"),
            Hospital(id="H-03", name="Apex Heart & Lung Institute", latitude=16.4920, longitude=80.6580, icu=0, icu_max=15, emergency=0, emergency_max=10, general=5, general_max=40, district="NTR", state="Andhra Pradesh"),
            Hospital(id="H-04", name="Hyderabad Care Hospital", latitude=17.3850, longitude=78.4867, icu=25, icu_max=60, emergency=10, emergency_max=40, general=50, general_max=150, district="Hyderabad", state="Telangana"),
            Hospital(id="H-05", name="Vizag Super Specialty Hospital", latitude=17.6868, longitude=83.2185, icu=18, icu_max=45, emergency=8, emergency_max=25, general=40, general_max=120, district="Visakhapatnam", state="Andhra Pradesh"),
            Hospital(id="H-06", name="Guntur Omni Hospital", latitude=16.3067, longitude=80.4365, icu=10, icu_max=30, emergency=5, emergency_max=20, general=30, general_max=80, district="Guntur", state="Andhra Pradesh"),
            Hospital(id="H-07", name="Warangal MGM Trauma Center", latitude=17.9689, longitude=79.5941, icu=15, icu_max=35, emergency=6, emergency_max=22, general=35, general_max=90, district="Warangal", state="Telangana")
        ])


    # Broadcasts Seed
    if Broadcast.query.count() == 0:
        db.session.add_all([
            Broadcast(hospital="Metro Care Center", details="Critical need for 3 Units of A- Blood for emergency cardiac bypass surgery.", level="High", time="12 mins ago"),
            Broadcast(hospital="Apex Trauma Hospital", details="URGENT: Defibrillator unit malfunctioning. Need temporary resource loan.", level="Critical", time="28 mins ago")
        ])

    # Camps Seed
    if Camp.query.count() == 0:
        db.session.add_all([
            Camp(name="Siddhartha Academy Mega Blood Camp", venue="Siddhartha College Ground", date="2026-06-20", time="09:00 AM", registered=48),
            Camp(name="Red Cross Corporate Blood Drive", venue="IT Park Block A Reception", date="2026-06-24", time="10:30 AM", registered=14)
        ])

    # Shipments Seed
    if Shipment.query.count() == 0:
        db.session.add_all([
            Shipment(id="BLD-PACK-402", blood_type="O-", source="City Central Blood Bank", destination="City General Hospital (You)", temp=3.8, status="transit", eta="4 mins", route_data=json.dumps([[16.5150, 80.6150], [16.5062, 80.6480]]), progress=0.1, latitude=16.5150, longitude=80.6150),
            Shipment(id="BLD-PACK-105", blood_type="AB-", source="Vijayawada Red Cross Bank", destination="Metro Care & Trauma Center", temp=4.1, status="delivered", eta="Delivered", route_data="[]", progress=1.0, latitude=16.5180, longitude=80.6320)
        ])

    db.session.commit()

# Main Pages
@app.route('/')
def index():
    return render_template('index.html')

# REST API ENDPOINTS
# 1. Donors
@app.route('/api/donors', methods=['GET', 'POST'])
def api_donors():
    if request.method == 'POST':
        data = request.json
        donor = Donor(
            name=data.get('name'),
            phone=data.get('phone'),
            email=data.get('email'),
            region=data.get('region'),
            blood_group=data.get('bloodGroup'),
            age=data.get('age'),
            gender=data.get('gender'),
            last_donation=data.get('lastDonation', ''),
            latitude=data.get('location')[0],
            longitude=data.get('location')[1],
            available=True
        )
        db.session.add(donor)
        db.session.commit()
        return jsonify(donor.to_dict()), 201
    
    donors = Donor.query.all()
    return jsonify([d.to_dict() for d in donors])

# 2. Ambulances
@app.route('/api/ambulances', methods=['GET', 'POST', 'PUT'])
def api_ambulances():
    if request.method == 'POST':
        data = request.json
        amb = Ambulance(
            id=data.get('id'),
            driver=data.get('driver'),
            contact=data.get('contact'),
            status=data.get('status', 'available'),
            latitude=data.get('location')[0],
            longitude=data.get('location')[1],
            type=data.get('type'),
            eta=data.get('eta'),
            path_data=json.dumps(data.get('path', [])),
            progress=data.get('progress', 0.0)
        )
        db.session.add(amb)
        db.session.commit()
        return jsonify(amb.to_dict()), 201
    
    elif request.method == 'PUT':
        # Used to update position / progress during simulation
        data = request.json
        amb = Ambulance.query.get(data.get('id'))
        if amb:
            amb.status = data.get('status', amb.status)
            amb.progress = data.get('progress', amb.progress)
            amb.latitude = data.get('location')[0]
            amb.longitude = data.get('location')[1]
            amb.eta = data.get('eta')
            db.session.commit()
            return jsonify(amb.to_dict())
        return jsonify({"error": "Ambulance not found"}), 404
        
    ambulances = Ambulance.query.all()
    return jsonify([a.to_dict() for a in ambulances])

# 3. Bed Management
@app.route('/api/beds', methods=['GET', 'PUT', 'POST'])
def api_beds():
    if request.method == 'POST':
        data = request.json
        hosp_count = Hospital.query.count()
        new_id = f"H-{hosp_count + 1:02d}"
        while Hospital.query.get(new_id):
            hosp_count += 1
            new_id = f"H-{hosp_count + 1:02d}"
            
        new_hosp = Hospital(
            id=new_id,
            name=data.get('name'),
            latitude=data.get('location')[0],
            longitude=data.get('location')[1],
            icu=data.get('icu'),
            icu_max=data.get('icuMax'),
            emergency=data.get('emergency'),
            emergency_max=data.get('emergencyMax'),
            general=data.get('general'),
            general_max=data.get('generalMax'),
            district=data.get('district'),
            state=data.get('state')
        )
        db.session.add(new_hosp)
        db.session.commit()
        return jsonify(new_hosp.to_dict()), 201

    hosp = Hospital.query.get("H-01")
    if request.method == 'PUT':
        data = request.json
        if hosp:
            hosp.icu = data.get('icu', hosp.icu)
            hosp.emergency = data.get('emergency', hosp.emergency)
            hosp.general = data.get('general', hosp.general)
            db.session.commit()
            return jsonify(hosp.to_dict())
        return jsonify({"error": "Hospital not found"}), 404
        
    hospitals = Hospital.query.all()
    return jsonify([h.to_dict() for h in hospitals])


# 4. Emergency Alerts / Broadcasts
@app.route('/api/broadcasts', methods=['GET', 'POST'])
def api_broadcasts():
    if request.method == 'POST':
        data = request.json
        bcast = Broadcast(
            hospital=data.get('hospital'),
            details=data.get('details'),
            level=data.get('level'),
            time=data.get('time', 'Just now')
        )
        db.session.add(bcast)
        db.session.commit()
        return jsonify(bcast.to_dict()), 201
        
    broadcasts = Broadcast.query.order_by(Broadcast.id.desc()).all()
    return jsonify([b.to_dict() for b in broadcasts])

# 5. Shipments / Blood Transportation
@app.route('/api/shipments', methods=['GET', 'POST', 'PUT'])
def api_shipments():
    if request.method == 'POST':
        data = request.json
        ship = Shipment(
            id=data.get('id'),
            blood_type=data.get('bloodType'),
            source=data.get('source'),
            destination=data.get('destination'),
            temp=data.get('temp'),
            status=data.get('status', 'transit'),
            eta=data.get('eta'),
            route_data=json.dumps(data.get('route', [])),
            progress=data.get('progress', 0.0),
            latitude=data.get('location')[0],
            longitude=data.get('location')[1]
        )
        db.session.add(ship)
        db.session.commit()
        return jsonify(ship.to_dict()), 201
        
    elif request.method == 'PUT':
        data = request.json
        ship = Shipment.query.get(data.get('id'))
        if ship:
            ship.status = data.get('status', ship.status)
            ship.progress = data.get('progress', ship.progress)
            ship.temp = data.get('temp', ship.temp)
            ship.latitude = data.get('location')[0]
            ship.longitude = data.get('location')[1]
            ship.eta = data.get('eta')
            db.session.commit()
            return jsonify(ship.to_dict())
        return jsonify({"error": "Shipment not found"}), 404
        
    shipments = Shipment.query.all()
    return jsonify([s.to_dict() for s in shipments])

# 6. Camps
@app.route('/api/camps', methods=['GET', 'POST'])
def api_camps():
    if request.method == 'POST':
        data = request.json
        camp = Camp(
            name=data.get('name'),
            venue=data.get('venue'),
            date=data.get('date'),
            time=data.get('time'),
            registered=data.get('registered', 0)
        )
        db.session.add(camp)
        db.session.commit()
        return jsonify(camp.to_dict()), 201
        
    camps = Camp.query.all()
    return jsonify([c.to_dict() for c in camps])


# Setup DB tables and seed them on launch
with app.app_context():
    seed_database()

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 80))
    app.run(host='0.0.0.0', port=port)
