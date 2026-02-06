"""
CNN Model for Medical Image Analysis
=====================================

This script creates and trains a Convolutional Neural Network for analyzing
medical images (ECG strips, X-rays, heart scans) to detect abnormalities.

Note: This requires a labeled dataset of medical images to train effectively.
For the final year project, you may use:
- PTB-XL ECG dataset
- CheXpert chest X-ray dataset
- Or create a custom labeled dataset

Author: Final Year Project
Date: 2024
"""

import os
import numpy as np
from PIL import Image

# Uncomment these when you have TensorFlow installed
# import tensorflow as tf
# from tensorflow.keras import layers, models
# from tensorflow.keras.preprocessing.image import ImageDataGenerator
# from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint

# Configuration
IMAGE_SIZE = (224, 224)
BATCH_SIZE = 32
EPOCHS = 50
MODEL_PATH = 'models/cnn_model.h5'
DATA_DIR = 'data/images/'  # Directory with train/test folders

def create_cnn_model(num_classes=3):
    """
    Create a CNN model for medical image classification.
    
    Architecture:
    - 4 Convolutional blocks with BatchNorm and MaxPooling
    - Dense layers with Dropout for regularization
    - Softmax output for multi-class classification
    
    Classes:
    - 0: Normal
    - 1: Moderate Risk / Mild Abnormality
    - 2: High Risk / Significant Abnormality
    """
    
    # Using a placeholder since TensorFlow may not be installed
    print("CNN Model Architecture:")
    print("="*50)
    print("""
    Input: 224x224x3 RGB Image
    
    Conv Block 1:
      - Conv2D(32, 3x3) + ReLU
      - BatchNormalization
      - MaxPooling(2x2)
    
    Conv Block 2:
      - Conv2D(64, 3x3) + ReLU
      - BatchNormalization
      - MaxPooling(2x2)
    
    Conv Block 3:
      - Conv2D(128, 3x3) + ReLU
      - BatchNormalization
      - MaxPooling(2x2)
    
    Conv Block 4:
      - Conv2D(256, 3x3) + ReLU
      - BatchNormalization
      - MaxPooling(2x2)
    
    Flatten
    Dense(512) + ReLU + Dropout(0.5)
    Dense(256) + ReLU + Dropout(0.3)
    Dense(num_classes) + Softmax
    
    Total Parameters: ~2.5M
    """)
    print("="*50)
    
    # Actual TensorFlow implementation (uncomment when ready):
    """
    model = models.Sequential([
        # Input layer
        layers.Input(shape=(*IMAGE_SIZE, 3)),
        
        # Conv Block 1
        layers.Conv2D(32, (3, 3), activation='relu', padding='same'),
        layers.BatchNormalization(),
        layers.MaxPooling2D((2, 2)),
        
        # Conv Block 2
        layers.Conv2D(64, (3, 3), activation='relu', padding='same'),
        layers.BatchNormalization(),
        layers.MaxPooling2D((2, 2)),
        
        # Conv Block 3
        layers.Conv2D(128, (3, 3), activation='relu', padding='same'),
        layers.BatchNormalization(),
        layers.MaxPooling2D((2, 2)),
        
        # Conv Block 4
        layers.Conv2D(256, (3, 3), activation='relu', padding='same'),
        layers.BatchNormalization(),
        layers.MaxPooling2D((2, 2)),
        
        # Flatten and Dense layers
        layers.Flatten(),
        layers.Dense(512, activation='relu'),
        layers.Dropout(0.5),
        layers.Dense(256, activation='relu'),
        layers.Dropout(0.3),
        layers.Dense(num_classes, activation='softmax')
    ])
    
    model.compile(
        optimizer='adam',
        loss='categorical_crossentropy',
        metrics=['accuracy']
    )
    
    return model
    """
    return None

def create_data_generators():
    """
    Create data generators with augmentation for training.
    
    Augmentation techniques:
    - Rotation (±15°)
    - Width/Height shift (±10%)
    - Zoom (±10%)
    - Horizontal flip
    """
    print("\nData Augmentation Configuration:")
    print("-"*40)
    print("""
    Training Augmentation:
    - Rotation Range: ±15°
    - Width Shift: ±10%
    - Height Shift: ±10%
    - Zoom Range: ±10%
    - Horizontal Flip: Yes
    - Rescale: 1/255
    
    Validation: Only rescaling (1/255)
    """)
    
    # Actual implementation (uncomment when ready):
    """
    train_datagen = ImageDataGenerator(
        rescale=1./255,
        rotation_range=15,
        width_shift_range=0.1,
        height_shift_range=0.1,
        zoom_range=0.1,
        horizontal_flip=True,
        validation_split=0.2
    )
    
    train_generator = train_datagen.flow_from_directory(
        DATA_DIR,
        target_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical',
        subset='training'
    )
    
    val_generator = train_datagen.flow_from_directory(
        DATA_DIR,
        target_size=IMAGE_SIZE,
        batch_size=BATCH_SIZE,
        class_mode='categorical',
        subset='validation'
    )
    
    return train_generator, val_generator
    """
    return None, None

def train_model():
    """Train the CNN model."""
    print("\n" + "="*60)
    print("  CNN Training for Medical Image Analysis")
    print("="*60)
    
    # Create model
    model = create_cnn_model()
    
    # Create data generators
    create_data_generators()
    
    print("\nTo train this model:")
    print("-"*40)
    print("""
    1. Install TensorFlow:
       pip install tensorflow
    
    2. Prepare your dataset:
       data/images/
       ├── train/
       │   ├── normal/
       │   ├── moderate_risk/
       │   └── high_risk/
       └── test/
           ├── normal/
           ├── moderate_risk/
           └── high_risk/
    
    3. Uncomment the TensorFlow code in this file
    
    4. Run: python train_cnn.py
    """)
    
    # Actual training (uncomment when ready):
    """
    callbacks = [
        EarlyStopping(
            monitor='val_loss',
            patience=10,
            restore_best_weights=True
        ),
        ModelCheckpoint(
            MODEL_PATH,
            monitor='val_accuracy',
            save_best_only=True
        )
    ]
    
    history = model.fit(
        train_generator,
        epochs=EPOCHS,
        validation_data=val_generator,
        callbacks=callbacks
    )
    
    # Evaluate
    test_loss, test_acc = model.evaluate(val_generator)
    print(f"\nTest Accuracy: {test_acc*100:.2f}%")
    
    # Save model
    model.save(MODEL_PATH)
    print(f"Model saved to {MODEL_PATH}")
    
    return history
    """

def preprocess_image(image_path):
    """
    Preprocess a single image for prediction.
    
    Steps:
    1. Load image
    2. Resize to 224x224
    3. Convert to RGB
    4. Normalize to [0, 1]
    5. Add batch dimension
    """
    image = Image.open(image_path)
    image = image.resize(IMAGE_SIZE)
    
    if image.mode != 'RGB':
        image = image.convert('RGB')
    
    image_array = np.array(image) / 255.0
    image_array = np.expand_dims(image_array, axis=0)
    
    return image_array

def predict_image(model, image_path):
    """Make prediction on a single image."""
    image = preprocess_image(image_path)
    
    predictions = model.predict(image)
    predicted_class = np.argmax(predictions[0])
    confidence = predictions[0][predicted_class]
    
    class_names = ['Normal', 'Moderate Risk', 'High Risk']
    
    return {
        'class': class_names[predicted_class],
        'confidence': float(confidence),
        'all_probabilities': {
            name: float(prob) 
            for name, prob in zip(class_names, predictions[0])
        }
    }

if __name__ == '__main__':
    train_model()
