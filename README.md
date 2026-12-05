# ChloroScan

### AI-Powered Plant Identification, Disease Detection & Care Assistant

ChloroScan is an AI-powered plant health and identification platform designed to make plant discovery, disease detection, and everyday plant care smarter and more accessible.

By combining deep learning, external botanical identification services, plant information databases, and weather insights, ChloroScan helps users identify plants, detect potential diseases, understand plant health, and access relevant care recommendations.

The platform integrates custom-trained machine learning models with the **Pl@ntNet API** to improve plant identification through independent predictions and cross-verification. It also provides a dedicated plant disease detection capability, personalized plant collections, and care management features.

From identifying an unknown plant to recognizing potential diseases and discovering appropriate care practices, ChloroScan brings essential plant-care capabilities together in one platform.

---

## Live Demo

| Service | Link |
|---|---|
| **Frontend Application** | [ChloroScan Web App](https://chloroscan-1-ciqc.onrender.com) |
| **Interactive API Documentation** | [API Docs](https://chloroscan-y5cl.onrender.com/docs) |

---

## Features

###  1. AI-Powered Plant Identification

Identify plants by simply uploading an image.

ChloroScan combines custom-trained deep learning models with the Pl@ntNet plant identification API to provide more comprehensive identification results.

**Key capabilities:**

- Identify plants from uploaded images.
- Classify plants into supported categories using a TensorFlow-based category classifier.
- Generate predictions using specialized category-specific models.
- Integrate Pl@ntNet API for external botanical identification.
- Cross-verify predictions from the local model and Pl@ntNet.
- Display scientific names, common names, and confidence scores.
- Present multiple candidate predictions where available.
- Retrieve detailed plant information from the database.
- Discover similar and related plants.

**Plant identification categories include:**

- Fruits
- Flowers
- Vegetables
- Medicinal Plants
- Indoor Plants

**Dual-source identification:**

ChloroScan uses two identification sources:

1. **Custom AI Model:** An internally trained TensorFlow model generates plant predictions.
2. **Pl@ntNet API:** An external plant identification service provides independent botanical predictions.

The backend compares the results using scientific names and identification logic to determine whether the predictions agree.

Depending on the outcome, the application can provide identification and verification information, including:

- Identification status
- Primary identification source
- Verification status
- Local model prediction and confidence
- Pl@ntNet prediction and confidence
- Alternative predictions

This dual-source approach helps improve identification reliability while making prediction uncertainty more transparent.

### 2. AI-Powered Plant Disease Detection

ChloroScan includes a dedicated machine learning-based plant disease detection feature that analyzes uploaded plant images to identify potential disease conditions.

**Key capabilities:**

- Upload plant images for disease analysis.
- Process images through the disease detection model.
- Identify supported disease categories.
- Generate disease predictions and confidence information where available.
- Present the detected condition to help users understand potential plant health issues.
- Support more informed plant-care decisions.

Disease detection is a separate capability from plant identification. While plant identification determines the likely plant species, disease detection focuses on recognizing potential plant health conditions from the uploaded image.

**Note:** Disease predictions depend on the model's supported classes, training data, image quality, and prediction confidence. Results should be treated as AI-assisted guidance rather than a guaranteed medical or agricultural diagnosis.

### 3. Plant Care Assistant

Access useful information to support everyday plant care.

- Explore plant descriptions and botanical information.
- Access watering recommendations.
- Understand sunlight requirements.
- View soil and fertilizer information.
- Explore temperature and humidity requirements.
- Access flowering information where available.
- Discover common diseases and medicinal uses where available.

### 4. User Authentication

- User registration and login.
- Google OAuth integration.
- Secure authentication.
- Protected application features.

### 5. Personalized Plant Collection

- Save identified plants to a personal collection.
- Access saved plant information.
- Organize plant-related information in one place.
- Manage a personalized collection through the application.

### 6. Plant Care Reminders

- Set plant-care reminders.
- Manage scheduled reminders.
- Organize recurring plant-care activities.

### 7. Weather Integration

- Retrieve weather information using the OpenWeather API.
- Provide weather context for plant-care decisions.
- Help users consider environmental conditions when managing their plants.

### 8. Responsive User Interface

- Responsive layouts for desktop, tablet, and mobile.
- Interactive plant identification interface.
- Dedicated sections for plant discovery and disease detection.
- Personalized plant collection and care management.
- Clean, nature-inspired visual design.

---

## How It Works

### Plant Identification Workflow

ChloroScan follows a multi-stage identification process.

1. **Image Upload:** The user uploads a plant image through the frontend.
2. **Category Classification:** A TensorFlow-based classifier estimates the plant category.
3. **Specialized Prediction:** The appropriate category-specific model generates a plant prediction.
4. **External Identification:** The image is processed through the Pl@ntNet API to obtain independent botanical predictions.
5. **Prediction Verification:** The backend compares the local model and Pl@ntNet results using scientific names and verification logic.
6. **Plant Information Retrieval:** Matching plant information is retrieved from the database.
7. **Related Plant Discovery:** Similar and related plant information is prepared.
8. **Results Display:** The frontend presents identification results, confidence scores, verification information, and available plant details.

The application can represent identification outcomes through different verification states instead of automatically treating every prediction as confirmed.

### Plant Disease Detection Workflow

1. **Image Upload:** The user uploads an image of a potentially affected plant.
2. **Image Processing:** The backend receives and prepares the uploaded image for model inference.
3. **Disease Classification:** The disease detection model analyzes the image and predicts a supported disease category.
4. **Prediction Generation:** The model generates the corresponding prediction and confidence information where available.
5. **Results Display:** The frontend displays the disease detection result.

Disease detection operates independently of the dual-source plant identification process.

---

## Technology Stack

### Frontend

| Technology | Purpose |
|---|---|
| React | Component-based user interface |
| Vite | Frontend development and build tooling |
| JavaScript | Application logic |
| Tailwind CSS | Styling and responsive layouts |
| Framer Motion | UI animations and transitions |
| React Router | Client-side navigation |

### Backend

| Technology | Purpose |
|---|---|
| Python | Backend programming language |
| FastAPI | REST API development |
| Uvicorn | ASGI application server |
| SQLAlchemy | Database ORM |
| Pydantic | Data validation and schemas |

### Machine Learning & Image Processing

| Technology | Purpose |
|---|---|
| TensorFlow | Deep learning and plant classification |
| Keras | Model development and inference |
| NumPy | Numerical operations |
| Pillow | Image processing |
| Custom-trained models | Plant category classification, specialized plant prediction, and disease detection |

### External AI & Botanical Services

| Service | Purpose |
|---|---|
| Pl@ntNet API | External plant identification and botanical prediction verification |

### Database & Storage

| Technology | Purpose |
|---|---|
| PostgreSQL | Relational database |
| Neon PostgreSQL | Hosted PostgreSQL database |
| SQLAlchemy | Database interaction |
| Cloudinary | Image storage and management |

### External Integrations

| Service | Purpose |
|---|---|
| OpenWeather API | Weather information |
| Google OAuth | User authentication |
| Pl@ntNet API | Botanical identification |

### Deployment & Development Tools

- Render — Frontend hosting
- Render — Backend hosting
- Git and GitHub — Version control
- VS Code — Development environment

---

## Project Architecture

```text
ChloroScan
│
├── Frontend
│   ├── React + Vite
│   ├── Responsive UI
│   ├── Authentication
│   ├── Plant Identification
│   ├── Disease Detection
│   ├── My Plants
│   ├── Care Assistant
│   └── Care Reminders
│
├── Backend
│   ├── FastAPI
│   │
│   ├── Routes
│   │   ├── Authentication
│   │   ├── Plant Identification
│   │   ├── PlantNet Integration
│   │   ├── Weather
│   │   ├── User Plants
│   │   └── Reminders
│   │
│   ├── Services
│   │   ├── Identification Service
│   │   └── PlantNet Service
│   │
│   └── Machine Learning
│       ├── Category Classifier
│       ├── Fruit Predictor
│       ├── Flower Predictor
│       ├── Vegetable Predictor
│       ├── Medicinal Plant Predictor
│       ├── Indoor Plant Predictor
│       └── Disease Detection Model
│
├── PostgreSQL Database
│
├── Cloudinary Image Storage
│
└── External Services
    ├── Pl@ntNet API
    ├── OpenWeather API
    └── Google OAuth
```

*The architecture diagram represents the major functional components of the application. Exact directory and model filenames may differ from the diagram.*

---

## Getting Started

Follow these steps to run ChloroScan locally.

### Prerequisites

Make sure you have installed:

- Node.js and npm
- Python 3.12
- Git
- PostgreSQL database access
- Required API credentials

### 1. Clone the Repository

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
cd ChloroScan
```

### 2. Set Up the Backend

Create a virtual environment from the project root.

**Windows PowerShell:**

```powershell
python -m venv .venv
.\.venv\Scripts\Activate.ps1
```

Install backend dependencies:

```powershell
pip install -r backend/requirements.txt
```

Create a `.env` file in the location expected by your backend configuration.

Example configuration:

```env
DATABASE_URL=your_postgresql_connection_string

SECRET_KEY=your_secret_key
ALGORITHM=your_jwt_algorithm
ACCESS_TOKEN_EXPIRE_MINUTES=180

OPENWEATHER_API_KEY=your_openweather_api_key

GOOGLE_CLIENT_ID=your_google_client_id

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

PLANTNET_API_KEY=your_plantnet_api_key
```

Replace the placeholder values with your actual credentials.

**Important:** The Pl@ntNet API key must remain on the backend. Never expose it in frontend code or commit it to GitHub.

Start the backend from the project root:

```powershell
uvicorn backend.main:app --reload
```

The backend should be available at:

```text
http://127.0.0.1:8000
```

Interactive API documentation:

```text
http://127.0.0.1:8000/docs
```

### 3. Set Up the Frontend

Open a separate terminal:

```powershell
cd frontend
npm install
```

Configure the frontend API base URL to point to your locally running backend.

Start the development server:

```powershell
npm run dev
```

Open the local URL displayed by Vite.

---

## Environment Variables

The following environment variables are used to configure the application and its external services.

| Variable | Purpose |
|---|---|
| `DATABASE_URL` | PostgreSQL database connection |
| `SECRET_KEY` | Authentication token signing |
| `ALGORITHM` | JWT signing algorithm |
| `ACCESS_TOKEN_EXPIRE_MINUTES` | Access-token lifetime |
| `OPENWEATHER_API_KEY` | Weather integration |
| `GOOGLE_CLIENT_ID` | Google OAuth configuration |
| `CLOUDINARY_CLOUD_NAME` | Cloudinary cloud configuration |
| `CLOUDINARY_API_KEY` | Cloudinary authentication |
| `CLOUDINARY_API_SECRET` | Cloudinary authentication |
| `PLANTNET_API_KEY` | Pl@ntNet plant identification API |

Some configuration values may be optional depending on the features being used.

Configure production environment variables separately through the deployment platform.

Never publish actual API keys, database credentials, or authentication secrets.

---

## Deployment

ChloroScan uses Render for frontend and backend deployment.

### Frontend Deployment — Render

1. Connect the GitHub repository to Render.
2. Configure the frontend project directory.
3. Set the appropriate build command:

```bash
npm install && npm run build
```

4. Configure the publish directory:

```text
dist
```

5. Configure the frontend API base URL to point to the deployed backend.
6. Deploy the frontend application.

**Live Frontend:**  
https://chloroscan-1-ciqc.onrender.com

### Backend Deployment — Render

1. Create a new Web Service on Render.
2. Connect the GitHub repository.
3. Configure the backend root directory according to the repository structure.
4. Install the dependencies from the backend requirements file.
5. Configure the backend start command.

If the repository root is used:

```bash
uvicorn backend.main:app --host 0.0.0.0 --port $PORT
```

If the backend directory itself is used as the service root, adjust the import path accordingly.

6. Add the required environment variables in Render.
7. Configure CORS to allow the deployed frontend origin.
8. Ensure the machine learning model files and dependencies are available to the deployed service.
9. Deploy the backend and verify the API documentation.

**Live Backend:**  
https://chloroscan-y5cl.onrender.com

**API Documentation:**  
https://chloroscan-y5cl.onrender.com/docs

### Pl@ntNet Configuration

The Pl@ntNet integration requires a valid API key.

- Obtain the API credentials from the Pl@ntNet developer platform.
- Add the key as `PLANTNET_API_KEY` in Render's backend environment variables.
- Keep the key private and server-side.
- Monitor API usage and request limits.

---

## Security & Reliability

ChloroScan follows several important security practices:

- Keep `.env` files out of version control.
- Never expose API credentials in frontend code.
- Protect authentication and user-specific routes.
- Configure CORS to allow only authorized frontend origins.
- Validate uploaded images before processing.
- Handle external API failures gracefully.
- Avoid treating uncertain AI predictions as confirmed results.
- Keep database credentials and JWT signing keys private.

**AI prediction disclaimer:** Plant identification and disease detection are machine learning-assisted features. Their accuracy depends on image quality, supported categories, training data, and external service availability. Results should not replace expert botanical or agricultural assessment.

---

## Project Goals

ChloroScan aims to combine artificial intelligence and connected web technologies to make plant identification and plant health monitoring more accessible.

The project focuses on:

- Simplifying plant identification through image recognition.
- Combining custom-trained models with external botanical identification services.
- Improving identification reliability through independent prediction verification.
- Supporting early awareness of potential plant diseases.
- Making plant-care information easier to access.
- Encouraging smarter and more informed gardening practices.

---

## Future Improvements

Potential future enhancements include:

- Expanding the supported plant species and disease categories.
- Improving model accuracy and prediction confidence.
- Enhancing disease identification and plant health recommendations.
- Adding more personalized plant-care insights.
- Improving image processing and model inference performance.
- Expanding environmental and weather-based recommendations.
- Adding more advanced plant monitoring capabilities.

---

## Contributing

Contributions, suggestions, and feedback are welcome!

1. Fork the repository.
2. Create a new feature branch.
3. Implement your changes.
4. Commit your changes with a meaningful message.
5. Push the branch to your fork.
6. Open a pull request describing your improvements.

Please avoid committing credentials, private configuration files, or sensitive user information.

---

## 📄 License

Choose and add an appropriate open-source license before distributing this project as open source.

If no license has been added, all rights remain reserved by default.

---

## ChloroScan

**Identify plants. Detect diseases. Discover nature. Care smarter.**
