import { useState } from "react";

import {Result} from "./Result";
import { predictUser } from "../service/api";

export const Form=()=> {
  const [formData, setFormData] = useState({
    age: "",
    monthly_income: "",
    website_visits: "",
    time_spent_minutes: "",
    is_student: "No",

  });

  const [prediction, setPrediction] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      const response = await predictUser(formData);
      setPrediction(response.data.prediction);
    } catch (error) {
      console.error(error);
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-linear-to-br from-blue-100 to-indigo-200 flex items-center justify-center p-2">
      <div className="bg-white shadow-2xl rounded-2xl p-8 w-full max-w-lg">
        <h2 className="text-2xl font-bold text-center text-indigo-600 mb-6">
          Purchase Prediction
        </h2>

        <form onSubmit={handleSubmit} className="space-y-2">

          {/* Numeric Inputs */}
          {[
            { name: "age", placeholder: "Enter your age" },
            { name: "monthly_income", placeholder: "enter your Monthly Income" },
            { name: "website_visits", placeholder: "enter users number of Website Visits" },
            { name: "time_spent_minutes", placeholder: "Enter your Time Spent (minutes)" },
           
          ].map((field) => (<>
            <label htmlFor={field.name} className="font-semibold">{field.name.toUpperCase()}</label>
            <input
              key={field.name}
              type="number"
              name={field.name}
              placeholder={field.placeholder}
              onChange={handleChange}
              required
              className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400 outline-none"
              />
              </>
          ))}

          {/* Dropdowns */}
          <label htmlFor="is_student" className="font-semibold">{("Are You Student").toUpperCase()} </label>
          <select
            name="is_student"
            onChange={handleChange}
            className="w-full p-3 border rounded-lg focus:ring-2 focus:ring-indigo-400"
          >
            <option>No</option>
            <option>Yes</option>
          </select>        
          <button
            type="submit"
            className="w-full bg-indigo-600 text-white p-3 rounded-lg hover:bg-indigo-700 transition duration-300 font-semibold"
          >
            {loading ? "Predicting..." : "Predict"}
          </button>
        </form>

        {prediction !== null && (
          <Result prediction={prediction} />
        )}
      </div>
    </div>
  );
}