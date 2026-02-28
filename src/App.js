import React, { useState } from "react";

function App() {
    const [loading, setLoading] = useState(false);

  const questions = [
    {
      id: 1,
      text: "How do you store leftovers?",
      category: "waste",
      options: [
        { text: "Glass or steel containers", score: 1 },
        { text: "Plastic", score: 0 },
        { text: "Leave uncovered", score: 0 },
      ],
    },
    {
      id: 2,
      text: "Do you compost?",
      category: "waste",
      options: [
        { text: "Yes", score: 1 },
        { text: "Sometimes", score: 0 },
        { text: "No", score: 0 },
      ],
    },
    {
      id: 3,
      text: "Cleaning products?",
      category: "cleaning",
      options: [
        { text: "Natural", score: 1 },
        { text: "Regular", score: 0 },
      ],
    },
    {
      id: 4,
      text: "Do you plan meals?",
      category: "planning",
      options: [
        { text: "Yes", score: 1 },
        { text: "No", score: 0 },
      ],
    },
    {
      id: 5,
      text: "Plastic usage?",
      category: "plastic",
      options: [
        { text: "Low", score: 1 },
        { text: "High", score: 0 },
      ],
    },
  ];

  const [answers, setAnswers] = useState({});
  const [step, setStep] = useState("quiz");
  const [email, setEmail] = useState("");
  const [result, setResult] = useState("");
  const [currentQ, setCurrentQ] = useState(0);

  const handleAnswer = (qId, value) => {
    setAnswers({ ...answers, [qId]: value });
  };

  const calculateResult = () => {
    let categories = {
      waste: 0,
      cleaning: 0,
      planning: 0,
      plastic: 0,
    };

    questions.forEach((q) => {
      if (answers[q.id] !== undefined) {
        categories[q.category] += answers[q.id];
      }
    });

    let weakest = Object.keys(categories).reduce((a, b) =>
      categories[a] < categories[b] ? a : b
    );

    setResult(weakest);
    setStep("result");
  };

   const handleSubmit = async () => {
  console.log("Submit clicked");

  if (!email) {
    alert("Please enter your email");
    return;
  }

  setLoading(true);

  try {
    const response = await fetch("https://earthlyours-api.onrender.com/subscribe", {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        email,
        weakArea: result,
      }),
    });

    const data = await response.json();
    console.log("Response:", data);

    if (data.success) {
      alert("✅ Your eco plan is on the way! Check your email 🌱");
    } else {
      alert("Something went wrong. Please try again.");
    }

  } catch (error) {
    console.error("Error:", error);
    alert("Server error. Please try again.");
  } finally {
    setLoading(false); // ✅ always runs
  }
};

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#f0fff4",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        padding: "20px",
      }}
    >
      <div
        style={{
          maxWidth: "600px",
          width: "100%",
          background: "#ffffff",
          padding: "30px",
          borderRadius: "16px",
          boxShadow: "0 6px 12px rgba(0,0,0,0.1)",
          border: "2px solid #4caf50",
        }}
      >
        {/* QUIZ */}
        {step === "quiz" && (
          <>
            <h2 style={{ color: "#2e7d32" }}>
              🌿 Sustainable Kitchen Quiz
            </h2>
            {/* Progress Bar */}
<div
  style={{
    height: "6px",
    background: "#e0e0e0",
    borderRadius: "10px",
    marginBottom: "15px",
    overflow: "hidden",
  }}
>
  <div
    style={{
      width: `${((currentQ + 1) / questions.length) * 100}%`,
      height: "100%",
      background: "#4caf50",
      transition: "width 0.3s ease",
    }}
  ></div>
</div>

            <p style={{ marginBottom: "10px" }}>
              Question {currentQ + 1} of {questions.length}
            </p>

            <div style={{ marginBottom: "20px" }}>
              <p style={{ fontWeight: "bold" }}>
                {questions[currentQ].text}
              </p>

              {questions[currentQ].options.map((opt, i) => (
                <label
                  key={i}
                  style={{ display: "block", margin: "6px 0" }}
                >
                  <input
                    type="radio"
                    name={currentQ}
                    onChange={() =>
                      handleAnswer(questions[currentQ].id, opt.score)
                    }
                  />{" "}
                  {opt.text}
                </label>
              ))}
            </div>

            <button
              onClick={() => {
                if (
                  answers[questions[currentQ].id] === undefined
                ) {
                  alert("Please select an option");
                  return;
                }

                if (currentQ < questions.length - 1) {
                  setCurrentQ(currentQ + 1);
                } else {
                  calculateResult();
                }
              }}
              style={{
                background: "#388e3c",
                color: "white",
                padding: "12px",
                border: "none",
                borderRadius: "8px",
                width: "100%",
                cursor: "pointer",
              }}
            >
              {currentQ === questions.length - 1
                ? "See My Result"
                : "Next"}
            </button>
          </>
        )}

        {/* RESULT */}
        {step === "result" && (
          <>
            <h2 style={{ color: "#2e7d32" }}>
              Your Weak Area:{" "}
              {result === "plastic"
                ? "Plastic Usage"
                : result === "waste"
                ? "Food Waste"
                : result}
            </h2>

            <p>Here’s how you can improve 👇</p>

            {result === "plastic" && (
              <ul>
                <li>Switch to steel containers</li>
                <li>Avoid cling film</li>
                <li>Carry cloth bags</li>
              </ul>
            )}

            {result === "waste" && (
              <ul>
                <li>Start composting</li>
                <li>Store leftovers properly</li>
                <li>Plan meals</li>
              </ul>
            )}

            {result === "planning" && (
              <ul>
                <li>Plan meals weekly</li>
                <li>Check pantry before shopping</li>
                <li>Avoid impulse buying</li>
              </ul>
            )}

            {result === "cleaning" && (
              <ul>
                <li>Use vinegar-based cleaners</li>
                <li>Avoid harsh chemicals</li>
                <li>Switch to eco-friendly brands</li>
              </ul>
            )}

            <button
              onClick={() => setStep("email")}
              style={{
                background: "#f57c00",
                color: "white",
                padding: "12px",
                border: "none",
                borderRadius: "8px",
                width: "100%",
                cursor: "pointer",
                marginTop: "10px",
              }}
            >
              Get Full 7-Day Kitchen Reset
            </button>
          </>
        )}

        {/* EMAIL */}
        {step === "email" && (
          <>
            <h3>Get your full 7-Day Kitchen Reset Plan</h3>

            <input
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              style={{
                padding: "10px",
                width: "100%",
                marginBottom: "10px",
                borderRadius: "6px",
                border: "1px solid #ccc",
              }}
            />

            <button
  onClick={handleSubmit}
  disabled={loading}
  style={{
  background: loading ? "#999" : "#388e3c",
  color: "white",
  padding: "12px",
  border: "none",
  borderRadius: "8px",
  width: "100%",
  cursor: loading ? "not-allowed" : "pointer",
  opacity: loading ? 0.7 : 1,
  transition: "all 0.3s ease"
}}
>
  {loading ? "Sending..." : "Send My Plan"}
</button>
          </>
        )}
      </div>
    </div>
  );
}

export default App;