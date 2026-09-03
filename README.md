# Employee Attrition Prediction

A full-stack machine learning web application that predicts whether an employee is likely to leave an organization based on their workplace and personal attributes.

##  Features

* Employee attrition prediction
* Machine learning model with preprocessing pipeline
* FastAPI backend for model inference
* Next.js frontend with a responsive interface
* Prediction confidence score

##  Tech Stack

**Frontend:** Next.js, React, TypeScript, Tailwind CSS
**Backend:** Python, FastAPI, Pandas, NumPy, Scikit-learn
**ML:** Classification model and preprocessing pipeline

##  Project Structure

```text
Attrition-Prediction/
├── backend/     # FastAPI API & ML model
└── frontend/    # Next.js web interface
```

##  Setup

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn src.main:app --reload
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

## 🎯 Purpose

This project demonstrates how a trained machine learning model can be integrated into a real-world web application using a Python API and modern frontend technologies.
