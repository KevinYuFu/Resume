import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import resumes from './resumes';
import ResumeMenu from './menu/ResumeMenu';

// Each resume has its own address, e.g. localhost:3000/pianoteacher
// Upper or lower case doesn't matter. Plain localhost:3000 shows the first one.
const path = window.location.pathname.replace(/^\/+|\/+$/g, '').toLowerCase();
const selected = resumes.find(r => r.path === path) || resumes[0];
const SelectedResume = selected.component;

const root = ReactDOM.createRoot(document.getElementById('root'));

root.render(
  <React.StrictMode>
    <SelectedResume/>
    <ResumeMenu resumes={resumes} current={selected.path}/>
  </React.StrictMode>
);
