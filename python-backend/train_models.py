"""
Heart Disease ML Model Training Script
=======================================

This script trains multiple machine learning models on the UCI Heart Disease dataset
and saves the best performing model for use in the Flask API.

Models trained:
1. Logistic Regression
2. Random Forest Classifier
3. Support Vector Machine (SVM)

The best model (based on accuracy) is saved to the models/ folder.

Usage: python train_models.py

Author: Final Year Project
Date: 2024
"""

import os
import numpy as np
import pandas as pd
from sklearn.model_selection import train_test_split, cross_val_score
from sklearn.preprocessing import StandardScaler
from sklearn.linear_model import LogisticRegression
from sklearn.ensemble import RandomForestClassifier
from sklearn.svm import SVC
from sklearn.metrics import (
    accuracy_score, 
    precision_score, 
    recall_score, 
    f1_score, 
    confusion_matrix,
    classification_report
)
import joblib
import urllib.request

# Configuration
DATA_PATH = 'data/heart.csv'
MODEL_PATH = 'models/heart_disease_model.pkl'
SCALER_PATH = 'models/scaler.pkl'
DATASET_URL = 'https://raw.githubusercontent.com/datasets/heart-disease/main/data/heart.csv'

# Feature names
FEATURE_NAMES = [
    'age', 'sex', 'cp', 'trestbps', 'chol', 'fbs', 
    'restecg', 'thalach', 'exang', 'oldpeak', 'slope', 'ca', 'thal'
]

def download_dataset():
    """Download the heart disease dataset if not present."""
    os.makedirs('data', exist_ok=True)
    
    if not os.path.exists(DATA_PATH):
        print("Downloading heart disease dataset...")
        try:
            urllib.request.urlretrieve(DATASET_URL, DATA_PATH)
            print(f"✓ Dataset downloaded to {DATA_PATH}")
        except Exception as e:
            print(f"Could not download dataset: {e}")
            print("Creating sample dataset for demonstration...")
            create_sample_dataset()
    else:
        print(f"✓ Dataset already exists at {DATA_PATH}")

def create_sample_dataset():
    """Create a sample dataset for demonstration purposes."""
    np.random.seed(42)
    n_samples = 303
    
    data = {
        'age': np.random.randint(29, 77, n_samples),
        'sex': np.random.randint(0, 2, n_samples),
        'cp': np.random.randint(0, 4, n_samples),
        'trestbps': np.random.randint(94, 200, n_samples),
        'chol': np.random.randint(126, 564, n_samples),
        'fbs': np.random.randint(0, 2, n_samples),
        'restecg': np.random.randint(0, 3, n_samples),
        'thalach': np.random.randint(71, 202, n_samples),
        'exang': np.random.randint(0, 2, n_samples),
        'oldpeak': np.random.uniform(0, 6.2, n_samples).round(1),
        'slope': np.random.randint(0, 3, n_samples),
        'ca': np.random.randint(0, 4, n_samples),
        'thal': np.random.randint(0, 4, n_samples),
        'target': np.random.randint(0, 2, n_samples)
    }
    
    df = pd.DataFrame(data)
    df.to_csv(DATA_PATH, index=False)
    print(f"✓ Sample dataset created at {DATA_PATH}")

def load_and_preprocess_data():
    """Load and preprocess the heart disease dataset."""
    print("\nLoading dataset...")
    
    df = pd.read_csv(DATA_PATH)
    print(f"✓ Loaded {len(df)} samples with {len(df.columns)} features")
    
    # Display basic statistics
    print("\nDataset Overview:")
    print(f"  - Shape: {df.shape}")
    print(f"  - Features: {list(df.columns[:-1])}")
    print(f"  - Target distribution:")
    print(f"    - No Disease (0): {(df['target'] == 0).sum()} ({(df['target'] == 0).mean()*100:.1f}%)")
    print(f"    - Disease (1): {(df['target'] == 1).sum()} ({(df['target'] == 1).mean()*100:.1f}%)")
    
    # Handle missing values
    if df.isnull().sum().sum() > 0:
        print("\n  Handling missing values...")
        df = df.dropna()
        print(f"  ✓ Cleaned dataset: {len(df)} samples remaining")
    
    # Separate features and target
    X = df.drop('target', axis=1)
    y = df['target']
    
    return X, y

def train_models(X_train, X_test, y_train, y_test):
    """Train and evaluate multiple ML models."""
    print("\n" + "="*50)
    print("Training Machine Learning Models")
    print("="*50)
    
    models = {
        'Logistic Regression': LogisticRegression(max_iter=1000, random_state=42),
        'Random Forest': RandomForestClassifier(n_estimators=100, random_state=42),
        'Support Vector Machine': SVC(kernel='rbf', probability=True, random_state=42)
    }
    
    results = {}
    
    for name, model in models.items():
        print(f"\nTraining {name}...")
        
        # Train model
        model.fit(X_train, y_train)
        
        # Make predictions
        y_pred = model.predict(X_test)
        
        # Calculate metrics
        accuracy = accuracy_score(y_test, y_pred)
        precision = precision_score(y_test, y_pred)
        recall = recall_score(y_test, y_pred)
        f1 = f1_score(y_test, y_pred)
        
        # Cross-validation
        cv_scores = cross_val_score(model, X_train, y_train, cv=5)
        
        results[name] = {
            'model': model,
            'accuracy': accuracy,
            'precision': precision,
            'recall': recall,
            'f1': f1,
            'cv_mean': cv_scores.mean(),
            'cv_std': cv_scores.std()
        }
        
        print(f"  ✓ Accuracy: {accuracy*100:.2f}%")
        print(f"    Precision: {precision*100:.2f}%")
        print(f"    Recall: {recall*100:.2f}%")
        print(f"    F1 Score: {f1*100:.2f}%")
        print(f"    Cross-Val: {cv_scores.mean()*100:.2f}% (±{cv_scores.std()*100:.2f}%)")
    
    return results

def select_best_model(results):
    """Select the best performing model based on accuracy."""
    print("\n" + "="*50)
    print("Model Comparison")
    print("="*50)
    
    # Create comparison table
    print("\n{:<25} {:<12} {:<12} {:<12} {:<12}".format(
        "Model", "Accuracy", "Precision", "Recall", "F1 Score"
    ))
    print("-" * 65)
    
    best_name = None
    best_accuracy = 0
    
    for name, metrics in results.items():
        print("{:<25} {:<12.2%} {:<12.2%} {:<12.2%} {:<12.2%}".format(
            name,
            metrics['accuracy'],
            metrics['precision'],
            metrics['recall'],
            metrics['f1']
        ))
        
        if metrics['accuracy'] > best_accuracy:
            best_accuracy = metrics['accuracy']
            best_name = name
    
    print("\n" + "="*50)
    print(f"🏆 Best Model: {best_name}")
    print(f"   Accuracy: {best_accuracy*100:.2f}%")
    print("="*50)
    
    return best_name, results[best_name]['model']

def get_feature_importance(model, feature_names):
    """Extract feature importance from the model."""
    print("\nFeature Importance:")
    print("-" * 40)
    
    if hasattr(model, 'feature_importances_'):
        importances = model.feature_importances_
    elif hasattr(model, 'coef_'):
        importances = np.abs(model.coef_[0])
        importances = importances / importances.sum()  # Normalize
    else:
        print("  Feature importance not available for this model type")
        return
    
    # Sort by importance
    indices = np.argsort(importances)[::-1]
    
    for i, idx in enumerate(indices):
        print(f"  {i+1}. {feature_names[idx]}: {importances[idx]*100:.2f}%")

def save_models(model, scaler):
    """Save the trained model and scaler to disk."""
    os.makedirs('models', exist_ok=True)
    
    joblib.dump(model, MODEL_PATH)
    print(f"\n✓ Model saved to {MODEL_PATH}")
    
    joblib.dump(scaler, SCALER_PATH)
    print(f"✓ Scaler saved to {SCALER_PATH}")

def main():
    """Main training pipeline."""
    print("\n" + "="*60)
    print("  Heart Disease Detection - Model Training Pipeline")
    print("="*60)
    
    # Step 1: Download/load dataset
    download_dataset()
    
    # Step 2: Load and preprocess data
    X, y = load_and_preprocess_data()
    
    # Step 3: Split data
    print("\nSplitting data (80% train, 20% test)...")
    X_train, X_test, y_train, y_test = train_test_split(
        X, y, test_size=0.2, random_state=42, stratify=y
    )
    print(f"  Training samples: {len(X_train)}")
    print(f"  Testing samples: {len(X_test)}")
    
    # Step 4: Scale features
    print("\nScaling features...")
    scaler = StandardScaler()
    X_train_scaled = scaler.fit_transform(X_train)
    X_test_scaled = scaler.transform(X_test)
    print("  ✓ Features scaled using StandardScaler")
    
    # Step 5: Train models
    results = train_models(X_train_scaled, X_test_scaled, y_train, y_test)
    
    # Step 6: Select best model
    best_name, best_model = select_best_model(results)
    
    # Step 7: Get feature importance
    get_feature_importance(best_model, list(X.columns))
    
    # Step 8: Save models
    save_models(best_model, scaler)
    
    print("\n" + "="*60)
    print("  Training Complete!")
    print("  Run 'python app.py' to start the Flask server")
    print("="*60 + "\n")

if __name__ == '__main__':
    main()
