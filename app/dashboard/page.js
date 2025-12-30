import Link from "next/link";
import React from "react";

export default async function Dashboard() {
  const headers = {
    "Content-Type": "application/json",
    Authorization:
      "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJ0b2tlbl90eXBlIjoiYWNjZXNzIiwiZXhwIjoxNzYwMTc2ODY5LCJpYXQiOjE3NjAxNzMyNjksImp0aSI6IjQ2ZDEyNzJhMzIxNjRiMzk5YmVlZjM5NjkwNmVkOGVhIiwidXNlcl9pZCI6IjIyZDMzM2JlLTRkZTgtNGZmMS1iODg1LWU2Y2U4MWJiZjY4OCJ9.4Ybn-CJ4LJJXKK3UkQJTcZ8dPVFZY8Qbc-1-cjWo5jI",
  };

  const [userRes, userCourseRes] = await Promise.all([
    fetch(
      "http://127.0.0.1:8000/api/auth/users/22d333be-4de8-4ff1-b885-e6ce81bbf688",
      { headers }
    ),
    fetch(
      "http://127.0.0.1:8000/api/auth/users/22d333be-4de8-4ff1-b885-e6ce81bbf688/courses",
      { headers }
    ),
  ]);

  const user = await userRes.json();
  const userCourses = await userCourseRes.json();

  return (
    <section id="dashboard-page" className="page-section">
      <h1 className="display-5 fw-bold text-dark mb-2">
        Welcome Back, {user.username}!
      </h1>
      <p className="fs-5 text-muted mb-4">
        Here are your active courses and progress.
      </p>

      <div className="row g-4">
        <div className="col-lg-4">
          <div className="card bg-white p-4 rounded-3 shadow-sm h-100">
            <h2 className="fs-4 fw-semibold card-title text-dark mb-3 border-bottom pb-2">
              Your Stats
            </h2>
            <ul className="list-unstyled space-y-3">
              <li className="d-flex justify-content-between align-items-center text-secondary-emphasis mb-2">
                <span className="d-flex align-items-center">
                  <i className="bi bi-book me-2 text-primary fs-5"></i> Enrolled
                  Courses
                </span>
                <span className="fw-bold fs-5">{userCourses.length}</span>
              </li>
              <li className="d-flex justify-content-between align-items-center text-secondary-emphasis mb-2">
                <span className="d-flex align-items-center">
                  <i className="bi bi-trophy me-2 text-warning fs-5"></i>{" "}
                  Completed Courses
                </span>
                <span className="fw-bold fs-5">1</span>
              </li>
              <li className="d-flex justify-content-between align-items-center text-secondary-emphasis mb-2">
                <span className="d-flex align-items-center">
                  <i className="bi bi-clock-history me-2 text-success fs-5"></i>{" "}
                  Total Hours Spent
                </span>
                <span className="fw-bold fs-5">45.5</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="col-lg-8">
          <h2 className="fs-4 fw-semibold text-dark mb-3 border-bottom pb-2">
            My Active Courses
          </h2>
          <div id="enrolled-courses-list" className="d-grid gap-4">
            {userCourses.map((course) => (
              <div
                key={course.id}
                className="card bg-white p-4 rounded-3 shadow-sm d-flex flex-column flex-sm-row align-items-start align-items-sm-center justify-content-between border-start border-primary"
              >
                <div className="sm:w-3/4">
                  <h3 className="fs-5 fw-bold text-dark mb-3">
                    {course.title}
                  </h3>
                  <div
                    className="progress"
                    role="progressbar"
                    aria-label="Basic example"
                    aria-valuenow={course.progress_percent}
                    aria-valuemin="0"
                    aria-valuemax="100"
                  >
                    <div
                      className="progress-bar"
                      style={{ width: `${course.progress_percent}%` }}
                    >
                      {course.progress_percent} %
                    </div>
                  </div>
                </div>
                <div className="mt-3 mt-sm-0 text-sm-end">
                  <Link className="view-detail-btn btn btn-sm btn-outline-primary transition-all rounded-2" href={`/courses/${course.id}`}>
                    Continue
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
