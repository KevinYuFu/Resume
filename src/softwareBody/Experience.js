import ExperienceList from '../body/ExperienceList';
import jobs from '../body/jobs';

function Experience() {
  return <ExperienceList jobs={[ jobs.parallel, jobs.amazon, jobs.ea ]} />;
}

export default Experience;
