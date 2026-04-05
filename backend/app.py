from flask import Flask, request, jsonify
from flask_cors import CORS
import cv2
import numpy as np
import os
import json

app = Flask(__name__)
CORS(app) # Enable CORS for all routes

disease_model = None
class_names = {}
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_PATH = os.path.join(BASE_DIR, 'disease_model.h5')
CLASS_INDICES_PATH = os.path.join(BASE_DIR, 'class_indices.json')

try:
    if os.path.exists(MODEL_PATH) and os.path.exists(CLASS_INDICES_PATH):
        from tensorflow.keras.models import load_model
        disease_model = load_model(MODEL_PATH)
        with open(CLASS_INDICES_PATH, 'r') as f:
            class_indices = json.load(f)
            class_names = {v: k for k, v in class_indices.items()}
except Exception as e:
    print(f"Warning: Could not load disease model: {e}")

@app.route('/predict', methods=['POST'])
def predict():
    if 'image' not in request.files:
        return jsonify({"error": "No image part in the request"}), 400
    
    file = request.files['image']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
    
    try:
        # Read the image from the request
        file_bytes = np.frombuffer(file.read(), np.uint8)
        image = cv2.imdecode(file_bytes, cv2.IMREAD_COLOR)

        if image is None:
            return jsonify({"error": "Failed to decode image"}), 400

        # Run user's ML Logic
        hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)

        # Crop ranges
        lower_crop = np.array([35, 40, 40])
        upper_crop = np.array([85, 255, 255])

        # Weed ranges
        lower_weed = np.array([25, 40, 40])
        upper_weed = np.array([35, 255, 255])

        crop_mask = cv2.inRange(hsv, lower_crop, upper_crop)
        weed_mask = cv2.inRange(hsv, lower_weed, upper_weed)

        crop_area = np.sum(crop_mask > 0)
        weed_area = np.sum(weed_mask > 0)
        total_area = image.shape[0] * image.shape[1]

        crop_percentage = (crop_area / total_area) * 100
        weed_percentage = (weed_area / total_area) * 100

        return jsonify({
            "crop_percentage": round(crop_percentage, 2),
            "weed_percentage": round(weed_percentage, 2)
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/detect_disease', methods=['POST'])
def detect_disease():
    if 'image' not in request.files:
        return jsonify({"error": "No image part in the request"}), 400
    
    if disease_model is None:
        return jsonify({"error": "Disease model is not loaded."}), 500
        
    file = request.files['image']
    if file.filename == '':
        return jsonify({"error": "No selected file"}), 400
        
    try:
        file_bytes = np.frombuffer(file.read(), np.uint8)
        image = cv2.imdecode(file_bytes, cv2.IMREAD_COLOR)
        
        if image is None:
            return jsonify({"error": "Failed to decode image"}), 400
            
        img_resized = cv2.resize(image, (150, 150))
        img_rgb = cv2.cvtColor(img_resized, cv2.COLOR_BGR2RGB)
        img_array = img_rgb / 255.0
        img_array = np.expand_dims(img_array, axis=0)
        
        prediction = disease_model.predict(img_array)[0]
        predicted_class_idx = int(np.argmax(prediction))
        
        if predicted_class_idx in class_names:
            disease_str = class_names[predicted_class_idx].replace('_', ' ').title()
        else:
            disease_str = "Unknown"
            
        confidence = float(prediction[predicted_class_idx])
        
        return jsonify({
            "status": "success",
            "disease": disease_str,
            "confidence": round(confidence, 2)
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

@app.route('/recommend_crop', methods=['POST'])
def recommend_crop():
    data = request.json
    required_keys = ['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']
    
    if not all(key in data for key in required_keys):
        return jsonify({"error": "Missing input parameters"}), 400
        
    try:
        n = float(data['N'])
        p = float(data['P'])
        k = float(data['K'])
        temp = float(data['temperature'])
        humidity = float(data['humidity'])
        ph = float(data['ph'])
        rainfall = float(data['rainfall'])
        
        # Simple heuristic logic to replace ML model for now
        recommended_crop = "Unknown"
        if rainfall > 200 and temp > 20: 
            recommended_crop = "Rice"
        elif temp > 25 and humidity > 60:
            recommended_crop = "Cotton"
        elif 15 <= temp <= 25 and 5.5 <= ph <= 7.0 and rainfall < 100:
            recommended_crop = "Wheat"
        elif n > 80 and p > 40 and rainfall > 100:
            recommended_crop = "Maize"
        elif 6.5 <= ph <= 7.5 and rainfall < 70:
            recommended_crop = "Chickpea"
        elif humidity < 50 and temp > 30:
            recommended_crop = "Millet"
        else:
            recommended_crop = "Sugarcane"
            
        return jsonify({
            "status": "success",
            "recommended_crop": recommended_crop
        }), 200

    except Exception as e:
        return jsonify({"error": str(e)}), 500

if __name__ == '__main__':
    # Run the server
    # Important: Ensure frontend calls http://localhost:5000/predict
    app.run(host='0.0.0.0', port=5000, debug=True)
