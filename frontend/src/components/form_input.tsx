"use client";
import { useState } from "react";

type EmployeeInput = {
  Age: number;
  BusinessTravel: string;
  Department: string;
  DistanceFromHome: number;
  EnvironmentSatisfaction: number;
  JobRole: string;
  MaritalStatus: string;
  MonthlyIncome: number;
  NumCompaniesWorked: number;
  OverTime: string;
  TotalWorkingYears: number;
  WorkLifeBalance: number;
  YearsAtCompany: number;
};

const businessTravelOptions = [
  "Travel_Rarely",
  "Travel_Frequently",
  "Non-Travel",
];
const departmentOptions = [
  "Sales",
  "Research & Development",
  "Human Resources",
];
const jobRoleOptions = [
  "Sales Executive",
  "Research Scientist",
  "Laboratory Technician",
  "Manufacturing Director",
  "Healthcare Representative",
  "Manager",
  "Research Director",
  "Sales Representative",
];
const maritalStatusOptions = ["Single", "Married", "Divorced"];
const overtimeOptions = ["Yes", "No"];

const satisfactionOptions = [1, 2, 3, 4];
const numericOptions = Array.from({ length: 11 }, (_, i) => i + 1);

export default function FormInput() {
  const [formData, setFormData] = useState<EmployeeInput>({
    Age: 25,
    BusinessTravel: "Travel_Rarely",
    Department: "Sales",
    DistanceFromHome: 5,
    EnvironmentSatisfaction: 3,
    JobRole: "Sales Executive",
    MaritalStatus: "Single",
    MonthlyIncome: 3000,
    NumCompaniesWorked: 1,
    OverTime: "No",
    TotalWorkingYears: 3,
    WorkLifeBalance: 3,
    YearsAtCompany: 2,
  });

  const [result, setResult] = useState<null | {
    prediction: string;
    message: string;
    confidence: string;
  }>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: e.target.type === "number" ? Number(value) : value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch(
        `${process.env.NEXT_PUBLIC_API_URL}/attrition_prediction`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        }
      );
      const data = await res.json();
      if (data.status === "success") {
        setResult({
          prediction: data.prediction,
          message: data.message,
          confidence: data.confidence,
        });
      } else {
        alert("Error: " + data.message);
      }
    } catch (err) {
      console.error(err);
      alert("API call failed.");
    }
  };
  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center p-4 sm:p-6 lg:p-8 text-gray-100">
      <div className="w-full max-w-3xl  p-8 sm:p-10 lg:p-12 ">
        <h1 className="text-4xl font-light text-teal-100 mb-10 text-center tracking-wider">
          Employee Attrition Predictor
        </h1>

        <form
          className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6"
          onSubmit={handleSubmit}
        >
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300">Age</label>
            <input
              type="number"
              name="Age"
              value={formData.Age}
              onChange={handleChange}
              className="w-full border border-gray-600 bg-gray-700 text-gray-50 p-2.5 rounded-lg "
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300">
              Distance From Home
            </label>
            <input
              type="number"
              name="DistanceFromHome"
              value={formData.DistanceFromHome}
              onChange={handleChange}
              className="w-full border border-gray-600 bg-gray-700 text-gray-50 p-2.5 rounded-lg "
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300">
              Monthly Income
            </label>
            <input
              type="number"
              name="MonthlyIncome"
              value={formData.MonthlyIncome}
              onChange={handleChange}
              className="w-full border border-gray-600 bg-gray-700 text-gray-50 p-2.5 rounded-lg "
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300">
              Num Companies Worked
            </label>
            <input
              type="number"
              name="NumCompaniesWorked"
              value={formData.NumCompaniesWorked}
              onChange={handleChange}
              className="w-full border border-gray-600 bg-gray-700 text-gray-50 p-2.5 rounded-lg "
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300">
              Total Working Years
            </label>
            <input
              type="number"
              name="TotalWorkingYears"
              value={formData.TotalWorkingYears}
              onChange={handleChange}
              className="w-full border border-gray-600 bg-gray-700 text-gray-50 p-2.5 rounded-lg "
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300">
              Years At Company
            </label>
            <input
              type="number"
              name="YearsAtCompany"
              value={formData.YearsAtCompany}
              onChange={handleChange}
              className="w-full border border-gray-600 bg-gray-700 text-gray-50 p-2.5 rounded-lg "
            />
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300">
              Business Travel
            </label>
            <select
              name="BusinessTravel"
              value={formData.BusinessTravel}
              onChange={handleChange}
              className="w-full border border-gray-600 bg-gray-700 text-gray-50 p-2.5 rounded-lg "
            >
              <option value="" disabled>
                Select travel frequency
              </option>
              {businessTravelOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300">
              Department
            </label>
            <select
              name="Department"
              value={formData.Department}
              onChange={handleChange}
              className="w-full border border-gray-600 bg-gray-700 text-gray-50 p-2.5 rounded-lg "
            >
              <option value="" disabled>
                Select department
              </option>
              {departmentOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300">
              Job Role
            </label>
            <select
              name="JobRole"
              value={formData.JobRole}
              onChange={handleChange}
              className="w-full border border-gray-600 bg-gray-700 text-gray-50 p-2.5 rounded-lg "
            >
              <option value="" disabled>
                Select job role
              </option>
              {jobRoleOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300">
              Marital Status
            </label>
            <select
              name="MaritalStatus"
              value={formData.MaritalStatus}
              onChange={handleChange}
              className="w-full border border-gray-600 bg-gray-700 text-gray-50 p-2.5 rounded-lg "
            >
              <option value="" disabled>
                Select status
              </option>
              {maritalStatusOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300">
              OverTime
            </label>
            <select
              name="OverTime"
              value={formData.OverTime}
              onChange={handleChange}
              className="w-full border border-gray-600 bg-gray-700 text-gray-50 p-2.5 rounded-lg "
            >
              <option value="" disabled>
                Select option
              </option>
              {overtimeOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300">
              Environment Satisfaction
            </label>
            <select
              name="EnvironmentSatisfaction"
              value={formData.EnvironmentSatisfaction}
              onChange={handleChange}
              className="w-full border border-gray-600 bg-gray-700 text-gray-50 p-2.5 rounded-lg "
            >
              <option value="" disabled>
                Select satisfaction level
              </option>
              {satisfactionOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-sm font-medium text-gray-300">
              Work Life Balance
            </label>
            <select
              name="WorkLifeBalance"
              value={formData.WorkLifeBalance}
              onChange={handleChange}
              className="w-full border border-gray-600 bg-gray-700 text-gray-50 p-2.5 rounded-lg "
            >
              <option value="" disabled>
                Select balance level
              </option>
              {satisfactionOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div className="md:col-span-2 pt-4"></div>
        </form>

        <button
          onClick={handleSubmit}
          className="w-full bg-teal-400 text-gray-900 font-extrabold py-3.5 px-4 rounded-xl shadow-lg "
        >
          Predict Attrition
        </button>

        {result && (
          <div
            className={`mt-10 p-6 rounded-lg ${
              result.message.includes("Yes")
                ? "bg-red-900 border-l-4 border-red-500 text-red-200"
                : "bg-green-900 border-l-4 border-green-500 text-green-200"
            } shadow-xl`}
          >
            <h2 className="font-bold text-xl mb-2 flex items-center text-gray-100">
              Prediction Outcome
            </h2>
            <p className="mb-1 text-lg font-medium">{result.message}</p>
            <p className="text-sm">
              Confidence Level:{" "}
              <span className="font-mono font-bold">{result.confidence}</span>
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
