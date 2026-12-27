import React from 'react';
import { Helmet } from 'react-helmet';
import './App.css';
import ResumeState from './Context/ResumeState';
import { Routes, Route, Navigate } from 'react-router-dom';
import Home from './Pages/Home/Home';
import Navbar from './Components/Navbar/Navbar';
import Questionnaire from './Pages/Questionnaire/Questionnaire';
import ChooseTemplate from './Pages/ChooseTemplate/ChooseTemplate';
import AdminDashboard from './Pages/Admin/AdminDashboard';

function App() {
  return (
    <ResumeState>
      <div className="App">
        <Helmet>
          <title>IMUHB - Create Professional Resumes Online</title>
          <meta name="description" content="Build and customize professional resumes online with IMUHB. Choose from a variety of templates and create your perfect resume easily." />
          <meta name="keywords" content="IMUHB, resume builder, professional resumes, online resumes, resume templates" />
          <meta name="author" content="Hardik Desai" />
          <meta property="og:title" content="IMUHB - Create Professional Resumes Online" />
          <meta property="og:description" content="Build and customize professional resumes online with IMUHB. Choose from a variety of templates and create your perfect resume easily." />
          <meta property="og:image" content="https://avatars.githubusercontent.com/u/87645745?v=4" />
          <meta property="og:url" content="https://quick-resume.netlify.app/" />
          <meta property="og:type" content="website" />
        </Helmet>
        <Navbar />
        <Routes>
          <Route exact path="/" element={<Home />} />
          <Route exact path="/home" element={<Home />} />
          <Route exact path="/questionnaire" element={<Questionnaire />} />
          <Route exact path="/templates" element={<ChooseTemplate />} />
          <Route exact path="/admin" element={<AdminDashboard />} />
          <Route path="/about" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </ResumeState>
  );
}

export default App;
