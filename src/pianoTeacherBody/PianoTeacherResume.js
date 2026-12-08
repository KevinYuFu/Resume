import Resume from '../body/Resume';
import Education from '../body/Education';
import Objective from './Objective';
import Skills from './Skills';
import Experience from './Experience';

function PianoTeacherResume() {
  return (
    <Resume>
      <Objective />
      <Skills />
      <Experience />
      <Education />
    </Resume>
  );
}

export default PianoTeacherResume;
