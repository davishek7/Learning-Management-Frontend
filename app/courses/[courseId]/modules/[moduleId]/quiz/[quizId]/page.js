import QuizPage from "@/components/QuizPage";
import React from "react";

export default async function QuizDetails({ params }) {
  const { courseId, moduleId, quizId } = await params;
  const res = await fetch(
    `http://127.0.0.1:8000/api/courses/${courseId}/modules/${moduleId}/quiz/${quizId}/`,
    {
      cache: "no-store"
    }
  );
  const quiz = await res.json();

  return (
    <QuizPage quiz={quiz} />
  );
}
