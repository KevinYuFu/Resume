import SoftwareResume from './softwareBody/SoftwareResume';
import PianoTeacherResume from './pianoTeacherBody/PianoTeacherResume';

// Every resume: its address (localhost:3000/<path>), its menu label and its page.
// The first one is shown on plain localhost:3000.
const resumes = [
  { path: 'software',     label: 'Software',      component: SoftwareResume },
  { path: 'pianoteacher', label: 'Piano Teacher', component: PianoTeacherResume },
];

export default resumes;
