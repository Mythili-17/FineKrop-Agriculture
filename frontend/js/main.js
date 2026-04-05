// Mobile Menu Toggle
let menuBtn = document.querySelector('#menu-btn');
let navbar = document.querySelector('.navbar');

menuBtn.onclick = () => {
    menuBtn.classList.toggle('fa-times');
    navbar.classList.toggle('active');
};

window.onscroll = () => {
    menuBtn.classList.remove('fa-times');
    navbar.classList.remove('active');
};

// =================== TRANSLATIONS ===================
const translations = {
    en: {
        nav_home: "Home",
        nav_features: "Features",
        nav_analysis: "Crop Analysis",
        nav_disease: "Disease Detection",
        nav_about: "About",
        home_title: "FineKROP : SMART CROP RECOMMENDATIONS",
        home_subtitle: "Smart Crops, Smart Choices with FineKROP!",
        btn_analyze_now: "Analyze Crops Now",
        btn_smart_guidance: "Smart Guidance",
        features: "Features",
        features_desc: "Our app is packed with amazing features to revolutionize farming! Machine learning-powered precision.",
        feat1_title: "Smart Crop Guidance",
        feat1_desc: "Make smart decisions using factors like rainfall, soil nutrients, and weather conditions.",
        feat2_title: "Detect Plant Disease",
        feat2_desc: "Identify plant ailments accurately with deep learning models.",
        feat3_title: "Crop vs Weed Analysis",
        feat3_desc: "Analyze crop and weed density directly from images using advanced computer vision.",
        analysis_title: "Crop vs Weed Analysis",
        analysis_subtitle: "Upload a picture of your field to instantly determine the density of crops and weeds.",
        drag_drop: "Drag & drop your image here",
        browse_files: "Browse Files",
        reselect: "Reselect",
        analyze_btn: "Analyze Image",
        processing: "Analyzing your field... Please wait.",
        results_title: "Results Analysis",
        res_crop: "Crop Area",
        res_weed: "Weed Area",
        disease_title: "Plant Disease Detection",
        disease_subtitle: "Check your leaves for potential diseases and get instant recommendations.",
        upload_leaf: "Upload Leaf Image",
        check_disease: "Check Disease",
        detected_disease: "Detected Disease:",
        about: "About FineKROP",
        about_desc: "Built to empower farmers with the precision of AI. From analyzing crops to early blight detection, our goal is high yield.",
        quick_links: "Quick links",
        extra_links: "Extra links",
        helpful_res: "Helpful Resources",
        stay_conn: "Stay Connected"
    },
    te: {
        nav_home: "హోమ్",
        nav_features: "ఫీచర్లు",
        nav_analysis: "పంట విశ్లేషణ",
        nav_disease: "వ్యాధి నిర్ధారణ",
        nav_about: "మా గురించి",
        home_title: "ఫైన్‌క్రాప్ : స్మార్ట్ క్రాప్ సూచనలు",
        home_subtitle: "ఫైన్‌క్రాప్ తో స్మార్ట్ పంటలు, స్మార్ట్ ఎంపికలు!",
        btn_analyze_now: "ఇప్పుడే విశ్లేషించండి",
        btn_smart_guidance: "స్మార్ట్ గైడెన్స్",
        features: "ఫీచర్లు",
        features_desc: "వ్యవసాయాన్ని ఆధునీకరించడానికి మా యాప్ అద్భుతమైన ఫీచర్లతో వచ్చింది!",
        feat1_title: "స్మార్ట్ పంట మార్గదర్శి",
        feat1_desc: "వర్షపాతం, నేల పోషకాలు మరియు వాతావరణ పరిస్థితుల ఆధారంగా నిర్ణయాలు తీసుకోండి.",
        feat2_title: "మొక్కల వ్యాధి గుర్తింపు",
        feat2_desc: "డీప్ లెర్నింగ్ మోడల్స్ ద్వారా మొక్కల వ్యాధులను ఖచ్చితంగా గుర్తించండి.",
        feat3_title: "పంట vs కలుపు విశ్లేషణ",
        feat3_desc: "కంప్యూటర్ విజన్ ఉపయోగించి చిత్రాల నుండి పంట మరియు కలుపు సాంద్రతను విశ్లేషించండి.",
        analysis_title: "పంట vs కలుపు విశ్లేషణ",
        analysis_subtitle: "పంటలు మరియు కలుపు సాంద్రతను గుర్తించడానికి మీ పొలం చిత్రాన్ని అప్‌లోడ్ చేయండి.",
        drag_drop: "మీ చిత్రాన్ని ఇక్కడ లాగండి మరియు వదలండి",
        browse_files: "ఫైళ్ళను బ్రౌజ్ చేయండి",
        reselect: "మళ్లీ ఎంచుకోండి",
        analyze_btn: "చిత్రాన్ని విశ్లేషించండి",
        processing: "విశ్లేషించబడుతోంది... దయచేసి వేచి ఉండండి.",
        results_title: "ఫలితాలు",
        res_crop: "పంట విస్తీర్ణం",
        res_weed: "కలుపు విస్తీర్ణం",
        disease_title: "మొక్కల వ్యాధి గుర్తింపు",
        disease_subtitle: "సంభావ్య వ్యాధుల కోసం ఆకులను తనిఖీ చేయండి.",
        upload_leaf: "ఆకును అప్‌లోడ్ చేయండి",
        check_disease: "వ్యాధిని తనిఖీ చేయండి",
        detected_disease: "గుర్తించబడిన వ్యాధి:",
        about: "ఫైన్‌క్రాప్ గురించి",
        about_desc: "AI యొక్క ఖచ్చితత్వంతో రైతులను బలోపేతం చేయడానికి రూపొందించబడింది.",
        quick_links: "శీఘ్ర లింకులు",
        extra_links: "అదనపు లింకులు",
        helpful_res: "ఉపయోగకరమైన వనరులు",
        stay_conn: "కనెక్ట్ అయి ఉండండి"
    }
};

let currentLang = 'en';
const langToggle = document.getElementById('langToggle');

langToggle.addEventListener('click', () => {
    currentLang = currentLang === 'en' ? 'te' : 'en';
    langToggle.innerText = currentLang === 'en' ? 'తెలుగు' : 'English';
    updateLanguage();
});

function updateLanguage() {
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
        const key = el.getAttribute('data-i18n');
        if(translations[currentLang][key]) {
            if(el.tagName === 'INPUT' && el.type === 'placeholder') {
                el.placeholder = translations[currentLang][key];
            } else {
                el.innerText = translations[currentLang][key];
            }
        }
    });
}

// =================== SMART GUIDANCE LOGIC ===================
const guidanceForm = document.getElementById('guidanceForm');
const gLoader = document.getElementById('gLoader');
const gResultsArea = document.getElementById('gResultsArea');
const gErrorMsg = document.getElementById('gErrorMsg');
const gResCrop = document.getElementById('gResCrop');

if(guidanceForm) {
    guidanceForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        gLoader.style.display = 'block';
        gResultsArea.style.display = 'none';
        gErrorMsg.style.display = 'none';
        
        const payload = {
            N: document.getElementById('in-n').value,
            P: document.getElementById('in-p').value,
            K: document.getElementById('in-k').value,
            temperature: document.getElementById('in-temp').value,
            humidity: document.getElementById('in-humidity').value,
            ph: document.getElementById('in-ph').value,
            rainfall: document.getElementById('in-rain').value
        };

        try {
            const response = await fetch('http://localhost:5000/recommend_crop', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(payload)
            });
            const data = await response.json();
            
            gLoader.style.display = 'none';
            if(data.status === 'success') {
                gResultsArea.style.display = 'block';
                gResCrop.innerText = data.recommended_crop;
            } else {
                gErrorMsg.style.display = 'block';
                gErrorMsg.innerText = "Error: " + (data.error || "Unknown error");
            }
        } catch(err) {
            gLoader.style.display = 'none';
            gErrorMsg.style.display = 'block';
            gErrorMsg.innerText = "Error Connecting to Backend. Is Flask running?";
        }
    });
}

// =================== CROP ANALYSIS LOGIC ===================
const imageUpload = document.getElementById('imageUpload');
const uploadArea = document.getElementById('uploadArea');
const previewArea = document.getElementById('previewArea');
const imagePreview = document.getElementById('imagePreview');
const reselectBtn = document.getElementById('reselectBtn');
const analyzeBtn = document.getElementById('analyzeBtn');

const loader = document.getElementById('loader');
const resultsArea = document.getElementById('resultsArea');
const errorMsg = document.getElementById('errorMsg');

let selectedFile = null;

// Handle File Selection
imageUpload.addEventListener('change', function(e) {
    if(this.files && this.files[0]) {
        handleFileSelect(this.files[0]);
    }
});

// Drag and Drop support
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = "var(--primary)";
});
uploadArea.addEventListener('dragleave', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = "";
});
uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.style.borderColor = "";
    if(e.dataTransfer.files && e.dataTransfer.files[0]) {
        handleFileSelect(e.dataTransfer.files[0]);
    }
});

function handleFileSelect(file) {
    selectedFile = file;
    const reader = new FileReader();
    reader.onload = function(e) {
        imagePreview.src = e.target.result;
        uploadArea.style.display = 'none';
        previewArea.style.display = 'flex';
        resultsArea.style.display = 'none';
        errorMsg.style.display = 'none';
    }
    reader.readAsDataURL(file);
}

reselectBtn.addEventListener('click', () => {
    selectedFile = null;
    imageUpload.value = "";
    uploadArea.style.display = 'block';
    previewArea.style.display = 'none';
    resultsArea.style.display = 'none';
});

// API Call to Flask Backend
analyzeBtn.addEventListener('click', async () => {
    if(!selectedFile) return;

    // UI Updates
    previewArea.style.display = 'none';
    loader.style.display = 'block';
    errorMsg.style.display = 'none';

    const formData = new FormData();
    formData.append('image', selectedFile);

    try {
        const response = await fetch('http://localhost:5000/predict', {
            method: 'POST',
            body: formData
        });

        const data = await response.json();

        if(!response.ok) {
            throw new Error(data.error || "Failed to analyze image");
        }

        // Show Results
        loader.style.display = 'none';
        previewArea.style.display = 'flex';
        analyzeBtn.style.display = 'none'; // hide analyze btn after analysis
        resultsArea.style.display = 'block';

        // Update DOM
        document.getElementById('resCropVal').innerText = `${data.crop_percentage}%`;
        document.getElementById('resWeedVal').innerText = `${data.weed_percentage}%`;

        // Insights
        let insight = "";
        if(data.weed_percentage > 20) {
            insight = "High weed density detected! Recommend manual weeding or safe herbicide application.";
        } else {
            insight = "Field is healthy! Crop density is optimal.";
        }
        document.getElementById('resRecommendation').innerText = insight;

    } catch (err) {
        loader.style.display = 'none';
        previewArea.style.display = 'flex';
        errorMsg.style.display = 'block';
        errorMsg.innerText = "Error: " + err.message + "\n(Make sure your Flask server is running at http://localhost:5000)";
    }
});


// =================== DISEASE DETECTION LOGIC (Placeholder) ===================
const dImageUpload = document.getElementById('dImageUpload');
const dUploadArea = document.getElementById('dUploadArea');
const dPreviewArea = document.getElementById('dPreviewArea');
const dImagePreview = document.getElementById('dImagePreview');
const dAnalyzeBtn = document.getElementById('dAnalyzeBtn');
const dResultsArea = document.getElementById('dResultsArea');
let dSelectedFile = null;

dImageUpload.addEventListener('change', function(e) {
    if(this.files && this.files[0]) {
        dSelectedFile = this.files[0];
        const reader = new FileReader();
        reader.onload = function(evt) {
            dImagePreview.src = evt.target.result;
            dUploadArea.style.display = 'none';
            dPreviewArea.style.display = 'flex';
            dResultsArea.style.display = 'none';
        }
        reader.readAsDataURL(dSelectedFile);
    }
});

dAnalyzeBtn.addEventListener('click', async () => {
    if(!dSelectedFile) return;
    dAnalyzeBtn.innerText = "Checking...";
    const formData = new FormData();
    formData.append('image', dSelectedFile);

    try {
        const response = await fetch('http://localhost:5000/detect_disease', {
            method: 'POST',
            body: formData
        });
        const data = await response.json();
        dResultsArea.style.display = 'block';
        if(data.status === 'success') {
            document.getElementById('dResDisease').innerText = data.disease;
            document.getElementById('dResDisease').style.color = "var(--primary-dark)";
        } else {
            document.getElementById('dResDisease').innerText = "Unknown Error";
        }
    } catch(err) {
        dResultsArea.style.display = 'block';
        document.getElementById('dResDisease').innerText = "Server Error (Is backend running?)";
    } finally {
        dAnalyzeBtn.innerText = "Check Disease";
    }
});
