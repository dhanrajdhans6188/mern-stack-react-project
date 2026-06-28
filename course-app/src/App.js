import "./App.css";
import Login from "./Login";

import {
  PythonCourse,
  DataAnalyticsCourse,
  FullStackCourse,
  AICourse,
  CyberSecurityCourse,
  UIUXCourse,
} from "./CourseCard";

function App() {
  return (
    <>
      <Login />

      <div className="container">
        <PythonCourse />
        <DataAnalyticsCourse />
        <FullStackCourse />
        <AICourse />
        <CyberSecurityCourse />
        <UIUXCourse />
      </div>
    </>
  );
}

export default App;