import os
import numpy as np
import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import Conv2D, MaxPooling2D, Flatten, Dense, Dropout
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from PIL import Image

# 1. Setup paths
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DATASET_DIR = os.path.join(BASE_DIR, 'dataset_v2', 'train')
HEALTHY_DIR = os.path.join(DATASET_DIR, 'healthy')
EARLY_BLIGHT_DIR = os.path.join(DATASET_DIR, 'early_blight')
LATE_BLIGHT_DIR = os.path.join(DATASET_DIR, 'late_blight')
LEAF_CURL_DIR = os.path.join(DATASET_DIR, 'leaf_curl')

os.makedirs(HEALTHY_DIR, exist_ok=True)
os.makedirs(EARLY_BLIGHT_DIR, exist_ok=True)
os.makedirs(LATE_BLIGHT_DIR, exist_ok=True)
os.makedirs(LEAF_CURL_DIR, exist_ok=True)

# 2. Generate Dummy Mini-Dataset (To bypass large downloads for now)
print("Generating Mini-Dataset for structural testing...")
def generate_dummy_images(folder_path, color, noise_range, count=50):
    for i in range(count):
        # Create a basic color background
        img_array = np.full((150, 150, 3), color, dtype=np.uint8)
        # Add random noise/spots
        noise = np.random.randint(-noise_range, noise_range, (150, 150, 3), dtype=np.int16)
        img_array = np.clip(img_array + noise, 0, 255).astype(np.uint8)
        
        img = Image.fromarray(img_array)
        img.save(os.path.join(folder_path, f"sample_{i}.jpg"))

# Healthy leaves: Primarily Green
generate_dummy_images(HEALTHY_DIR, color=[34, 139, 34], noise_range=30, count=50)
# Diseased leaves: Specific colors
generate_dummy_images(EARLY_BLIGHT_DIR, color=[184, 134, 11], noise_range=40, count=50)
generate_dummy_images(LATE_BLIGHT_DIR, color=[139, 69, 19], noise_range=50, count=50)
generate_dummy_images(LEAF_CURL_DIR, color=[107, 142, 35], noise_range=30, count=50)

print("Dataset generated! Training model...")

# 3. Load Data into TensorFlow
datagen = ImageDataGenerator(rescale=1./255, validation_split=0.2)

train_generator = datagen.flow_from_directory(
    DATASET_DIR,
    target_size=(150, 150),
    batch_size=10,
    class_mode='categorical',
    subset='training'
)

val_generator = datagen.flow_from_directory(
    DATASET_DIR,
    target_size=(150, 150),
    batch_size=10,
    class_mode='categorical',
    subset='validation'
)

# 4. Build the CNN Model
model = Sequential([
    Conv2D(32, (3,3), activation='relu', input_shape=(150, 150, 3)),
    MaxPooling2D(2,2),
    Conv2D(64, (3,3), activation='relu'),
    MaxPooling2D(2,2),
    Flatten(),
    Dense(64, activation='relu'),
    Dropout(0.5),
    Dense(4, activation='softmax') # Categorical output: 4 classes
])

model.compile(loss='categorical_crossentropy', optimizer='adam', metrics=['accuracy'])

# 5. Train the Model
model.fit(
    train_generator,
    epochs=5,
    validation_data=val_generator
)

# 6. Save the trained model
MODEL_PATH = os.path.join(BASE_DIR, 'disease_model.h5')
model.save(MODEL_PATH)
print(f"Model successfully saved to {MODEL_PATH}")

# Save class labels
class_indices = train_generator.class_indices
import json
with open(os.path.join(BASE_DIR, 'class_indices.json'), 'w') as f:
    json.dump(class_indices, f)
print("Class mappings saved:", class_indices)
