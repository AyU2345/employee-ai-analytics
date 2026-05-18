import { useState } from "react";
import API from "../services/api";

function AIRecommendation() {

  const [result, setResult] = useState("");

  const getAI = async () => {

    try {

      const employee = {
        name: "Aman Verma",
        performanceScore: 95,
        skills: [
          "React",
          "Node.js",
          "MongoDB",
        ],
        experience: 5,
      };

      const res = await API.post(
        "/ai/recommend",
        {
          employee,
        }
      );

      setResult(res.data);

    } catch (error) {

      setResult(
        "AI Recommendation Error"
      );

    }
  };

  return (
    <div className="ai-box">

      <h2 className="section-title">
        AI Recommendation System
      </h2>

      <button onClick={getAI}>
        Generate AI Recommendation
      </button>

      {result && (

        <div className="ai-result">
          {result}
        </div>

      )}

    </div>
  );
}

export default AIRecommendation;