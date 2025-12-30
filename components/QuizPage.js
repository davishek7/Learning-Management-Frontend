"use client";
import { useState } from "react";

export default function QuizPage({ quiz }) {
  const [answers, setAnswers] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [result, setResult] = useState(null);

  const handleSelect = (questionId, optionId) => {
    setAnswers((prev) => ({ ...prev, [questionId]: optionId }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const payload = {
      answers: Object.entries(answers).map(([question, selected_option]) => ({
        question,
        selected_option,
      })),
    };

    try {
      setSubmitting(true);
      const res = await fetch(
        `http://127.0.0.1:8000/api/courses/quiz/${quiz.id}/submit`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization:
              "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzYwNzU5NzcyLCJpYXQiOjE3NjA3NTYxNzIsImp0aSI6Ijc2YzQ2OWQ4ZmEwZjRjYTdhZmVkMWQyZGMyMTNkZDcxIiwidXNlcl9pZCI6IjIyZDMzM2JlLTRkZTgtNGZmMS1iODg1LWU2Y2U4MWJiZjY4OCJ9.ROz3ISDcMSYsEsqi_6EWhJevOOzXFHpDJc3uDiqknXI", // use from context or cookies if needed
          },
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) throw new Error("Submission failed");
      const data = await res.json();
      setResult(data);
    } catch (error) {
      console.error(error);
      alert("Error submitting quiz!");
    } finally {
      setSubmitting(false);
    }
  };
  return (
    <section id="quiz-details-page" className="page-section">
      <div className="bg-white rounded-3 shadow p-4 p-md-5">
        <div className="d-flex justify-content-between align-items-start mb-4">
          <h1 id="detail-title" className="fw-bold text-dark">
            {quiz.title}
          </h1>
          <span
            id="detail-category"
            className="badge text-bg-primary fs-6 py-1 px-2 rounded-pill"
          ></span>
        </div>
        <form onSubmit={handleSubmit}>
          <ol className="list-group list-group-numbered">
            {quiz.questions.map((question) => (
              <li className="list-group-item" key={question.id}>
                <strong>{question.title}</strong>
                {question.options.map((option) => (
                  <div className="form-check" key={option.id}>
                    <input
                      className="form-check-input"
                      type="radio"
                      value={option.id}
                      checked={answers[question.id] === option.id}
                      name={`question-${question.id}`}
                      id={`option-${option.id}`}
                      onChange={() => handleSelect(question.id, option.id)}
                    />
                    <label
                      className="form-check-label"
                      htmlFor={`option-${option.id}`}
                    >
                      {option.title}
                    </label>
                  </div>
                ))}
              </li>
            ))}
          </ol>
          {result ? (
            <div
              className={`alert alert-${
                result.passed ? "success" : "danger"
              } mt-4`}
            >
              Quiz submitted successfully!
              <br />
              Your score: <strong>{result.score} %</strong>
            </div>
          ) : (
            <button
              type="submit"
              className="btn btn-outline-primary mt-4 w-100"
              disabled={submitting}
            >
              {submitting ? "Submitting..." : "Submit Quiz"}
            </button>
          )}
        </form>
      </div>
    </section>
  );
}
