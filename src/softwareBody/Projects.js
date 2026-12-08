import ExperienceBody from '../body/ExperienceBody';
import projectContent from '../body/projectContent';

function Projects() {
  return (
    <ExperienceBody
      title="Projects"
      entries={[ projectContent.jstdrmn, projectContent.djEdits ]}
    />
  );
}

export default Projects;
