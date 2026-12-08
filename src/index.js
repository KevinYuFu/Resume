import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import SoftwareResume from './softwareBody/SoftwareResume';
import PianoTeacherResume from './pianoTeacherBody/PianoTeacherResume';

// Each resume has its own address, e.g. localhost:3000/pianoteacher
// Upper or lower case doesn't matter. Plain localhost:3000 shows software.
const resumes = {
  software: SoftwareResume,
  pianoteacher: PianoTeacherResume,
};

const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
const SelectedResume = resumes[path] || SoftwareResume;

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <SelectedResume/>
  </React.StrictMode>
);
