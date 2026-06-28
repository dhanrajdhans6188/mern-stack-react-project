import React from "react";
import "./CourseCard.css";

function enroll(courseName) {
  console.log(`Successfully Enrolled in ${courseName}!`);
}

export function PythonCourse() {
  return (
    <div className="card">
      <h2>🐍 Python for Beginners</h2>
      <p><b>Instructor:</b> John Smith</p>
      <p><b>Duration:</b> 8 Weeks</p>
      <p><b>Rating:</b> ⭐ 4.8</p>
      <p><b>Fee:</b> ₹4,999</p>
      <button onClick={() => enroll("Python for Beginners")}>
        Enroll Now
      </button>
    </div>
  );
}

export function DataAnalyticsCourse() {
  return (
    <div className="card">
      <h2>📊 Data Analytics</h2>
      <p><b>Instructor:</b> Sarah Johnson</p>
      <p><b>Duration:</b> 10 Weeks</p>
      <p><b>Rating:</b> ⭐ 4.9</p>
      <p><b>Fee:</b> ₹6,999</p>

      <button onClick={() => enroll("Data Analytics")}>
        Enroll Now
      </button>
    </div>
  );
}

export function FullStackCourse() {
  return (
    <div className="card">
      <h2>🌐 Full Stack Development</h2>
      <p><b>Instructor:</b> David Miller</p>
      <p><b>Duration:</b> 12 Weeks</p>
      <p><b>Rating:</b> ⭐ 4.7</p>
      <p><b>Fee:</b> ₹8,499</p>

      <button onClick={() => enroll("Full Stack Development")}>
        Enroll Now
      </button>
    </div>
  );
}

export function AICourse() {
  return (
    <div className="card">
      <h2>🤖 AI & Machine Learning</h2>
      <p><b>Instructor:</b> Emily Watson</p>
      <p><b>Duration:</b> 14 Weeks</p>
      <p><b>Rating:</b> ⭐ 4.9</p>
      <p><b>Fee:</b> ₹9,999</p>

      <button onClick={() => enroll("AI & Machine Learning")}>
        Enroll Now
      </button>
    </div>
  );
}

export function CyberSecurityCourse() {
  return (
    <div className="card">
      <h2>🔒 Cyber Security</h2>
      <p><b>Instructor:</b> Alex Carter</p>
      <p><b>Duration:</b> 9 Weeks</p>
      <p><b>Rating:</b> ⭐ 4.6</p>
      <p><b>Fee:</b> ₹7,499</p>

      <button onClick={() => enroll("Cyber Security")}>
        Enroll Now
      </button>
    </div>
  );
}

export function UIUXCourse() {
  return (
    <div className="card">
      <h2>🎨 UI/UX Design</h2>
      <p><b>Instructor:</b> Sophia Lee</p>
      <p><b>Duration:</b> 6 Weeks</p>
      <p><b>Rating:</b> ⭐ 4.8</p>
      <p><b>Fee:</b> ₹5,499</p>

      <button onClick={() => enroll("UI/UX Design")}>
        Enroll Now
      </button>
    </div>
  );
}