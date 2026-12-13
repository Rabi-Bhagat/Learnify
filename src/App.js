import React, { Suspense, lazy } from "react";
import { Routes, Route, Navigate } from "react-router-dom";
import Loader from "./components/Loader";

// Lazy load all pages for smooth transitions and code splitting
const Home = lazy(() => import("./pages/Home"));
const Login = lazy(() => import("./pages/Login"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const CoursesPage = lazy(() => import("./pages/Course"));
const Enroll = lazy(() => import("./pages/Enroll"));
const CourseDetails = lazy(() => import("./pages/CourseDetails"));
const LiveClass = lazy(() => import("./pages/LiveClass"));
const MessagesPage = lazy(() => import("./pages/Messages_page"));
const Reviews = lazy(() => import("./pages/Reviews"));
const PersonalDetails = lazy(() => import("./pages/PersonalDetails"));
const Signup = lazy(() => import("./pages/Signup"));

// Standard components (often lighter, can also be lazy loaded but synchronous is fine)
const About = lazy(() => import("./components/About"));
const Contact = lazy(() => import("./components/Contact"));
const Resources = lazy(() => import("./components/Resources"));
const Legal = lazy(() => import("./components/Legal"));
const Selectthisplan = lazy(() => import("./components/Selectthisplan"));

function App() {
  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/courses" element={<CoursesPage />} />
        <Route path="/courses/enroll/:id" element={<Enroll />} />
        <Route path="/courses/details/:id" element={<CourseDetails />} />
        <Route path="/live-class" element={<LiveClass />} />
        <Route path="/messages" element={<MessagesPage />} />
        <Route path="/reviews" element={<Reviews />} />
        <Route path="/personalDetails" element={<PersonalDetails />} />
        <Route path="/profile" element={<PersonalDetails />} />
        <Route path="/Signup" element={<Signup />} />
        <Route path="/About" element={<About />} />
        <Route path="/Contact" element={<Contact />} />
        <Route path="/Resources" element={<Resources />} />
        <Route path="/Legal" element={<Legal />} />
        <Route path="/plan/:id" element={<Selectthisplan />} />
        <Route path="/select-plan/:id" element={<Selectthisplan />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Suspense>
  );
}

export default App;
