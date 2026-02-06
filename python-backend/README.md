# Heart Disease Detection System - Python Backend

This folder contains the complete Flask/ML backend for running locally in VS Code.

## Setup Instructions

### 1. Prerequisites
- Python 3.8+ installed
- VS Code with Python extension
- pip (Python package manager)

### 2. Create Virtual Environment
```bash
# In terminal, navigate to this folder
cd python-backend

# Create virtual environment
python -m venv venv

# Activate it
# Windows:
venv\Scripts\activate
# macOS/Linux:
source venv/bin/activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

### 4. Train the Models
```bash
python train_models.py
```
This will:
- Download/load the heart disease dataset
- Train Logistic Regression, Random Forest, and SVM models
- Save the best model to `models/` folder
- Generate accuracy metrics

### 5. Run the Flask Server
```bash
python app.py
```
Server will start at `http://localhost:5000`

### 6. Connect to React Frontend
Update the `.env` file in the React project root:
```
VITE_API_URL=http://localhost:5000
```

## Folder Structure
```
python-backend/
├── app.py                 # Flask application
├── train_models.py        # Model training script
├── requirements.txt       # Python dependencies
├── models/               # Saved ML models
│   ├── heart_disease_model.pkl
│   └── scaler.pkl
├── data/                 # Dataset folder
│   └── heart.csv
└── README.md             # This file
```

## API Endpoints

### POST /api/predict
Clinical data prediction endpoint.

**Request Body:**
```json
{
  "age": 55,
  "sex": 1,
  "chestPainType": 2,
  "restingBloodPressure": 140,
  "cholesterol": 250,
  "fastingBloodSugar": 0,
  "restingECG": 0,
  "maxHeartRate": 150,
  "exerciseAngina": 0,
  "stDepression": 1.5,
  "stSlope": 1,
  "numVessels": 0,
  "thal": 2
}
```

### POST /api/predict-image
Image analysis endpoint (requires trained CNN model).

**Request:** FormData with 'image' field containing the file.
