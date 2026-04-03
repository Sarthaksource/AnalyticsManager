import './App.css';
import Navbar from './Navbar';
import ExploreCourse from './ExploreCourse';
import EnrollCourse from './EnrollCourse';
import BuyCourse from './BuyCourse';
import AuthPage from './AuthPage';
import { Routes, Route, useLocation } from "react-router-dom";

function App() {

  const location = useLocation();

  return (
    <>
      {location.pathname !== "/" && <Navbar />}

      <Routes>
        <Route path="/" element={<AuthPage />} />
        <Route path="/explore" element={<ExploreCourse />} />
        <Route path="/enroll" element={<EnrollCourse />} />
        <Route path="/buy" element={<BuyCourse />} />
      </Routes>
    </>
  );
}

export default App;