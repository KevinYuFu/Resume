import ExperienceBody from '../body/ExperienceBody';
import jobContent from '../body/jobContent';

function Experience() {
  return (
    <ExperienceBody
      title="Experience"
      entries={[ jobContent.parallel, jobContent.amazon, jobContent.ea ]}
    />
  );
}

export default Experience;
