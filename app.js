/**
 * LifeLink+ - Smart Emergency Healthcare Resource Management Platform
 * Core JS Logic Engine
 */

// Translation Dictionary
const TRANSLATIONS = {
    en: {
        menu_dashboard: "Dashboard",
        menu_blood: "Blood Network",
        menu_transport: "Blood Transport",
        menu_beds: "Bed Availability",
        menu_ambulances: "Ambulance Tracking",
        menu_equipment: "Medical Equipment",
        menu_community: "Community & Camps",
        menu_healthcard: "Digital Health Card",
        menu_disaster: "Disaster Mode",
        dashboard_title: "Emergency Control Room",
        notifications: "Notifications",
        clear_all: "Clear All",
        stat_donors_label: "Registered Donors",
        stat_beds_label: "ICU Beds Free",
        stat_ambulances_label: "Active Ambulances",
        stat_time_label: "Avg Response Time",
        emergency_feed_title: "Live Emergency Broadcasts",
        create_request_btn: "New Broadcast",
        ai_predictions: "AI Demand Prediction (24h)",
        blood_stock_title: "Blood Bank Stock levels",
        hospital_bed_summary: "Resource Share Hub",
        search_donors: "Search Blood Donors",
        blood_group: "Blood Group",
        radius: "Search Radius",
        find_donors_btn: "Find Nearest Donors",
        register_donor: "Register Voluntary Donor",
        name: "Full Name",
        phone: "Mobile Number",
        age: "Age",
        gender: "Gender",
        last_donation: "Last Donation Date",
        submit_registration: "Register Donor",
        matching_donors: "Matching Available Donors",
        manage_beds: "Hospital Bed Management",
        occupancy_trends: "Live Occupancy Analysis",
        regional_bed_map: "Regional Bed Availability Locator",
        dispatch_control: "Ambulance Dispatch Controller",
        update_equipment_stock: "Update Equipment Inventory",
        resource_sharing_center: "Multi-Hospital Resource Request Center",
        leaderboard: "Donor Hall of Fame",
        camp_management: "Organize / Locate Donation Camps",
        healthcard_editor: "Health Card & QR Profile Creator",
        card_preview: "Preview Emergency Health Card"
    },
    te: {
        menu_dashboard: "డ్యాష్‌బోర్డ్",
        menu_blood: "రక్త దాతల నెట్‌వర్క్",
        menu_transport: "రక్త రవాణా",
        menu_beds: "బెడ్స్ లభ్యత",
        menu_ambulances: "అంబులెన్స్ ట్రాకింగ్",
        menu_equipment: "వైద్య పరికరాలు",
        menu_community: "కమ్యూనిటీ & క్యాంప్‌లు",
        menu_healthcard: "డిజిటల్ హెల్త్ కార్డ్",
        menu_disaster: "విపత్తు మోడ్",
        dashboard_title: "అत्यవసర నియంత్రణ గది",
        notifications: "నోటిఫికேషన్లు",
        clear_all: "అన్నీ క్లియర్ చేయి",
        stat_donors_label: "నమోదిత దాతలు",
        stat_beds_label: "ఐసీయూ బెడ్స్ ఖాళీ",
        stat_ambulances_label: "క్రియాశీల అంబులెన్సులు",
        stat_time_label: "సగటు ప్రతిస్పందన సమయం",
        emergency_feed_title: "లైవ్ అత్యవసర ప్రసారాలు",
        create_request_btn: "కొత్త ప్రసారం",
        ai_predictions: "AI డిమాండ్ అంచనా (24గం)",
        blood_stock_title: "బ్లడ్ బ్యాంక్ స్టాక్ స్థాయిలు",
        hospital_bed_summary: "వనరుల భాగస్వామ్య కేంద్రం",
        search_donors: "రక్త దాతల కోసం వెతుకులాట",
        blood_group: "రక్త గ్రూపు",
        radius: "శోధన పరిధి",
        find_donors_btn: "దగ్గరి దాతలను కనుగొనండి",
        register_donor: "స్వచ్ఛంద దాతగా నమోదు చేయండి",
        name: "పూర్తి పేరు",
        phone: "మొబైల్ సంఖ్య",
        age: "వయస్సు",
        gender: "లింగము",
        last_donation: "చివరి విరాళం తేదీ",
        submit_registration: "దాతను నమోదు చేయి",
        matching_donors: "అందుబాటులో ఉన్న దాతలు",
        manage_beds: "హాస్పిటల్ బెడ్ మేనేజ్‌మెంట్",
        occupancy_trends: "లైవ్ ఆక్యుపెన్సీ విశ్లేషణ",
        regional_bed_map: "ప్రాంతీయ బెడ్స్ లభ్యత గుర్తింపు",
        dispatch_control: "అంబులెన్స్ డిస్పాచ్ కంట్రోలర్",
        update_equipment_stock: "వైద్య పరికరాల నిల్వ అప్‌డేట్",
        resource_sharing_center: "మల్టీ-హాస్పిటల్ వనరుల అభ్యర్థన కేంద్రం",
        leaderboard: "దాతల కీర్తి శ్రేణి",
        camp_management: "రక్తదాన శిబిరాల నిర్వహణ",
        healthcard_editor: "హెల్త్ కార్డ్ & క్యూఆర్ ప్రొఫైల్ సృష్టికర్త",
        card_preview: "డిజిటల్ అత్యవసర హెల్త్ కార్డ్ ప్రివ్యూ"
    },
    hi: {
        menu_dashboard: "डैशबोर्ड",
        menu_blood: "रक्त दाता नेटवर्क",
        menu_transport: "रक्त परिवहन",
        menu_beds: "बेड उपलब्धता",
        menu_ambulances: "एम्बुलेंस ट्रैकिंग",
        menu_equipment: "चिकित्सा उपकरण",
        menu_community: "समुदाय और शिविर",
        menu_healthcard: "डिजिटल स्वास्थ्य कार्ड",
        menu_disaster: "आपदा मोड",
        dashboard_title: "आपातकालीन नियंत्रण कक्ष",
        notifications: "सूचनाएं",
        clear_all: "सभी साफ करें",
        stat_donors_label: "पंजीकृत रक्तदाता",
        stat_beds_label: "आईसीयू बेड उपलब्ध",
        stat_ambulances_label: "सक्रिय एम्बुलेंस",
        stat_time_label: "औसत प्रतिक्रिया समय",
        emergency_feed_title: "लाइव आपातकालीन प्रसारण",
        create_request_btn: "नया प्रसारण",
        ai_predictions: "एआई मांग पूर्वानुमान (24h)",
        blood_stock_title: "रक्त बैंक स्टॉक स्तर",
        hospital_bed_summary: "संसाधन साझाकरण केंद्र",
        search_donors: "रक्तदाता खोजें",
        blood_group: "रक्त समूह",
        radius: "खोज त्रिज्या",
        find_donors_btn: "निकटतम दाता खोजें",
        register_donor: "स्वैच्छिक दाता पंजीकरण",
        name: "पूरा नाम",
        phone: "मोबाइल नंबर",
        age: "आयु",
        gender: "लिंग",
        last_donation: "अंतिम दान की तिथि",
        submit_registration: "दाता पंजीकृत करें",
        matching_donors: "उपलब्ध रक्तदाता",
        manage_beds: "अस्पताल बेड प्रबंधन",
        occupancy_trends: "लाइव अधिभोग विश्लेषण",
        regional_bed_map: "क्षेत्रीय बेड उपलब्धता लोकेटर",
        dispatch_control: "एम्बुलेंस प्रेषण नियंत्रक",
        update_equipment_stock: "उपकरण सूची अपडेट करें",
        resource_sharing_center: "मल्टी-अस्पताल संसाधन अनुरोध केंद्र",
        leaderboard: "रक्तदाता हॉल ऑफ फेम",
        camp_management: "रक्तदान शिविर आयोजित करें",
        healthcard_editor: "हेल्थ कार्ड और क्यूआर प्रोफाइल निर्माता",
        card_preview: "आपातकालीन स्वास्थ्य कार्ड पूर्वावलोकन"
    },
    ta: {
        menu_dashboard: "டாஷ்போர்டு",
        menu_blood: "இரத்த தான நெட்வொர்க்",
        menu_transport: "இரத்தப் போக்குவரத்து",
        menu_beds: "படுக்கை வசதி",
        menu_ambulances: "ஆம்புலன்ஸ் கண்காணிப்பு",
        menu_equipment: "மருத்துவ உபகரணங்கள்",
        menu_community: "சமூகம் & முகாம்கள்",
        menu_healthcard: "டிஜிட்டல் ஹெல்த் கார்டு",
        menu_disaster: "பேரிடர் பயன்முறை",
        dashboard_title: "அவசரக்கால கட்டுப்பாட்டு அறை",
        notifications: "அறிவிப்புகள்",
        clear_all: "அனைத்தையும் அழி",
        stat_donors_label: "பதிவுசெய்த கொடையாளர்கள்",
        stat_beds_label: "தீவிர சிகிச்சை படுக்கைகள்",
        stat_ambulances_label: "செயலில் உள்ள ஆம்புலன்ஸ்கள்",
        stat_time_label: "சராசரி மறுமொழி நேரம்",
        emergency_feed_title: "நேரடி அவசர அறிவிப்புகள்",
        create_request_btn: "புதிய ஒளிபரப்பு",
        ai_predictions: "AI தேவை கணிப்பு (24 மணி)",
        blood_stock_title: "இரத்த வங்கி இருப்பு நிலைகள்",
        hospital_bed_summary: "வள பகிர்வு மையம்",
        search_donors: "இரத்த தான கொடையாளர் தேடல்",
        blood_group: "இரத்த பிரிவு",
        radius: "தேடல் ஆரம்",
        find_donors_btn: "அருகிலுள்ள கொடையாளர்களைக் கண்டறி",
        register_donor: "தானார்வ கொடையாளர் பதிவு",
        name: "முழு பெயர்",
        phone: "கைபேசி எண்",
        age: "வயது",
        gender: "பாலினம்",
        last_donation: "கடைசி தானம் செய்த தேதி",
        submit_registration: "கொடையாளரை பதிவு செய்",
        matching_donors: "அருகிலுள்ள இரத்தக் கொடையாளர்கள்",
        manage_beds: "படுக்கைகள் மேலாண்மை",
        occupancy_trends: "நேரடி படுக்கை ஆக்கிரமிப்பு பகுப்பாய்வு",
        regional_bed_map: "பகுதி படுக்கைகள் இருப்பிடம்",
        dispatch_control: "ஆம்புலன்ஸ் கட்டுப்பாட்டு அறை",
        update_equipment_stock: "உபகரணங்கள் இருப்பை புதுப்பித்தல்",
        resource_sharing_center: "மருத்துவமனை வள பகிர்வு மையம்",
        leaderboard: "கொடையாளர்கள் சாதனையாளர் பட்டியல்",
        camp_management: "இரத்த தான முகாம்கள் ஏற்பாடு",
        healthcard_editor: "அவசரகால மருத்துவ அட்டை உருவாக்கம்",
        card_preview: "டிஜிட்டல் மருத்துவ அட்டை முன்னோட்டம்"
    }
};

// Simulation State Database
const STATE = {
    currentLang: 'en',
    userLocation: [16.5062, 80.6480], // Vijayawada Centre
    donors: [
        { id: 1, name: "Sai Krishna V.", bloodGroup: "O-", phone: "9848012345", email: "saikrishna@gmail.com", region: "Benz Circle", age: 28, gender: "Male", location: [16.5122, 80.6380], city: "Benz Circle", available: true },
        { id: 2, name: "Anusha Reddy", bloodGroup: "AB-", phone: "9123456789", email: "anusha@gmail.com", region: "Governorpet", age: 31, gender: "Female", location: [16.5020, 80.6550], city: "Governorpet", available: true },
        { id: 3, name: "Rahul Sharma", bloodGroup: "O+", phone: "9876543210", email: "rahul@gmail.com", region: "One Town", age: 25, gender: "Male", location: [16.4950, 80.6220], city: "One Town", available: true },
        { id: 4, name: "Priya Das", bloodGroup: "A-", phone: "8886665554", email: "priya@gmail.com", region: "Gunadala", age: 29, gender: "Female", location: [16.5200, 80.6620], city: "Gunadala", available: false },
        { id: 5, name: "Suresh Babu", bloodGroup: "B+", phone: "7775553331", email: "suresh@gmail.com", region: "Kanuru", age: 45, gender: "Male", location: [16.4820, 80.6410], city: "Kanuru", available: true }
    ],
    ambulances: [
        { id: "AMB-101", driver: "Narayana Rao", contact: "9900887766", status: "available", location: [16.5090, 80.6320], type: "ALS (Advanced)", eta: null, path: [], progress: 0 },
        { id: "AMB-204", driver: "K. Prasad", contact: "9887766554", status: "transit", location: [16.4910, 80.6590], type: "BLS (Basic)", eta: "6 mins", path: [[16.4910, 80.6590], [16.4980, 80.6520], [16.5062, 80.6480]], progress: 0.2 },
        { id: "AMB-309", driver: "Md. Ali", contact: "9112233445", status: "delayed", location: [16.5310, 80.6180], type: "ALS (Advanced)", eta: "14 mins", path: [[16.5310, 80.6180], [16.5150, 80.6380]], progress: 0.1 }
    ],
    hospitals: [
        { id: "H-01", name: "City General Hospital (You)", location: [16.5062, 80.6480], icu: 12, icuMax: 50, emergency: 4, emergencyMax: 30, general: 18, generalMax: 100 },
        { id: "H-02", name: "Metro Care & Trauma Center", location: [16.5180, 80.6320], icu: 2, icuMax: 20, emergency: 1, emergencyMax: 15, general: 24, generalMax: 80 },
        { id: "H-03", name: "Apex Heart & Lung Institute", location: [16.4920, 80.6580], icu: 0, icuMax: 15, emergency: 0, emergencyMax: 10, general: 5, generalMax: 40 }
    ],
    broadcasts: [
        { id: 1, hospital: "Metro Care Center", details: "Critical need for 3 Units of A- Blood for emergency cardiac bypass surgery.", level: "High", time: "12 mins ago" },
        { id: 2, hospital: "Apex Trauma Hospital", details: "URGENT: Defibrillator unit malfunctioning. Need temporary resource loan.", level: "Critical", time: "28 mins ago" }
    ],
    notifications: [
        { id: 1, text: "Emergency broadcast from Metro Care Center for A- Blood.", type: "alert", read: false },
        { id: 2, text: "Ambulance AMB-204 dispatched for accident case near Governorpet.", type: "transit", read: false },
        { id: 3, text: "O- Blood Stock critical at Main Blood Bank (12% remaining).", type: "critical", read: true }
    ],
    camps: [
        { id: 1, name: "Siddhartha Academy Mega Blood Camp", venue: "Siddhartha College Ground", date: "2026-06-20", time: "09:00 AM", registered: 48 },
        { id: 2, name: "Red Cross Corporate Blood Drive", venue: "IT Park Block A Reception", date: "2026-06-24", time: "10:30 AM", registered: 14 }
    ],
    shipments: [
        { id: "BLD-PACK-402", bloodType: "O-", source: "City Central Blood Bank", destination: "City General Hospital (You)", temp: 3.8, status: "transit", eta: "4 mins", route: [[16.5150, 80.6150], [16.5062, 80.6480]], progress: 0.1, location: [16.5150, 80.6150] },
        { id: "BLD-PACK-105", bloodType: "AB-", source: "Vijayawada Red Cross Bank", destination: "Metro Care & Trauma Center", temp: 4.1, status: "delivered", eta: "Delivered", route: [], progress: 1.0, location: [16.5180, 80.6320] }
    ],
    disasterActive: false,
    disasterType: "Mass Casualty Accident"
};

const AP_DISTRICTS = [
    "Anantapur", "Sri Sathya Sai", "YSR Kadapa", "Annamayya", "Chittoor", "Tirupati",
    "Nellore", "Prakasam", "Palnadu", "Bapatla", "Guntur", "NTR", "Krishna", "Eluru",
    "West Godavari", "East Godavari", "Konaseema", "Kakinada", "Anakapalli", "Visakhapatnam",
    "Vizianagaram", "Parvathipuram Manyam", "Srikakulam", "Alluri Sitharama Raju", "Nandyal", "Kurnool"
];

const TS_DISTRICTS = [
    "Adilabad", "Bhadradri Kothagudem", "Hanamkonda", "Hyderabad", "Jagtial", "Jangaon",
    "Jayashankar Bhupalpally", "Jogulamba Gadwal", "Kamareddy", "Karimnagar", "Khammam",
    "Kumuram Bheem Asifabad", "Mahabubabad", "Mahabubnagar", "Mancherial", "Medak",
    "Medchal-Malkajgiri", "Mulugu", "Nagarkurnool", "Nalgonda", "Narayanpet", "Nirmal",
    "Nizamabad", "Peddapalli", "Rajanna Sircilla", "Rangareddy", "Sangareddy", "Siddipet",
    "Suryapet", "Vikarabad", "Wanaparthy", "Warangal", "Yadadri Bhuvanagiri"
];

const REGION_COORDS = {
    // AP Districts
    "Anantapur": [14.6819, 77.6006],
    "Sri Sathya Sai": [14.1678, 77.8105],
    "YSR Kadapa": [14.4673, 78.8242],
    "Annamayya": [14.0500, 78.7500],
    "Chittoor": [13.2172, 79.1003],
    "Tirupati": [13.6284, 79.4192],
    "Nellore": [14.4426, 79.9865],
    "Prakasam": [15.5057, 80.0499],
    "Palnadu": [16.2361, 80.0504],
    "Bapatla": [15.9044, 80.4682],
    "Guntur": [16.3067, 80.4365],
    "NTR": [16.5062, 80.6480],
    "Krishna": [16.1824, 81.1378],
    "Eluru": [16.7104, 81.1035],
    "West Godavari": [16.5449, 81.5212],
    "East Godavari": [17.0005, 81.8015],
    "Konaseema": [16.5787, 82.0061],
    "Kakinada": [16.9891, 82.2475],
    "Anakapalli": [17.6896, 83.0024],
    "Visakhapatnam": [17.6868, 83.2185],
    "Vizianagaram": [18.1119, 83.3956],
    "Parvathipuram Manyam": [18.7797, 83.4244],
    "Srikakulam": [18.2949, 83.8938],
    "Alluri Sitharama Raju": [18.0833, 82.6667],
    "Nandyal": [15.4810, 78.4870],
    "Kurnool": [15.8281, 78.0373],
    // TS Districts
    "Adilabad": [19.6641, 78.5320],
    "Bhadradri Kothagudem": [17.5255, 80.6175],
    "Hanamkonda": [18.0146, 79.5670],
    "Hyderabad": [17.3850, 78.4867],
    "Jagtial": [18.7984, 78.9139],
    "Jangaon": [17.7212, 79.1625],
    "Jayashankar Bhupalpally": [18.4328, 79.8644],
    "Jogulamba Gadwal": [16.2754, 77.7946],
    "Kamareddy": [18.3218, 78.3370],
    "Karimnagar": [18.4386, 79.1288],
    "Khammam": [17.2473, 80.1514],
    "Kumuram Bheem Asifabad": [19.3627, 79.2882],
    "Mahabubabad": [17.5959, 80.0125],
    "Mahabubnagar": [16.7367, 77.9894],
    "Mancherial": [18.8754, 79.4300],
    "Medak": [18.0380, 78.2618],
    "Medchal-Malkajgiri": [17.5400, 78.5600],
    "Mulugu": [18.1904, 79.9431],
    "Nagarkurnool": [16.4862, 78.5702],
    "Nalgonda": [17.0575, 79.2684],
    "Narayanpet": [16.7441, 77.4975],
    "Nirmal": [19.0964, 78.3429],
    "Nizamabad": [18.6725, 78.0941],
    "Peddapalli": [18.6186, 79.3824],
    "Rajanna Sircilla": [18.3949, 78.8356],
    "Rangareddy": [17.2000, 78.4300],
    "Sangareddy": [17.6083, 78.0833],
    "Siddipet": [18.1018, 78.8520],
    "Suryapet": [17.1350, 79.6236],
    "Vikarabad": [17.3364, 77.9048],
    "Wanaparthy": [16.3620, 78.0620],
    "Warangal": [17.9689, 79.5941],
    "Yadadri Bhuvanagiri": [17.5106, 78.8876]
};

const SOURCE_HUBS = {
    "City Central Blood Bank": { location: [16.5150, 80.6150], district: "NTR", state: "Andhra Pradesh" },
    "Vijayawada Red Cross Bank": { location: [16.5250, 80.6550], district: "NTR", state: "Andhra Pradesh" },
    "One Town Blood Hub": { location: [16.4950, 80.6220], district: "NTR", state: "Andhra Pradesh" },
    "Hyderabad Red Cross Hub": { location: [17.3850, 78.4867], district: "Hyderabad", state: "Telangana" },
    "Secunderabad Central Blood Bank": { location: [17.4399, 78.4983], district: "Hyderabad", state: "Telangana" },
    "Vizag Central Blood Bank": { location: [17.6868, 83.2185], district: "Visakhapatnam", state: "Andhra Pradesh" },
    "Guntur District Blood Bank": { location: [16.3067, 80.4365], district: "Guntur", state: "Andhra Pradesh" },
    "Warangal Regional Blood Center": { location: [17.9689, 79.5941], district: "Warangal", state: "Telangana" },
    "Nizamabad Red Cross Bank": { location: [18.6725, 78.0941], district: "Nizamabad", state: "Telangana" },
    "Kurnool General Blood Bank": { location: [15.8281, 78.0373], district: "Kurnool", state: "Andhra Pradesh" }
};


// Global MAP Instances
let donorMapInstance = null;
let ambulanceMapInstance = null;
let disasterMapInstance = null;
let transportMapInstance = null;

let donorTileLayer = null;
let ambulanceTileLayer = null;
let disasterTileLayer = null;
let transportTileLayer = null;
let isDarkTheme = true;

let donorMarkersGroup = null;
let ambulanceMarkersGroup = null;
let disasterMarkersGroup = null;
let transportMarkersGroup = null;

// Global Chart Instances
let predictionChartInstance = null;
let bedChartInstance = null;

// Audio context generator for emergency sirens
let audioSynth = null;
function playSirens(stop = false) {
    if (stop) {
        if (audioSynth) {
            audioSynth.close();
            audioSynth = null;
        }
        return;
    }
    
    try {
        window.AudioContext = window.AudioContext || window.webkitAudioContext;
        audioSynth = new AudioContext();
        
        let osc1 = audioSynth.createOscillator();
        let osc2 = audioSynth.createOscillator();
        let gain = audioSynth.createGain();
        
        osc1.type = 'sawtooth';
        osc2.type = 'sine';
        
        gain.gain.setValueAtTime(0.08, audioSynth.currentTime); // keep it soft so it doesn't blast user ears
        
        osc1.connect(gain);
        osc2.connect(gain);
        gain.connect(audioSynth.destination);
        
        osc1.frequency.setValueAtTime(600, audioSynth.currentTime);
        osc2.frequency.setValueAtTime(300, audioSynth.currentTime);
        
        osc1.start();
        osc2.start();
        
        // Simulating siren cycle
        let cycleInterval = setInterval(() => {
            if (!audioSynth) {
                clearInterval(cycleInterval);
                return;
            }
            let time = audioSynth.currentTime;
            osc1.frequency.setValueAtTime(600 + Math.sin(time * 5) * 200, time);
            osc2.frequency.setValueAtTime(300 + Math.cos(time * 5) * 100, time);
        }, 100);
        
    } catch(e) {
        console.warn("Audio Context not supported or blocked by security settings", e);
    }
}

// App Initialization
document.addEventListener("DOMContentLoaded", () => {
    initTheme();
    initViewToggler();
    initNotificationDropdown();
    initClock();
    initLanguageSelector();
    initVoiceRecognition();
    initCharts();
    initMaps();
    initForms();
    initSOS();
    initAIHelp();
    
    generateQR();
    
    // Load state from backend APIs
    loadStateFromServer();
    
    // Start Live simulation intervals
    setInterval(simulateAmbulanceMovement, 3000);
    setInterval(simulateBloodTransport, 3000);
    setInterval(simulateMetricsDrift, 8000);
});

// View Toggling logic
function initViewToggler() {
    const menuItems = document.querySelectorAll(".menu-item");
    const viewPanels = document.querySelectorAll(".view-panel");
    const viewTitle = document.getElementById("view-title");

    menuItems.forEach(item => {
        item.addEventListener("click", (e) => {
            e.preventDefault();
            const targetView = item.getAttribute("data-view");
            
            // Toggle active side bar link
            menuItems.forEach(m => m.classList.remove("active"));
            item.classList.add("active");
            
            // Toggle active view panel
            viewPanels.forEach(p => p.classList.remove("active"));
            const targetPanel = document.getElementById(`view-${targetView}`);
            if (targetPanel) {
                targetPanel.classList.add("active");
            }
            
            // Update Title
            const menuLabelKey = `menu_${targetView.replace('-', '')}`;
            viewTitle.setAttribute("data-translate", menuLabelKey);
            viewTitle.textContent = TRANSLATIONS[STATE.currentLang][menuLabelKey] || item.querySelector("span").textContent;

            // Invalidate Leaflet Maps layout after toggling views to prevent display glitches
            setTimeout(() => {
                if (targetView === 'blood-network' && donorMapInstance) {
                    donorMapInstance.invalidateSize();
                } else if (targetView === 'ambulance-tracker' && ambulanceMapInstance) {
                    ambulanceMapInstance.invalidateSize();
                } else if (targetView === 'disaster-mode' && disasterMapInstance) {
                    disasterMapInstance.invalidateSize();
                } else if (targetView === 'blood-transport' && transportMapInstance) {
                    transportMapInstance.invalidateSize();
                }
            }, 100);
        });
    });
}

// Notifications Panel
function initNotificationDropdown() {
    const bell = document.getElementById("noti-bell");
    const dropdown = document.querySelector(".notification-dropdown .dropdown-content");
    const clearBtn = document.getElementById("clear-noti");

    bell.addEventListener("click", (e) => {
        e.stopPropagation();
        dropdown.classList.toggle("show");
    });

    document.addEventListener("click", () => {
        dropdown.classList.remove("show");
    });

    dropdown.addEventListener("click", (e) => {
        e.stopPropagation();
    });

    clearBtn.addEventListener("click", (e) => {
        e.preventDefault();
        STATE.notifications = [];
        renderNotifications();
    });
}

function renderNotifications() {
    const container = document.getElementById("noti-list-container");
    const countBadge = document.getElementById("noti-count");
    
    const unread = STATE.notifications.filter(n => !n.read).length;
    countBadge.textContent = unread;
    countBadge.style.display = unread > 0 ? "flex" : "none";
    
    if (STATE.notifications.length === 0) {
        container.innerHTML = `<div class="noti-item" style="text-align: center; color: var(--text-muted);">No new notifications.</div>`;
        return;
    }
    
    container.innerHTML = STATE.notifications.map(n => `
        <div class="noti-item ${n.read ? '' : 'unread'}" onclick="markAsRead(${n.id})">
            <p>${escapeHtml(n.text)}</p>
        </div>
    `).join('');
}

function markAsRead(id) {
    const n = STATE.notifications.find(noti => noti.id === id);
    if (n) {
        n.read = true;
        renderNotifications();
    }
}

async function loadStateFromServer() {
    try {
        const [donors, ambulances, hospitals, broadcasts, camps, shipments] = await Promise.all([
            fetch('/api/donors').then(r => r.json()),
            fetch('/api/ambulances').then(r => r.json()),
            fetch('/api/beds').then(r => r.json()),
            fetch('/api/broadcasts').then(r => r.json()),
            fetch('/api/camps').then(r => r.json()),
            fetch('/api/shipments').then(r => r.json())
        ]);
        
        STATE.donors = donors;
        STATE.ambulances = ambulances;
        STATE.hospitals = hospitals;
        STATE.broadcasts = broadcasts;
        STATE.camps = camps;
        STATE.shipments = shipments;

        // Render initial values
        renderBroadcastFeed();
        renderHospitalBedsList();
        renderAmbulancesList();
        renderCampsList();
        renderTransportList();
        
        // Populate Blood Transport Destination Dropdown dynamically from registered hospitals
        const destSelect = document.getElementById("bt-destination");
        if (destSelect) {
            destSelect.innerHTML = STATE.hospitals.map(h => `
                <option value="${escapeHtml(h.name)}">${escapeHtml(h.name)} (${escapeHtml(h.district)})</option>
            `).join('');
        }

        // Populate Blood Transport Source Dropdown dynamically from SOURCE_HUBS registry
        const srcSelect = document.getElementById("bt-source");
        if (srcSelect) {
            srcSelect.innerHTML = Object.keys(SOURCE_HUBS).map(name => `
                <option value="${escapeHtml(name)}">${escapeHtml(name)} (${escapeHtml(SOURCE_HUBS[name].district)})</option>
            `).join('');
        }

        
        // Re-draw map markers
        renderDonorMarkers();
        renderAmbulanceMarkers();
        renderTransportMarkers();
        renderDisasterMarkers();
        
        // Update dashboard values
        document.getElementById("stat-donors").textContent = STATE.donors.length;
        const cgHosp = STATE.hospitals.find(h => h.id === "H-01");
        if (cgHosp) {
            document.getElementById("stat-beds").textContent = `${cgHosp.icu} / ${cgHosp.icuMax}`;
            // Set slider values
            document.getElementById("icu-slider").value = cgHosp.icu;
            document.getElementById("icu-val").textContent = cgHosp.icu;
            document.getElementById("emergency-slider").value = cgHosp.emergency;
            document.getElementById("emergency-val").textContent = cgHosp.emergency;
            document.getElementById("general-slider").value = cgHosp.general;
            document.getElementById("general-val").textContent = cgHosp.general;
            
            if (bedChartInstance) {
                bedChartInstance.data.datasets[0].data = [146, cgHosp.icu, cgHosp.emergency, cgHosp.general];
                bedChartInstance.update();
            }
        }
        
    } catch (e) {
        console.error("Error loading state from API server:", e);
    }
}

// Live timer clock
function initClock() {
    const timer = document.getElementById("live-timer");
    const updateTime = () => {
        const now = new Date();
        const options = { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit', second: '2-digit' };
        timer.textContent = now.toLocaleDateString(STATE.currentLang === 'te' ? 'te-IN' : 'en-US', options);
    };
    setInterval(updateTime, 1000);
    updateTime();
}

// Multilingual translator engine
function initLanguageSelector() {
    const select = document.getElementById("language-select");
    select.addEventListener("change", (e) => {
        STATE.currentLang = e.target.value;
        translatePage();
    });
}

function translatePage() {
    const elements = document.querySelectorAll("[data-translate]");
    const langDict = TRANSLATIONS[STATE.currentLang];
    
    elements.forEach(el => {
        const key = el.getAttribute("data-translate");
        if (langDict && langDict[key]) {
            if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
                el.placeholder = langDict[key];
            } else {
                el.textContent = langDict[key];
            }
        }
    });

    // Also update dynamic title if active
    const activeMenu = document.querySelector(".menu-item.active");
    if (activeMenu) {
        const targetView = activeMenu.getAttribute("data-view");
        const menuLabelKey = `menu_${targetView.replace('-', '')}`;
        document.getElementById("view-title").textContent = langDict[menuLabelKey] || activeMenu.querySelector("span").textContent;
    }
}

// Charts Initialization (Chart.js)
function initCharts() {
    // 1. Prediction Chart (24h trends)
    const ctxPrediction = document.getElementById('predictionChart').getContext('2d');
    predictionChartInstance = new Chart(ctxPrediction, {
        type: 'line',
        data: {
            labels: ['10 AM', '2 PM', '6 PM', '10 PM', '2 AM', '6 AM', '10 AM (Est)'],
            datasets: [
                {
                    label: 'Oxygen Cylinder Demand',
                    data: [14, 18, 22, 29, 35, 42, 48],
                    borderColor: '#f59e0b',
                    tension: 0.4,
                    fill: false
                },
                {
                    label: 'ICU Bed Occupancy',
                    data: [38, 39, 40, 42, 43, 44, 46],
                    borderColor: '#ef4444',
                    tension: 0.4,
                    fill: false
                },
                {
                    label: 'O- Blood Requests',
                    data: [2, 4, 3, 5, 8, 12, 14],
                    borderColor: '#3b82f6',
                    tension: 0.4,
                    fill: false
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#94a3b8', font: { family: 'Inter', size: 10 } }
                }
            },
            scales: {
                x: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b' } },
                y: { grid: { color: 'rgba(255,255,255,0.05)' }, ticks: { color: '#64748b' } }
            }
        }
    });

    // 2. Bed Tracker Occupancy Pie Chart
    const ctxBeds = document.getElementById('bedPieChart').getContext('2d');
    bedChartInstance = new Chart(ctxBeds, {
        type: 'doughnut',
        data: {
            labels: ['Occupied Beds', 'Available ICU', 'Available Emergency', 'Available General'],
            datasets: [{
                data: [146, 12, 4, 18],
                backgroundColor: ['#1e1b4b', '#ef4444', '#f59e0b', '#10b981'],
                borderWidth: 1,
                borderColor: 'rgba(255,255,255,0.1)'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#94a3b8', font: { family: 'Inter', size: 10 } }
                }
            }
        }
    });

    updateChartsTheme(isDarkTheme);
}

// Maps setup using Leaflet.js
function initMaps() {
    const darkTileUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    const lightTileUrl = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
    const tileUrl = isDarkTheme ? darkTileUrl : lightTileUrl;

    // 1. Donor Finder Map
    donorMapInstance = L.map('donor-map', {
        zoomControl: false
    }).setView(STATE.userLocation, 13);
    
    donorTileLayer = L.tileLayer(tileUrl, {
        attribution: '&copy; OpenStreetMap &copy; CARTO'
    }).addTo(donorMapInstance);
    
    donorMarkersGroup = L.layerGroup().addTo(donorMapInstance);
    renderDonorMarkers();

    // 2. Ambulance Tracker Map
    ambulanceMapInstance = L.map('ambulance-map', {
        zoomControl: false
    }).setView(STATE.userLocation, 13);
    
    ambulanceTileLayer = L.tileLayer(tileUrl, {
        attribution: '&copy; OpenStreetMap'
    }).addTo(ambulanceMapInstance);

    ambulanceMarkersGroup = L.layerGroup().addTo(ambulanceMapInstance);
    renderAmbulanceMarkers();

    // 3. Disaster map
    disasterMapInstance = L.map('disaster-map', {
        zoomControl: false
    }).setView(STATE.userLocation, 12);
    
    disasterTileLayer = L.tileLayer(tileUrl, {
        attribution: '&copy; OpenStreetMap'
    }).addTo(disasterMapInstance);

    disasterMarkersGroup = L.layerGroup().addTo(disasterMapInstance);
    renderDisasterMarkers();

    // 4. Blood Transport Map
    const transportMapEl = document.getElementById('transport-map');
    if (transportMapEl) {
        transportMapInstance = L.map('transport-map', {
            zoomControl: false
        }).setView(STATE.userLocation, 13);
        
        transportTileLayer = L.tileLayer(tileUrl, {
            attribution: '&copy; OpenStreetMap'
        }).addTo(transportMapInstance);
        
        transportMarkersGroup = L.layerGroup().addTo(transportMapInstance);
        renderTransportMarkers();
        renderTransportList();
    }
}

// Map markers rendering routines
function renderTransportMarkers() {
    if (!transportMarkersGroup) return;
    transportMarkersGroup.clearLayers();

    // Add partner hospitals dynamically from STATE.hospitals
    STATE.hospitals.forEach(h => {
        const isCurrent = h.id === 'H-01';
        const hColor = isCurrent ? '#ef4444' : '#6366f1';
        const hSize = isCurrent ? 30 : 24;
        
        const hIcon = L.divIcon({
            className: 'custom-div-icon',
            html: `<div style="background-color:${hColor}; width:${hSize}px; height:${hSize}px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid #fff; color:#fff; font-weight:800; font-size:${isCurrent ? 14 : 10}px;"><i class="fa-solid fa-hospital"></i></div>`,
            iconSize: [hSize, hSize],
            iconAnchor: [hSize/2, hSize/2]
        });
        
        const popupText = isCurrent 
            ? `<h4>${escapeHtml(h.name)}</h4><p>Emergency HQ Resource command</p>`
            : `<h4>${escapeHtml(h.name)}</h4><p>Partner Hospital - ICU Beds Free: ${h.icu}/${h.icuMax}</p><p>${escapeHtml(h.district)}, ${escapeHtml(h.state)}</p>`;
            
        L.marker(h.location, { icon: hIcon }).addTo(transportMarkersGroup).bindPopup(popupText);
    });

    // Add source markers dynamically from SOURCE_HUBS
    const sourceIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color:#3b82f6; width:26px; height:26px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:1px solid #fff; color:#fff; font-size:12px;"><i class="fa-solid fa-building-shield"></i></div>`,
        iconSize: [26, 26],
        iconAnchor: [13, 13]
    });
    
    Object.entries(SOURCE_HUBS).forEach(([name, hub]) => {
        L.marker(hub.location, { icon: sourceIcon })
         .addTo(transportMarkersGroup)
         .bindPopup(`<h4>${escapeHtml(name)}</h4><p>${escapeHtml(hub.district)}, ${escapeHtml(hub.state)}</p>`);
    });


    // Add shipment markers
    STATE.shipments.forEach(ship => {
        const isTransit = ship.status === 'transit';
        let color = isTransit ? '#ef4444' : '#10b981';
        
        const packetIcon = L.divIcon({
            className: 'custom-div-icon',
            html: `<div class="${isTransit ? 'warning-flash' : ''}" style="background-color:${color}; width:26px; height:26px; border-radius:6px; display:flex; align-items:center; justify-content:center; border:1px solid #fff; color:#fff; font-size:12px;"><i class="fa-solid fa-droplet"></i></div>`,
            iconSize: [26, 26],
            iconAnchor: [13, 13]
        });

        const popupText = `
            <h4>${ship.id} (${ship.bloodType})</h4>
            <p>From: ${ship.source}</p>
            <p>To: ${ship.destination}</p>
            <p>Temp: <strong>${ship.temp.toFixed(1)}°C</strong></p>
            <p>Status: <strong>${ship.status.toUpperCase()}</strong></p>
        `;
        L.marker(ship.location, { icon: packetIcon }).addTo(transportMarkersGroup).bindPopup(popupText);

        // Draw transit route line
        if (isTransit && ship.route.length > 0) {
            L.polyline(ship.route, { color: '#ef4444', weight: 4, opacity: 0.6, dashArray: '5, 10' }).addTo(transportMarkersGroup);
        }
    });
}

function renderTransportList() {
    const resultsBody = document.getElementById("transport-results-body");
    if (!resultsBody) return;
    
    resultsBody.innerHTML = STATE.shipments.map(s => {
        const isTransit = s.status === 'transit';
        return `
            <tr>
                <td><strong>${s.id}</strong></td>
                <td><span class="b-tag ${s.bloodType.includes('-') ? 'critical' : 'medium'}">${s.bloodType}</span></td>
                <td>${escapeHtml(s.source)} → ${escapeHtml(s.destination)}</td>
                <td><span style="font-weight:bold; color:${s.temp > 6.0 ? 'var(--primary)' : 'var(--success)'}">${s.temp.toFixed(1)}°C</span></td>
                <td><span class="status-badge ${isTransit ? 'cooldown' : 'active'}">${s.status.toUpperCase()}</span></td>
                <td>${s.eta}</td>
            </tr>
        `;
    }).join('');
}

// Map markers rendering routines
function renderDonorMarkers() {
    if (!donorMarkersGroup) return;
    donorMarkersGroup.clearLayers();
    
    // Add current hospital marker (H)
    const hospitalIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color:#ef4444; width:30px; height:30px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid #fff; color:#fff; font-weight:800; font-size:14px;"><i class="fa-solid fa-hospital"></i></div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
    });
    L.marker(STATE.userLocation, { icon: hospitalIcon }).addTo(donorMarkersGroup)
     .bindPopup(`<h4>City General Hospital (You)</h4><p>Emergency HQ Resource command</p>`);

    // Add donor markers
    STATE.donors.forEach(donor => {
        if (!donor.available) return;
        const color = donor.bloodGroup.includes('-') ? '#ef4444' : '#3b82f6';
        const donorIcon = L.divIcon({
            className: 'custom-div-icon',
            html: `<div style="background-color:${color}; width:24px; height:24px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:1px solid #fff; color:#fff; font-weight:bold; font-size:9px;">${donor.bloodGroup}</div>`,
            iconSize: [24, 24],
            iconAnchor: [12, 12]
        });
        
        L.marker(donor.location, { icon: donorIcon }).addTo(donorMarkersGroup)
         .bindPopup(`
            <h4>${escapeHtml(donor.name)} (${donor.bloodGroup})</h4>
            <p>Phone: ${donor.phone}</p>
            <p>Area: ${donor.city}</p>
            <p>Age: ${donor.age} | ${donor.gender}</p>
            <button onclick="requestEmergencyDonor('${donor.name}', '${donor.bloodGroup}')">Request Emergency Dispatch</button>
         `);
    });
}

function renderAmbulanceMarkers() {
    if (!ambulanceMarkersGroup) return;
    ambulanceMarkersGroup.clearLayers();

    // Hospital Center
    const hIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div style="background-color:#10b981; width:28px; height:28px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid #fff; color:#fff; font-size:12px;"><i class="fa-solid fa-hospital"></i></div>`,
        iconSize: [28, 28]
    });
    L.marker(STATE.userLocation, { icon: hIcon }).addTo(ambulanceMarkersGroup);

    STATE.ambulances.forEach(amb => {
        let color = '#10b981'; // green available
        if (amb.status === 'transit') color = '#3b82f6';
        if (amb.status === 'delayed') color = '#f59e0b';
        
        const ambIcon = L.divIcon({
            className: 'custom-div-icon',
            html: `<div style="background-color:${color}; width:26px; height:26px; border-radius:10px; display:flex; align-items:center; justify-content:center; border:1px solid #fff; color:#fff; font-size:11px;"><i class="fa-solid fa-truck-medical"></i></div>`,
            iconSize: [26, 26],
            iconAnchor: [13, 13]
        });

        const popupText = `
            <h4>${amb.id} - ${amb.type}</h4>
            <p>Driver: ${amb.driver}</p>
            <p>Status: <strong>${amb.status.toUpperCase()}</strong></p>
            ${amb.eta ? `<p>ETA: ${amb.eta}</p>` : ''}
        `;
        L.marker(amb.location, { icon: ambIcon }).addTo(ambulanceMarkersGroup).bindPopup(popupText);
        
        // Draw routing lines if in transit
        if (amb.status === 'transit' && amb.path.length > 0) {
            L.polyline(amb.path, { color: '#3b82f6', weight: 4, opacity: 0.7, dashArray: '5, 10' }).addTo(ambulanceMarkersGroup);
        }
    });
}

function renderDisasterMarkers() {
    if (!disasterMarkersGroup) return;
    disasterMarkersGroup.clearLayers();

    // Disaster spot (Benz Circle collision)
    const disasterSpot = [16.5020, 80.6410];
    const dIcon = L.divIcon({
        className: 'custom-div-icon',
        html: `<div class="warning-flash" style="background-color:#ef4444; width:34px; height:34px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:2px solid #fff; color:#fff; font-size:16px;"><i class="fa-solid fa-radiation"></i></div>`,
        iconSize: [34, 34],
        iconAnchor: [17, 17]
    });
    L.marker(disasterSpot, { icon: dIcon }).addTo(disasterMarkersGroup)
     .bindPopup(`<h4>ACTIVE DISASTER ZONE</h4><p>Mass casualty bus crash site. Coordination active.</p>`);

    // Partner Hospitals
    STATE.hospitals.forEach(h => {
        const iconColor = h.icu > 0 ? '#10b981' : '#ef4444';
        const hIcon = L.divIcon({
            className: 'custom-div-icon',
            html: `<div style="background-color:${iconColor}; width:24px; height:24px; border-radius:50%; display:flex; align-items:center; justify-content:center; border:1px solid #fff; color:#fff; font-size:10px;"><i class="fa-solid fa-h"></i></div>`,
            iconSize: [24, 24]
        });
        L.marker(h.location, { icon: hIcon }).addTo(disasterMarkersGroup)
         .bindPopup(`<h4>${h.name}</h4><p>ICU beds free: ${h.icu}/${h.icuMax}</p>`);
    });
}

// Live Donor dispatch request from Map popup
function requestEmergencyDonor(name, bloodGroup) {
    // Add to notification feed
    addNotification(`Emergency donor ${name} (${bloodGroup}) has accepted the request. Sharing live route tracking to hospital.`, 'transit');
    
    // Add temporary ambulance for tracking transit donor
    const newAmbId = "DONOR-" + Math.floor(100+Math.random()*900);
    const donorObj = STATE.donors.find(d => d.name === name);
    
    STATE.ambulances.push({
        id: newAmbId,
        driver: `Donor: ${name}`,
        contact: donorObj.phone,
        status: 'transit',
        location: donorObj.location,
        type: `Voluntary Donor (${bloodGroup})`,
        eta: "8 mins",
        path: [donorObj.location, STATE.userLocation],
        progress: 0
    });
    
    renderAmbulancesList();
    renderAmbulanceMarkers();
    
    // Auto switch to ambulance view
    document.querySelector('[data-view="ambulance-tracker"]').click();
}

// Render Feeds functions
function renderBroadcastFeed() {
    const feed = document.getElementById("live-broadcast-feed");
    feed.innerHTML = STATE.broadcasts.map(b => `
        <div class="broadcast-card ${b.level.toLowerCase() === 'critical' ? 'critical' : b.level.toLowerCase() === 'high' ? 'high' : ''}">
            <div class="b-meta">
                <h4>${escapeHtml(b.hospital)}</h4>
                <p>${escapeHtml(b.details)}</p>
                <small style="color:var(--text-muted); font-size:0.7rem;"><i class="fa-regular fa-clock"></i> ${b.time}</small>
            </div>
            <span class="b-tag ${b.level.toLowerCase()}">${b.level.toUpperCase()}</span>
        </div>
    `).join('');
}

function renderHospitalBedsList() {
    const container = document.getElementById("hospital-beds-container");
    container.innerHTML = STATE.hospitals.map(h => {
        const isCritical = h.icu <= 2;
        return `
            <div class="hospital-bed-item">
                <div class="h-info">
                    <h4>${escapeHtml(h.name)}</h4>
                    <p><i class="fa-solid fa-location-dot"></i> ${escapeHtml(h.district || 'NTR')}, ${escapeHtml(h.state || 'Andhra Pradesh')}</p>
                </div>
                <div class="h-beds-counts">
                    <div class="bed-badge ${isCritical ? 'critical' : ''}">
                        <span class="b-count">${h.icu}</span>
                        <span class="b-label">ICU</span>
                    </div>
                    <div class="bed-badge">
                        <span class="b-count">${h.emergency}</span>
                        <span class="b-label">EMERGENCY</span>
                    </div>
                    <div class="bed-badge">
                        <span class="b-count">${h.general}</span>
                        <span class="b-label">GENERAL</span>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

function renderAmbulancesList() {
    const container = document.getElementById("ambulance-list-container");
    container.innerHTML = STATE.ambulances.map(a => `
        <div class="ambulance-card">
            <div class="a-info">
                <h4>${a.id} (${a.type})</h4>
                <p>Driver: ${escapeHtml(a.driver)} • Contact: ${a.contact}</p>
                ${a.eta ? `<small style="color: var(--secondary); font-weight:bold;">ETA: ${a.eta}</small>` : ''}
            </div>
            <span class="amb-status ${a.status}">${a.status.toUpperCase()}</span>
        </div>
    `).join('');
}

function renderCampsList() {
    const container = document.getElementById("camps-list-container");
    container.innerHTML = STATE.camps.map(c => `
        <div class="camp-card-item">
            <div class="camp-info">
                <h4>${escapeHtml(c.name)}</h4>
                <p><i class="fa-solid fa-building-columns"></i> ${escapeHtml(c.venue)}</p>
                <small style="color: var(--text-secondary);"><i class="fa-regular fa-calendar"></i> ${c.date} | ${c.time}</small>
            </div>
            <div style="text-align: right;">
                <span class="status-badge active">${c.registered} Registered</span>
            </div>
        </div>
    `).join('');
}

// App forms handler
function initForms() {
    // 1. Donor Search
    const findBtn = document.getElementById("btn-find-donors");
    findBtn.addEventListener("click", () => {
        const group = document.getElementById("search-blood-group").value;
        const resultsBody = document.getElementById("donor-results-body");
        
        let filtered = STATE.donors;
        if (group !== "ALL") {
            filtered = STATE.donors.filter(d => d.bloodGroup === group);
        }
        
        if (filtered.length === 0) {
            resultsBody.innerHTML = `<tr><td colspan="5" style="text-align:center;">No matching donors found in the radius.</td></tr>`;
            return;
        }

        resultsBody.innerHTML = filtered.map(d => `
            <tr>
                <td><strong>${escapeHtml(d.name)}</strong></td>
                <td><span class="b-tag ${d.bloodGroup.includes('-') ? 'critical' : 'medium'}">${d.bloodGroup}</span></td>
                <td>${d.city}</td>
                <td><span class="status-badge ${d.available ? 'active' : 'cooldown'}">${d.available ? 'Available' : 'Cooldown'}</span></td>
                <td>
                    <button class="btn-sm btn-outline" onclick="requestEmergencyDonor('${d.name}', '${d.bloodGroup}')">Alert</button>
                </td>
            </tr>
        `).join('');

        // Highlight matching on map
        if (donorMapInstance && filtered.length > 0) {
            donorMapInstance.panTo(filtered[0].location);
        }
    });

    // Initial load search results
    setTimeout(() => {
        if (document.getElementById("btn-find-donors")) {
            document.getElementById("btn-find-donors").click();
        }
    }, 200);

    // 2. Donor Registration Form
    const regForm = document.getElementById("donor-registration-form");
    if (regForm) {
        regForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("donor-name").value;
            const bg = document.getElementById("donor-bg").value;
            const phone = document.getElementById("donor-phone").value;
            const email = document.getElementById("donor-email").value;
            const region = document.getElementById("donor-region").value;
            const age = parseInt(document.getElementById("donor-age").value);
            const gender = document.getElementById("donor-gender").value;
            
            // Find region coords
            let location = REGION_COORDS[region];
            if (!location) {
                const matchedKey = Object.keys(REGION_COORDS).find(k => k.toLowerCase().includes(region.toLowerCase()));
                location = matchedKey ? REGION_COORDS[matchedKey] : null;
            }
            
            if (!location) {
                const offsetLat = (Math.random() - 0.5) * 0.04;
                const offsetLng = (Math.random() - 0.5) * 0.04;
                location = [STATE.userLocation[0] + offsetLat, STATE.userLocation[1] + offsetLng];
            }
            
            const newDonor = {
                id: STATE.donors.length + 1,
                name,
                bloodGroup: bg,
                phone,
                email,
                region,
                age,
                gender,
                location,
                city: region,
                available: true
            };

            fetch('/api/donors', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newDonor)
            })
            .then(res => res.json())
            .then(savedDonor => {
                STATE.donors.push(savedDonor);
                addNotification(`New voluntary donor registered: ${name} (${bg}) from ${region}`, 'alert');
                renderDonorMarkers();
                document.getElementById("btn-find-donors").click();
                regForm.reset();
                alert(`Voluntary Donor ${name} successfully registered. Email: ${email}, Region: ${region}.`);
            })
            .catch(err => console.error("Error registering donor:", err));
        });
    }

    // 3. Beds Slider Updates
    const icuSlider = document.getElementById("icu-slider");
    const emergencySlider = document.getElementById("emergency-slider");
    const generalSlider = document.getElementById("general-slider");
    const saveBedsBtn = document.getElementById("btn-save-beds");

    icuSlider.addEventListener("input", (e) => document.getElementById("icu-val").textContent = e.target.value);
    emergencySlider.addEventListener("input", (e) => document.getElementById("emergency-val").textContent = e.target.value);
    generalSlider.addEventListener("input", (e) => document.getElementById("general-val").textContent = e.target.value);

    saveBedsBtn.addEventListener("click", () => {
        const icu = parseInt(icuSlider.value);
        const emergency = parseInt(emergencySlider.value);
        const general = parseInt(generalSlider.value);

        fetch('/api/beds', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ icu, emergency, general })
        })
        .then(res => res.json())
        .then(updatedHosp => {
            const h = STATE.hospitals.find(x => x.id === "H-01");
            if (h) {
                h.icu = updatedHosp.icu;
                h.emergency = updatedHosp.emergency;
                h.general = updatedHosp.general;
            }
            // Update dashboard metrics
            document.getElementById("stat-beds").textContent = `${icu} / ${STATE.hospitals[0].icuMax}`;
            // Re-render
            renderHospitalBedsList();
            
            // Update Chart
            if (bedChartInstance) {
                bedChartInstance.data.datasets[0].data = [146, icu, emergency, general];
                bedChartInstance.update();
            }
            
            addNotification("Hospital bed configuration synced across LifeLink+ network.", "alert");
            alert("Beds availability synced successfully!");
        })
        .catch(err => console.error("Error updating beds:", err));
    });

    // 4. Equipment stock
    const eqForm = document.getElementById("equipment-stock-form");
    eqForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const type = document.getElementById("eq-type").value;
        const avail = parseInt(document.getElementById("eq-available").value);
        
        const cardId = `eq-${type}`;
        const cardElem = document.getElementById(cardId);
        if (cardElem) {
            cardElem.textContent = `${avail} Available`;
        }

        addNotification(`Equipment inventory updated: ${type.toUpperCase()} - ${avail} available`, 'alert');
        alert("Inventory updated!");
        eqForm.reset();
    });

    // 4b. Blood Transport Form
    const btForm = document.getElementById("blood-transport-form");
    if (btForm) {
        btForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const bg = document.getElementById("bt-bg").value;
            const source = document.getElementById("bt-source").value;
            const destName = document.getElementById("bt-destination").value;
            
            // Find destination coordinates
            const destHosp = STATE.hospitals.find(h => h.name === destName);
            const destCoords = destHosp ? destHosp.location : STATE.userLocation;
            
            // Source coords
            const chosenHub = SOURCE_HUBS[source];
            const srcCoords = chosenHub ? chosenHub.location : [16.5150, 80.6150];
            
            const pkgId = "BLD-PKG-" + Math.floor(100 + Math.random() * 900);
            
            const newShipment = {
                id: pkgId,
                bloodType: bg,
                source: source,
                destination: destName,
                temp: 3.5 + Math.random(),
                status: "transit",
                eta: "10 mins",
                route: [srcCoords, destCoords],
                progress: 0,
                location: srcCoords
            };

            fetch('/api/shipments', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newShipment)
            })
            .then(res => res.json())
            .then(savedShipment => {
                STATE.shipments.unshift(savedShipment);
                renderTransportList();
                renderTransportMarkers();
                addNotification(`New blood transport shipment initiated: ${pkgId} (${bg})`, 'transit');
                
                // Re-generate next Packet ID placeholder
                document.getElementById("bt-package").value = "BLD-PKG-" + Math.floor(100 + Math.random() * 900);
                alert(`Blood Shipment ${pkgId} successfully initiated and dispatched. Cold-chain sensors active.`);
            })
            .catch(err => console.error("Error creating shipment:", err));
        });
    }

    // 5. Broadcast request popup creation
    const newBroadcastBtn = document.getElementById("new-broadcast-btn");
    const broadcastModal = document.getElementById("broadcast-modal");
    const closeBroadcastModal = document.getElementById("close-broadcast-modal");
    const broadcastForm = document.getElementById("broadcast-form");

    newBroadcastBtn.addEventListener("click", () => broadcastModal.classList.add("show"));
    closeBroadcastModal.addEventListener("click", () => broadcastModal.classList.remove("show"));
    
    broadcastForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const details = document.getElementById("b-details").value;
        const level = document.getElementById("b-level").value;

        const newBcast = {
            hospital: document.getElementById("b-facility").value,
            details: details,
            level: level,
            time: "Just now"
        };

        fetch('/api/broadcasts', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newBcast)
        })
        .then(res => res.json())
        .then(savedBcast => {
            STATE.broadcasts.unshift(savedBcast);
            renderBroadcastFeed();
            addNotification(`New Emergency Broadcast published: ${details.substring(0, 40)}...`, 'critical');
            
            if (details.toLowerCase().includes("o-") || details.toLowerCase().includes("ab-") || details.toLowerCase().includes("o negative")) {
                triggerPriorityEmergencyAlert(details);
            }
            broadcastModal.classList.remove("show");
            broadcastForm.reset();
        })
        .catch(err => console.error("Error creating broadcast:", err));
    });

    // Hospital registration modal controls
    const regHospitalBtn = document.getElementById("btn-register-hospital-modal");
    const hospitalModal = document.getElementById("hospital-modal");
    const closeHospitalModal = document.getElementById("close-hospital-modal");
    const hospitalRegisterForm = document.getElementById("hospital-register-form");

    if (regHospitalBtn && hospitalModal && closeHospitalModal && hospitalRegisterForm) {
        regHospitalBtn.addEventListener("click", () => hospitalModal.classList.add("show"));
        closeHospitalModal.addEventListener("click", () => hospitalModal.classList.remove("show"));

        // Setup chained dropdowns for Hospital Form
        const hospState = document.getElementById("h-state");
        if (hospState) {
            hospState.addEventListener("change", () => updateDistrictDropdown("h-state", "h-district"));
            updateDistrictDropdown("h-state", "h-district");
        }

        hospitalRegisterForm.addEventListener("submit", (e) => {
            e.preventDefault();
            const name = document.getElementById("h-name").value;
            const state = document.getElementById("h-state").value;
            const district = document.getElementById("h-district").value;
            const icu = parseInt(document.getElementById("h-icu").value);
            const icuMax = parseInt(document.getElementById("h-icu-max").value);
            const emergency = parseInt(document.getElementById("h-emergency").value);
            const emergencyMax = parseInt(document.getElementById("h-emergency-max").value);
            const general = parseInt(document.getElementById("h-general").value);
            const generalMax = parseInt(document.getElementById("h-general-max").value);

            // Resolve coordinates with tiny random offset
            let baseLocation = REGION_COORDS[district] || STATE.userLocation;
            const offsetLat = (Math.random() - 0.5) * 0.015;
            const offsetLng = (Math.random() - 0.5) * 0.015;
            const location = [baseLocation[0] + offsetLat, baseLocation[1] + offsetLng];

            const newHosp = {
                name,
                state,
                district,
                location,
                icu,
                icuMax,
                emergency,
                emergencyMax,
                general,
                generalMax
            };

            fetch('/api/beds', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(newHosp)
            })
            .then(res => res.json())
            .then(savedHosp => {
                STATE.hospitals.push(savedHosp);
                renderHospitalBedsList();
                
                // Update Blood Transport destination list
                const destSelect = document.getElementById("bt-destination");
                if (destSelect) {
                    destSelect.innerHTML = STATE.hospitals.map(h => `
                        <option value="${escapeHtml(h.name)}">${escapeHtml(h.name)} (${escapeHtml(h.district)})</option>
                    `).join('');
                }

                // Re-draw map markers
                renderTransportMarkers();
                renderDisasterMarkers();

                addNotification(`New Partner Hospital Registered: ${name} (${district}, ${state})`, 'alert');
                alert(`Hospital "${name}" successfully registered in the ${district} district!`);
                hospitalRegisterForm.reset();
                hospitalModal.classList.remove("show");
            })
            .catch(err => console.error("Error registering hospital:", err));
        });
    }

    // Setup chained dropdowns for Donor Form
    const donorState = document.getElementById("donor-state");
    if (donorState) {
        donorState.addEventListener("change", () => updateDistrictDropdown("donor-state", "donor-region"));
        updateDistrictDropdown("donor-state", "donor-region");
    }

    // 6. Resource sharing button
    const reqResBtn = document.getElementById("btn-request-resource");
    reqResBtn.addEventListener("click", () => {
        const item = document.getElementById("share-req-item").value;
        if (!item) return;

        const target = document.getElementById("share-req-target").value;
        
        // Add to list
        const listContainer = document.getElementById("network-sharing-list");
        const listHTML = `
            <div class="share-item">
                <div class="share-info">
                    <strong>Requested: ${escapeHtml(item)}</strong>
                    <span>Broadcast Target: ${target === 'all' ? 'Partner Hospitals' : 'Nearest 3 Hospitals'}</span>
                </div>
                <div class="share-actions">
                    <button class="btn-sm btn-outline" style="border-color:var(--primary); color:var(--primary);" onclick="this.closest('.share-item').remove()">Cancel</button>
                </div>
            </div>
        `;
        listContainer.insertAdjacentHTML('afterbegin', listHTML);
        addNotification(`Broadcasted network request for ${item}.`, 'alert');
        alert("Resource Request published to partner hospitals!");
        document.getElementById("share-req-item").value = '';
    });

    // 7. Camps schedule
    const campForm = document.getElementById("camp-creation-form");
    campForm.addEventListener("submit", (e) => {
        e.preventDefault();
        const name = document.getElementById("camp-name").value;
        const venue = document.getElementById("camp-venue") ? document.getElementById("camp-venue").value : "Vijayawada Center";
        const date = document.getElementById("camp-date").value;
        const time = document.getElementById("camp-time").value;

        const newCamp = {
            name,
            venue,
            date,
            time,
            registered: 0
        };

        fetch('/api/camps', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newCamp)
        })
        .then(res => res.json())
        .then(savedCamp => {
            STATE.camps.push(savedCamp);
            renderCampsList();
            addNotification(`Blood camp published: ${name}`, 'alert');
            alert("Blood Camp scheduled and published to voluntary donor mailing networks!");
            campForm.reset();
        })
        .catch(err => console.error("Error creating camp:", err));
    });

    // 8. Health Card Profile Creator
    const healthForm = document.getElementById("health-card-form");
    healthForm.addEventListener("submit", (e) => {
        e.preventDefault();
        
        const name = document.getElementById("hc-name").value;
        const bg = document.getElementById("hc-bg").value;
        const allergies = document.getElementById("hc-allergies").value;
        const emergency = document.getElementById("hc-emergency").value;
        const conditions = document.getElementById("hc-conditions").value;

        // Render preview
        document.getElementById("card-display-name").textContent = name;
        document.getElementById("card-display-bg").textContent = bg;
        document.getElementById("card-display-allergies").textContent = allergies;
        document.getElementById("card-display-emergency").textContent = emergency;
        document.getElementById("card-display-conditions").textContent = conditions;

        generateQR();
        alert("Digital Emergency Health Card updated! Print or scan the QR Code below.");
    });
}

// Custom Draw Canvas QR Code Mockup (so we don't depend on external QR API)
function generateQR() {
    const canvas = document.getElementById("qr-code-canvas");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    
    // Draw QR code aesthetic grid
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.fillStyle = "#000000";
    // Corners
    ctx.fillRect(5, 5, 20, 20);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(9, 9, 12, 12);
    ctx.fillStyle = "#000000";
    ctx.fillRect(12, 12, 6, 6);

    ctx.fillRect(canvas.width - 25, 5, 20, 20);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(canvas.width - 21, 9, 12, 12);
    ctx.fillStyle = "#000000";
    ctx.fillRect(canvas.width - 18, 12, 6, 6);

    ctx.fillRect(5, canvas.height - 25, 20, 20);
    ctx.fillStyle = "#ffffff";
    ctx.fillRect(9, canvas.height - 21, 12, 12);
    ctx.fillStyle = "#000000";
    ctx.fillRect(12, canvas.height - 18, 6, 6);
    
    // Random pixels in middle
    for (let i = 30; i < canvas.width - 30; i += 6) {
        for (let j = 30; j < canvas.height - 30; j += 6) {
            if (Math.random() > 0.4) {
                ctx.fillStyle = "#000000";
                ctx.fillRect(i, j, 4, 4);
            }
        }
    }
}

// Emergency priority mode triggers
function triggerPriorityEmergencyAlert(details) {
    addNotification("EMERGENCY PRIORITY MODE ACTIVATED for rare blood group request! Automatic GPS nearest donor alerts broadcasted.", "critical");
    
    // Auto-alert notification boxes
    let count = 0;
    const activeDonors = STATE.donors.filter(d => d.bloodGroup === "O-" || d.bloodGroup === "AB-");
    
    activeDonors.forEach(donor => {
        count++;
        setTimeout(() => {
            addNotification(`Rare blood alert: Voluntary donor ${donor.name} has received a broadcast request.`, 'alert');
        }, count * 2000);
    });
}

// One tap SOS Panel
function initSOS() {
    const sosBtn = document.getElementById("global-sos-btn");
    const overlay = document.getElementById("sos-overlay");
    const cancelBtn = document.getElementById("cancel-sos-btn");
    const progressBar = document.getElementById("sos-bar");
    
    let progressTimer = null;

    sosBtn.addEventListener("click", () => {
        overlay.classList.add("show");
        progressBar.style.width = "0%";
        playSirens();
        
        let width = 0;
        progressTimer = setInterval(() => {
            width += 5;
            progressBar.style.width = width + "%";
            
            if (width >= 100) {
                clearInterval(progressTimer);
                // Trigger action
                addNotification("SOS CRITICAL BROADCAST: LifeLink+ has triggered multi-system panic alerts. Responders arriving.", "critical");
                
                // Switch view to Disaster Center
                document.querySelector('.disaster-menu-btn').click();
                overlay.classList.remove("show");
                playSirens(true);
            }
        }, 150);
    });

    cancelBtn.addEventListener("click", () => {
        clearInterval(progressTimer);
        overlay.classList.remove("show");
        playSirens(true);
    });
}

// Disaster Mode Controls
const disasterBtn = document.querySelector('.disaster-menu-btn');
const deactivateDisasterBtn = document.getElementById("btn-deactivate-disaster");

disasterBtn.addEventListener("click", () => {
    document.body.classList.add("disaster-active");
    addNotification("DISASTER COORDINATION ROOM ACTIVATED. Multi-hospital route maps deployed.", "critical");
});

deactivateDisasterBtn.addEventListener("click", () => {
    document.body.classList.remove("disaster-active");
    addNotification("Disaster coordination ended. Standard operations restored.", "alert");
    // Switch back to dashboard
    document.querySelector('[data-view="dashboard"]').click();
});

// App routing and dispatcher simulations
function simulateAmbulanceMovement() {
    let activeTransit = STATE.ambulances.filter(a => a.status === 'transit');
    
    activeTransit.forEach(amb => {
        amb.progress += 0.05;
        if (amb.progress >= 1.0) {
            amb.progress = 0;
            amb.status = 'available';
            amb.eta = null;
            amb.location = STATE.userLocation; // Arrived at hospital
            addNotification(`Ambulance ${amb.id} has successfully arrived at target hospital.`, 'alert');
        } else {
            // Linear interpolate position
            if (amb.path.length >= 2) {
                const p1 = amb.path[0];
                const p2 = amb.path[1];
                const lat = p1[0] + (p2[0] - p1[0]) * amb.progress;
                const lng = p1[1] + (p2[1] - p1[1]) * amb.progress;
                amb.location = [lat, lng];
                amb.eta = `${Math.ceil((1 - amb.progress) * 8)} mins`;
            }
        }

        // Sync position to backend
        fetch('/api/ambulances', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id: amb.id,
                status: amb.status,
                progress: amb.progress,
                location: amb.location,
                eta: amb.eta
            })
        }).catch(err => console.error("Error syncing ambulance:", err));
    });

    if (activeTransit.length > 0) {
        renderAmbulancesList();
        renderAmbulanceMarkers();
    }
}

function simulateBloodTransport() {
    let activeTransit = STATE.shipments.filter(s => s.status === 'transit');
    
    activeTransit.forEach(ship => {
        ship.progress += 0.04;
        
        // Temperature sensor fluctuation
        ship.temp = Math.max(3.2, Math.min(5.8, ship.temp + (Math.random() - 0.5) * 0.3));
        
        // Update temperature status chip
        const statusChip = document.getElementById("transport-temp-status");
        if (statusChip) {
            statusChip.textContent = `Cold Chain: ${ship.temp.toFixed(1)}°C (Optimal)`;
            statusChip.style.background = ship.temp > 5.5 ? 'rgba(239, 68, 68, 0.15)' : 'rgba(16, 185, 129, 0.15)';
            statusChip.style.color = ship.temp > 5.5 ? 'var(--primary)' : 'var(--success)';
        }

        if (ship.progress >= 1.0) {
            ship.progress = 1.0;
            ship.status = 'delivered';
            ship.eta = "Delivered";
            ship.location = ship.route[ship.route.length - 1] || STATE.userLocation;
            addNotification(`Blood shipment ${ship.id} (${ship.bloodType}) has been successfully delivered. Cold Chain verified: ${ship.temp.toFixed(1)}°C.`, 'alert');
        } else {
            if (ship.route.length >= 2) {
                const p1 = ship.route[0];
                const p2 = ship.route[1];
                const lat = p1[0] + (p2[0] - p1[0]) * ship.progress;
                const lng = p1[1] + (p2[1] - p1[1]) * ship.progress;
                ship.location = [lat, lng];
                ship.eta = `${Math.ceil((1 - ship.progress) * 10)} mins`;
            }
        }

        // Sync position to backend
        fetch('/api/shipments', {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                id: ship.id,
                status: ship.status,
                progress: ship.progress,
                temp: ship.temp,
                location: ship.location,
                eta: ship.eta
            })
        }).catch(err => console.error("Error syncing shipment:", err));
    });

    if (activeTransit.length > 0) {
        renderTransportList();
        renderTransportMarkers();
    }
}

// Simulate metrics floating
function simulateMetricsDrift() {
    // 1. Bed count updates slightly
    if (Math.random() > 0.6) {
        const h = STATE.hospitals[0];
        const offset = Math.random() > 0.5 ? 1 : -1;
        h.icu = Math.max(2, Math.min(h.icuMax, h.icu + offset));
        
        // Sync sliders & value
        const slider = document.getElementById("icu-slider");
        if (slider) {
            slider.value = h.icu;
            document.getElementById("icu-val").textContent = h.icu;
            document.getElementById("stat-beds").textContent = `${h.icu} / ${h.icuMax}`;
        }
        
        // Re-render
        renderHospitalBedsList();
        if (bedChartInstance) {
            bedChartInstance.data.datasets[0].data = [146, h.icu, h.emergency, h.general];
            bedChartInstance.update();
        }
    }

    // 2. Average Response time shifts
    if (Math.random() > 0.7) {
        const drift = (Math.random() - 0.5) * 0.4;
        const current = parseFloat(document.getElementById("stat-time").textContent);
        const newTime = Math.max(5.0, Math.min(15.0, current + drift)).toFixed(1);
        document.getElementById("stat-time").textContent = `${newTime} mins`;
    }
}

// AI Help chatbot drawer
function initAIHelp() {
    const trigger = document.querySelector(".ai-badge");
    const drawer = document.getElementById("ai-drawer");
    const closeBtn = document.getElementById("close-ai-drawer");
    const chatInput = document.getElementById("chat-input");
    const sendBtn = document.getElementById("send-chat-btn");
    const messages = document.getElementById("chat-messages-container");

    const toggleDrawer = () => drawer.classList.toggle("open");

    trigger.addEventListener("click", toggleDrawer);
    closeBtn.addEventListener("click", () => drawer.classList.remove("open"));

    const handleSend = () => {
        const val = chatInput.value.trim();
        if (!val) return;
        
        // User message
        messages.insertAdjacentHTML('beforeend', `<div class="message user">${escapeHtml(val)}</div>`);
        chatInput.value = '';
        
        messages.scrollTop = messages.scrollHeight;

        // Process AI Response
        setTimeout(() => {
            const aiResponse = generateAIResponse(val);
            messages.insertAdjacentHTML('beforeend', `<div class="message ai">${aiResponse}</div>`);
            messages.scrollTop = messages.scrollHeight;
        }, 1000);
    };

    sendBtn.addEventListener("click", handleSend);
    chatInput.addEventListener("keypress", (e) => {
        if (e.key === 'Enter') handleSend();
    });
}

function generateAIResponse(query) {
    const q = query.toLowerCase();
    
    if (q.includes("blood") || q.includes("donor")) {
        // Auto filter blood network map as helper shortcut
        setTimeout(() => {
            document.querySelector('[data-view="blood-network"]').click();
            document.getElementById("search-blood-group").value = "O-";
            document.getElementById("btn-find-donors").click();
        }, 1200);

        return "I have filtered the **Blood Network map** for rare <strong>O- blood donors</strong>. You can see active eligible volunteers on the map right now. Click on any marker to contact them.";
    }
    
    if (q.includes("bed") || q.includes("icu")) {
        return "City General Hospital has **12 ICU beds available**. Apex Heart Hospital is currently at **0 free ICU beds**; I recommend rerouting non-critical patients to Metro Care (2 beds free).";
    }

    if (q.includes("oxygen") || q.includes("cylinder") || q.includes("shortage")) {
        return "Based on past hospital logs, oxygen demand spikes by 25% during late evening hours. I predict stock at South Block will hit critical levels by 10 PM. **Recommended action**: Dispatch 10 tanks from backup supply.";
    }

    if (q.includes("disaster") || q.includes("accident")) {
        setTimeout(() => {
            document.querySelector('.disaster-menu-btn').click();
        }, 1200);
        return "Understood. Switching to **Disaster Management Command Center**. Rerouting ambulances and sending mass alerts.";
    }

    return "LifeLink+ AI Engine: Emergency request received. I can assist with routing ambulances, querying stock levels, or identifying blood donors. What is the priority?";
}

// Voice commands system using Web Speech API
function initVoiceRecognition() {
    const trigger = document.getElementById("voice-trigger");
    const modal = document.getElementById("voice-modal");
    const closeBtn = document.getElementById("close-voice-modal");
    const transcriptText = document.getElementById("voice-transcript");

    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SpeechRecognition) {
        trigger.style.display = "none"; // hide voice trigger if browser not supported
        return;
    }

    const rec = new SpeechRecognition();
    rec.continuous = false;
    rec.lang = 'en-US';

    trigger.addEventListener("click", () => {
        modal.classList.add("show");
        trigger.classList.add("recording");
        rec.start();
        transcriptText.textContent = "Listening for command...";
    });

    closeBtn.addEventListener("click", () => {
        rec.stop();
        modal.classList.remove("show");
        trigger.classList.remove("recording");
    });

    rec.onresult = (e) => {
        const text = e.results[0][0].transcript;
        transcriptText.textContent = `"${text}"`;
        
        setTimeout(() => {
            modal.classList.remove("show");
            trigger.classList.remove("recording");
            executeVoiceCommand(text);
        }, 1200);
    };

    rec.onerror = () => {
        transcriptText.textContent = "Voice search failed. Try again.";
        trigger.classList.remove("recording");
        setTimeout(() => modal.classList.remove("show"), 1000);
    };
}

function executeVoiceCommand(command) {
    const cmd = command.toLowerCase();
    
    // Voice execution rules
    if (cmd.includes("ambulance") || cmd.includes("tracker")) {
        document.querySelector('[data-view="ambulance-tracker"]').click();
        addNotification(`Voice Command executed: Navigating to Ambulance Tracker.`, 'alert');
    }
    else if (cmd.includes("blood") || cmd.includes("donor")) {
        document.querySelector('[data-view="blood-network"]').click();
        addNotification(`Voice Command executed: Navigating to Blood Network.`, 'alert');
    }
    else if (cmd.includes("disaster") || cmd.includes("accident")) {
        document.querySelector('.disaster-menu-btn').click();
        addNotification(`Voice Command executed: Activating Disaster Mode.`, 'alert');
    }
    else if (cmd.includes("sos") || cmd.includes("emergency")) {
        document.getElementById("global-sos-btn").click();
    }
    else if (cmd.includes("telugu")) {
        document.getElementById("language-select").value = "te";
        document.getElementById("language-select").dispatchEvent(new Event('change'));
    }
    else if (cmd.includes("need o negative") || cmd.includes("o minus") || cmd.includes("o-")) {
        // Trigger prefilled emergency popup
        document.querySelector('[data-view="dashboard"]').click();
        setTimeout(() => {
            document.getElementById("new-broadcast-btn").click();
            document.getElementById("b-details").value = "URGENT request via VOICE COMMAND: Need O- blood for surgical room emergency.";
            document.getElementById("b-level").value = "Critical";
        }, 500);
    }
    else {
        alert(`Voice command heard: "${command}". (Not recognized. Try: "Show ambulance", "Activate Disaster Mode", or "Need O- blood")`);
    }
}

// Helpers
function addNotification(text, type = 'alert') {
    const id = STATE.notifications.length + 1;
    STATE.notifications.unshift({ id, text, type, read: false });
    renderNotifications();
}

function approveShare(btn) {
    const item = btn.closest(".share-item");
    if (item) {
        addNotification("Resource share request approved. Delivery tracking dispatching.", 'alert');
        item.style.borderColor = "var(--success)";
        btn.textContent = "Approved ✓";
        btn.disabled = true;
        btn.style.color = "var(--success)";
        btn.style.borderColor = "var(--success)";
    }
}

function escapeHtml(str) {
    if (!str) return '';
    return str.replace(/&/g, "&amp;")
              .replace(/</g, "&lt;")
              .replace(/>/g, "&gt;")
              .replace(/"/g, "&quot;")
              .replace(/'/g, "&#039;");
}

// Theme Toggle & Integration Functions
function initTheme() {
    const themeToggleBtn = document.getElementById("theme-toggle");
    if (!themeToggleBtn) return;
    
    // Check local storage or default to dark mode
    const savedTheme = localStorage.getItem("theme") || "dark";
    if (savedTheme === "light") {
        setTheme(false); // false = light theme
    } else {
        setTheme(true);  // true = dark theme
    }
    
    themeToggleBtn.addEventListener("click", () => {
        setTheme(!isDarkTheme);
    });
}

function setTheme(dark) {
    isDarkTheme = dark;
    const body = document.body;
    const themeIcon = document.getElementById("theme-icon");
    
    const darkTileUrl = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png';
    const lightTileUrl = 'https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png';
    const tileUrl = isDarkTheme ? darkTileUrl : lightTileUrl;
    
    if (dark) {
        body.classList.remove("light-theme");
        localStorage.setItem("theme", "dark");
        if (themeIcon) {
            themeIcon.className = "fa-solid fa-sun";
        }
    } else {
        body.classList.add("light-theme");
        localStorage.setItem("theme", "light");
        if (themeIcon) {
            themeIcon.className = "fa-solid fa-moon";
        }
    }
    
    // Update map tile layers dynamically without reload
    if (donorTileLayer) donorTileLayer.setUrl(tileUrl);
    if (ambulanceTileLayer) ambulanceTileLayer.setUrl(tileUrl);
    if (disasterTileLayer) disasterTileLayer.setUrl(tileUrl);
    if (transportTileLayer) transportTileLayer.setUrl(tileUrl);
    
    // Sync chart colors
    updateChartsTheme(isDarkTheme);
}

function updateChartsTheme(isDark) {
    const textColor = isDark ? '#94a3b8' : '#475569';
    const tickColor = isDark ? '#64748b' : '#64748b';
    const gridColor = isDark ? 'rgba(255, 255, 255, 0.05)' : 'rgba(0, 0, 0, 0.05)';
    const borderColor = isDark ? 'rgba(255, 255, 255, 0.1)' : 'rgba(0, 0, 0, 0.1)';

    if (predictionChartInstance) {
        predictionChartInstance.options.plugins.legend.labels.color = textColor;
        predictionChartInstance.options.scales.x.grid.color = gridColor;
        predictionChartInstance.options.scales.x.ticks.color = tickColor;
        predictionChartInstance.options.scales.y.grid.color = gridColor;
        predictionChartInstance.options.scales.y.ticks.color = tickColor;
        predictionChartInstance.update();
    }

    if (bedChartInstance) {
        bedChartInstance.options.plugins.legend.labels.color = textColor;
        bedChartInstance.data.datasets[0].borderColor = borderColor;
        
        if (isDark) {
            bedChartInstance.data.datasets[0].backgroundColor[0] = '#1e1b4b'; // occupied bed color for dark theme
        } else {
            bedChartInstance.data.datasets[0].backgroundColor[0] = '#cbd5e1'; // light theme grey contrast
        }
        bedChartInstance.update();
    }
}

// Chained Dropdown Helper
function updateDistrictDropdown(stateSelectId, districtSelectId) {
    const stateVal = document.getElementById(stateSelectId).value;
    const districtSelect = document.getElementById(districtSelectId);
    if (!districtSelect) return;
    
    const districts = stateVal === "Telangana" ? TS_DISTRICTS : AP_DISTRICTS;
    districtSelect.innerHTML = districts.map(d => `<option value="${escapeHtml(d)}">${escapeHtml(d)}</option>`).join('');
}

