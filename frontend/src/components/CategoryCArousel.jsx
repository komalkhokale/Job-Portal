import React from "react";

import { Button } from "./ui/button";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { setSearchedQuery } from "@/redux/jobSlice";

const category = [
  "🤖 AI Engineer",
  "🧠 Machine Learning Engineer",
  "📊 Data Scientist",
  "💻 Full Stack Developer",
  "⚛️ Frontend Developer (React/Next.js)",
  "🖥 Backend Developer (Node.js)",
  "🚀 DevOps Engineer",
  "☁️ Cloud Engineer (AWS/Azure/GCP)",
  "🛡 Cybersecurity Analyst",
  "⛓ Blockchain Developer",
  "🎯 AR/VR Developer",
  "📱 Mobile App Developer (Flutter/React Native)",
  "🎨 UI/UX Designer",
  "📋 Product Manager",
  "✍️ Prompt Engineer",
  "🔄 MLOps Engineer",
  "🗄 Data Engineer",
  "🎮 Game Developer (Unity/Unreal)",
  "⚙️ Automation Engineer",
  "✨ Generative AI Developer",
];

const CategoryCArousel = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const searchJobHandler = (query) => {
    dispatch(setSearchedQuery(query));
    navigate("/browse");
  };

  return (
    <div>
      <div className="w-full max-w-6xl mx-auto my-20 flex flex-wrap gap-4 justify-center">
        {category.map((cat, index) => {
          // Random tilt aur scale ke liye
          const rotation = (Math.random() * 8 - 4).toFixed(2); // -4deg se +4deg
          const scale = (Math.random() * 0.1 + 0.95).toFixed(2); // 0.95x se 1.05x

          return (
            <Button
              key={index}
              onClick={() =>searchJobHandler(cat)}
              variant="outline"
              className="rounded-md px-4 py-2 font-medium transition-all duration-300 hover:rotate-0 hover:scale-105 hover:shadow-xl"
              style={{
                transform: `rotate(${rotation}deg) scale(${scale})`,
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
              }}
            >
              {cat}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default CategoryCArousel;
