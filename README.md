# Heart Disease Detection System
## AI-Powered Cardiac Risk Assessment - Final Year Project

A comprehensive heart disease detection web application using machine learning (clinical data) and deep learning (medical imaging) for cardiac health risk assessment.

---

## 🚀 Quick Start

### Frontend (Lovable - Live Now)
The React frontend is running with mock predictions. Test it immediately:
1. Fill the clinical form with patient data
2. Upload ECG/X-ray images for analysis
3. View risk predictions and recommendations

### Full Stack (Local Python Backend)
For real ML predictions, download and run the Python backend locally:

```bash
cd python-backend
pip install -r requirements.txt
python train_models.py  # Train models first
python app.py           # Start Flask server
```

---

## 📁 Project Structure

```
├── src/                          # React Frontend
│   ├── components/
│   │   ├── Header.tsx           # Navigation with tabs
│   │   ├── ClinicalForm.tsx     # 13-field clinical input
│   │   ├── ImageUpload.tsx      # Medical image upload
│   │   ├── ResultsDisplay.tsx   # Clinical results
│   │   └── ImageResultsDisplay.tsx
│   ├── services/
│   │   └── predictionService.ts # API + mock predictions
│   └── types/
│       └── prediction.ts        # TypeScript definitions
│
└── python-backend/               # Flask + ML Backend
    ├── app.py                   # REST API server
    ├── train_models.py          # ML training script
    ├── train_cnn.py             # CNN for images
    └── requirements.txt
```

---

## 🔬 Models

| Model | Type | Accuracy | Use Case |
|-------|------|----------|----------|
| Random Forest | ML | ~87.5% | Clinical data |
| Logistic Regression | ML | ~82% | Baseline |
| SVM | ML | ~85% | Alternative |
| CNN | Deep Learning | TBD | Image analysis |

---

## 📊 Clinical Features (UCI Dataset)

Age, Sex, Chest Pain Type, Blood Pressure, Cholesterol, Fasting Blood Sugar, Resting ECG, Max Heart Rate, Exercise Angina, ST Depression, ST Slope, Vessels, Thalassemia

---

## ⚠️ Disclaimer

**For educational purposes only.** Not a substitute for professional medical diagnosis.

---

## 🎓 Academic Use

Perfect for final year projects. Includes:
- Complete frontend + backend code
- Model training pipelines
- Comprehensive documentation
- Report structure guidelines (see python-backend/README.md)
