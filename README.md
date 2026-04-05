# FineKrop - AI Agriculture Platform

FineKrop is a smart agriculture platform built to detect crop diseases and analyze crop vs weed density using Machine Learning and modern web technologies. 

## Features
- **Crop vs Weed Analysis**: Upload field pictures to measure weed and crop density using OpenCV HSV color segmentation.
- **Disease Detection**: Analyze plant leaves instantly. (Future Release)
- **Language Support**: Toggle between English and Telugu natively.
- **Modern UI**: Startup-level responsive design using HTML/CSS/JS.

---

## How to Run Locally

### 1. Backend Setup (Flask Server)
Prerequisites: Python 3.8+ installed.

1. Open a terminal and navigate to the project directory:
   ```bash
   cd FineKrop/backend
   ```
2. Create and activate a Virtual Environment (Optional but recommended):
   ```bash
   python -m venv venv
   # On Windows:
   venv\Scripts\activate
   # On Mac/Linux:
   source venv/bin/activate
   ```
3. Install Dependencies:
   ```bash
   pip install -r requirements.txt
   ```
4. Run the Flask API Server:
   ```bash
   python app.py
   ```
   *The server will start on `http://localhost:5000`*.

### 2. Frontend Setup
1. Simply double-click `frontend/index.html` to open it in your browser. 
2. Or use an extension like **Live Server** in VSCode to serve it on `http://localhost:5500`.

*Note: Ensure the backend is running while using the web app, so the `/predict` API calls successfully.*

---

## Deployment Suggestions

To show this off to hackathon judges as a live startup-level product, deploy the frontend and backend separately:

### Backend Deployment (Render or Railway)
1. **Render.com** is the easiest for Python Flask.
2. Push your `backend` folder to a GitHub repository.
3. Sign into Render, create a new "Web Service".
4. Link the GitHub repo. Render will automatically detect `requirements.txt`.
5. Specify the start command as `gunicorn app:app`. (You will need to run `pip install gunicorn` and add it to requirements.txt).

### Frontend Deployment (Vercel, Netlify, or GitHub Pages)
1. **Vercel** is heavily recommended for UI components.
2. Push your `frontend` folder to GitHub.
3. Sign into Vercel, add a new project, and deploy the `frontend` folder.
4. **Important**: Once you deploy your backend, update the `fetch('http://localhost:5000/predict')` url in `frontend/js/main.js` to point to your new live Render API URL!
