"use client";

import { useState, useEffect } from "react";
import Course from "@/components/Course";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [categories, setCategories] = useState([]);
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(
          "http://127.0.0.1:8000/api/courses/categories",
          {
            headers: {
              "Content-Type": "application/json",},
          }
        );
        const data = await res.json();
        setCategories(data);
      } catch (err) {
        console.error("Failed to fetch categories:", err);
      }
    };
    fetchCategories();
  }, []);

  const fetchCourses = async (cat) => {
    setLoading(true);
    let url = "http://127.0.0.1:8000/api/courses";
    if (cat && cat !== "All") url += `/by-category?category=${encodeURIComponent(cat)}`;

    try {
      const res = await fetch(url, { cache: "no-store" });
      const data = await res.json();
      setCourses(data);
    } catch (err) {
      console.error("Failed to fetch courses:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCourses(category);
  }, [category]);

  return (
    <section id="courses-page" className="page-section">
      <h1 className="display-5 fw-bold text-dark mb-4">All Courses</h1>
      <div className="d-flex flex-column flex-md-row gap-3 mb-4">
        <input
          type="text"
          id="course-search"
          placeholder="Search for Python, React, Design..."
          className="form-control form-control-lg flex-grow-1 rounded-3 shadow-sm"
        />
        <select
          id="course-category"
          className="form-select form-select-lg rounded-3 shadow-sm"
          style={{ width: "auto" }}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="All">All</option>
          {categories.map((cat) => (
            <option key={cat.id} value={cat.name}>
              {cat.name}
            </option>
          ))}
        </select>
      </div>

      <div id="course-list" className="row g-4">
        {courses.length === 0 ? (
          <p>No courses available</p>
        ) : (
          courses.map((course) => <Course key={course.id} course={course} />)
        )}
      </div>
    </section>
  );
}
