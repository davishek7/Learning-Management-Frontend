import React from "react";
import Link from "next/link";

export default async function LessonDetails({ params }) {
  const {courseId, moduleId, lessonId} = await params
  const res = await fetch(`http://127.0.0.1:8000/api/courses/${courseId}/modules/${moduleId}/lessons/${lessonId}/`, {
    headers: {
      "Content-Type": "application/json"
    },
    cache: "no-store"
  })
  const lesson = await res.json()

  return (
    <section id="quiz-details-page" className="page-section">
      <div className="bg-white rounded-3 shadow p-4 p-md-5">
        <div className="d-flex justify-content-between align-items-start mb-4">
          <h3 id="detail-title" className="fw-bold text-dark">
            {lesson.title}
          </h3>
        </div>
        <div>
          {lesson.content}
        </div>
        <div className="d-flex justify-content-around">
          {lesson.prev_lesson ?
          <Link href={`/courses/${courseId}/modules/${moduleId}/lessons/${lesson.prev_lesson}`}
            type="button"
            className="btn btn-primary"
          >
            Prev
          </Link> : <button className="btn btn-secondary" disabled>Prev</button>}

          {lesson.next_lesson ?
          <Link href={`/courses/${courseId}/modules/${moduleId}/lessons/${lesson.next_lesson}`}
            type="button"
            className="btn btn-primary"
          >
            Next
          </Link> : 
          <Link href={`/courses/${courseId}/modules/${moduleId}/quiz/${lesson.next_quiz}`} className="btn btn-primary">Take the Quiz</Link>
          }
          
        </div>
      </div>
    </section>
  );
}
