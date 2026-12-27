
# 👗 StyleSense AI – Intelligent Personal Fashion Stylist

An AI-powered fashion recommendation platform that helps users analyze their outfits, understand dominant clothing colors, and receive personalized styling recommendations based on occasion, style preferences, and season.

## 🌐 Live Demo

**[Visit StyleSense AI](https://style-sense-ai-lyart.vercel.app/)**

## 📌 Project Overview

StyleSense AI is a full-stack fashion technology application designed to make personal styling easier and smarter.

Users can upload outfit images, analyze dominant colors, and receive personalized fashion recommendations. The platform also provides wardrobe management features, allowing users to save outfits, mark favorites, and maintain their outfit analysis history.

## ✨ Key Features

### 1. AI Outfit Analysis
- Upload outfit images for analysis.
- Detect dominant colors from uploaded images.
- Identify image details.
- Generate personalized outfit recommendations.

### 2. Personalized Styling
- Select occasions such as Casual, Party, and other events.
- Choose preferred fashion styles.
- Select seasons for relevant recommendations.

### 3. Outfit Compatibility & Recommendations
- Receive outfit recommendations based on detected colors and user preferences.
- Get outfit compatibility insights.

### 4. Personal Wardrobe
- Save analyzed outfits.
- View saved outfits in one place.
- Organize personal fashion collections.

### 5. Favorites Management
- Mark outfits as favorites.
- Remove outfits from favorites.
- Delete saved outfits.

### 6. Analysis History
- Access previously analyzed outfits.
- Keep track of past styling results.

### 7. User Authentication
- User registration and login.
- JWT-based authentication.
- Protected outfit management features.

## 🛠️ Tech Stack

### Frontend
- React.js
- Vite
- JavaScript
- CSS
- Axios
- Lucide React
- Framer Motion

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- REST APIs

### ML / Image Processing Service
- Python
- FastAPI
- Pillow
- Image Processing
- Dominant Color Detection
- Rule-Based Recommendation Engine

### Deployment & Tools
- Vercel – Frontend Hosting
- Render – Backend and ML Service Hosting
- MongoDB Atlas – Cloud Database
- Git & GitHub – Version Control
- VS Code – Development Environment

## 🏗️ System Architecture

The application uses a modular architecture with three main services:

1. **React Frontend:** Provides the user interface and communicates with the backend and ML service.
2. **Node.js Backend:** Handles authentication, user requests, and outfit data management using MongoDB.
3. **Python FastAPI ML Service:** Processes uploaded outfit images, detects dominant colors, and generates recommendations.

### Application Workflow

User → React Frontend → Image Upload → FastAPI Image Processing → Color Detection → Recommendation Engine → Results Display

User Authentication and wardrobe operations are handled separately through the Express.js backend and MongoDB database.

## 📂 Project Structure

```text
StyleSense-AI/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── package.json
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.jsx
│   └── package.json
│
├── ml-service/
│   ├── app/
│   │   ├── main.py
│   │   ├── image_utils.py
│   │   ├── clothing_detector.py
│   │   └── recommendation_engine.py
│   └── requirements.txt
│
└── README.md
```

## 🚀 Local Installation & Setup

### Prerequisites

- Node.js and npm
- Python 3.10+
- MongoDB Atlas account or local MongoDB
- Git

### 1. Clone the Repository

```bash
git clone https://github.com/mansishete14/StyleSense-AI.git

cd StyleSense-AI
```

### 2. Setup Backend

```bash
cd backend

npm install
```

Create a `.env` file inside the backend folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secure_jwt_secret
NODE_ENV=development
```

Start the backend:

```bash
npm start
```

### 3. Setup Frontend

Open another terminal:

```bash
cd frontend

npm install

npm run dev
```

### 4. Setup ML Service

Open another terminal:

```bash
cd ml-service

python -m venv venv
```

Activate virtual environment:

**Windows:**
```powershell
venv\Scripts\activate
```

Install dependencies:

```bash
pip install -r requirements.txt
```

Start the ML service:

```bash
uvicorn app.main:app --reload --port 8000
```

## 🔗 Deployment Links

| Component | Platform | Link |
|---|---|---|
| Frontend | Vercel | [Live Website](https://style-sense-ai-lyart.vercel.app/) |
| Backend | Render | [Backend Service](https://stylesense-ai-1-45lu.onrender.com/) |
| ML Service | Render | [ML Service](https://stylesense-ai-ml.onrender.com/) |
| Source Code | GitHub | [Repository](https://github.com/mansishete14/StyleSense-AI) |

## 🔬 Current AI Implementation

The current recommendation pipeline uses:
- Image processing.
- Dominant color extraction.
- Color name identification.
- Rule-based fashion recommendation logic.

**FashionCLIP:** Currently experimental in Google Colab and not integrated into the deployed application.

## 🔮 Future Enhancements

- Integrate a trained FashionCLIP model for advanced fashion understanding.
- Improve outfit compatibility scoring.
- Add clothing category and pattern recognition.
- Introduce personalized AI styling suggestions.
- Integrate fashion product discovery and shopping links.
- Enhance recommendations using user preferences and feedback.

## 👩‍💻 Author

**Mansi Shete**

B.Tech – Computer Engineering

GitHub: [@mansishete14](https://github.com/mansishete14)

LinkedIn: [Mansi Shete](https://www.linkedin.com/in/mansi-shete-b191a3384/)

---

⭐ If you find this project interesting, consider giving it a star!

**StyleSense AI – Your Personal Fashion Stylist.**
