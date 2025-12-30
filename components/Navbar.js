import React from "react";
import Link from "next/link";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow sticky-top">
      <div className="container-fluid container-xl px-4 px-sm-6 px-lg-8">
        <Link
          href="/"
          data-page="home"
          className="navbar-brand h1 mb-0 fs-4 fw-bold text-primary nav-link d-flex align-items-center"
        >
          <i className="fa-solid fa-graduation-cap"></i>
          AcmeLearn
        </Link>

        <div className="d-flex flex-grow-1 justify-content-end">
          <ul className="navbar-nav d-flex flex-row space-x-3 d-none d-sm-flex">
            <li className="nav-item">
              <Link
                href="/"
                data-page="home"
                className="nav-link text-secondary-emphasis me-2 transition-all nav-link"
              >
                Home    
              </Link>
            </li>
            <li className="nav-item">
              <Link
                href="/courses"
                data-page="courses"
                className="nav-link text-secondary-emphasis me-2 transition-all nav-link"
              >
                Courses
              </Link>
            </li>
            <li className="nav-item">
              <Link
                href="/dashboard"
                data-page="dashboard"
                className="nav-link text-secondary-emphasis transition-all nav-link"
              >
                Dashboard
              </Link>
            </li>
          </ul>
          <button className="btn btn-primary btn-sm ms-3 shadow-sm transition-all">
            My Account
          </button>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
