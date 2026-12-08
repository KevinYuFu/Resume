import Resume from '../body/Resume';
import Education from '../body/Education';
import Skills from './Skills';
import Experience from './Experience';
import Projects from './Projects';

function SoftwareResume() {
  return (
    <Resume>
      <Skills />
      <Experience />
      <div class="accent-bar"></div>
      <Projects />
      <div class="accent-bar"></div>
      <Education />
    </Resume>
  );
}

export default SoftwareResume;
