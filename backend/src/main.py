import os
import pickle
import pandas as pd
import numpy as np
from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from dotenv import load_dotenv

load_dotenv()
frontend_url = os.getenv("FRONTEND_URL", "*")

app = FastAPI(title="Employee Attrition Prediction API", version="1.0.0")

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        frontend_url,
    ],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


class EmployeeInput(BaseModel):
    Age: int
    BusinessTravel: str
    Department: str
    DistanceFromHome: int
    EnvironmentSatisfaction: int
    JobRole: str
    MaritalStatus: str
    MonthlyIncome: int
    NumCompaniesWorked: int
    OverTime: str
    TotalWorkingYears: int
    WorkLifeBalance: int
    YearsAtCompany: int


def preprocess_input(data: EmployeeInput) -> np.ndarray:
    try:
        processed = np.array(
            [
                [
                    data.Age,
                    data.BusinessTravel,
                    data.Department,
                    data.DistanceFromHome,
                    data.EnvironmentSatisfaction,
                    data.JobRole,
                    data.MaritalStatus,
                    data.MonthlyIncome,
                    data.NumCompaniesWorked,
                    data.OverTime,
                    data.TotalWorkingYears,
                    data.WorkLifeBalance,
                    data.YearsAtCompany,
                ]
            ]
        )
        print({"processed": processed[0]})
        return processed
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Preprocessing error: {str(e)}")


try:
    with open("src/ml_model/preprocessor.sav", "rb") as f:
        preprocessor = pickle.load(f)

    with open("src/ml_model/attrition_model.sav", "rb") as f:
        model = pickle.load(f)

except Exception as e:
    raise RuntimeError(f"Failed to load model or preprocessor: {str(e)}")


@app.get("/")
def root():
    return {"message": "Employee Attrition Prediction API is running 🚀"}


@app.post("/attrition_prediction")
def attrition_prediction(input_data: EmployeeInput):
    processed_data = preprocess_input(input_data)

    df = pd.DataFrame(
        processed_data,
        columns=[
            "Age",
            "BusinessTravel",
            "Department",
            "DistanceFromHome",
            "EnvironmentSatisfaction",
            "JobRole",
            "MaritalStatus",
            "MonthlyIncome",
            "NumCompaniesWorked",
            "OverTime",
            "TotalWorkingYears",
            "WorkLifeBalance",
            "YearsAtCompany",
        ],
    )

    transformed = preprocessor.transform(df)

    prediction = model.predict(transformed)
    prediction_value = prediction[0]
    label = prediction_value
    print(label)

    print(prediction)

    try:
        probability = model.predict_proba(transformed)[0]
        confidence = round(float(max(probability)) * 100, 2)
    except AttributeError:
        confidence = None

    if label == "Yes":
        message = f"Yes, the employee is likely to leave."
    else:
        message = f"No, the employee is likely to stay."

    return {
        "status": "success",
        "prediction": label,
        "message": message,
        "confidence": f"{confidence:.2f}%" if confidence else None,
    }
