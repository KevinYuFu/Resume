import ExperienceBody from '../body/ExperienceBody';
import jobContent from '../body/jobContent';
import projectContent from '../body/projectContent';

function Experience() {
  const entries = [
    { ...projectContent.jstdrmn, name: 'JSTDRMN', position: 'Academy Lead', points:
      [
        'Oversee all academy operations, from course design and teaching to marketing and budget.',
        'Teach DJ Bootcamp students from complete beginners to performing live at a large public show.',
        'Guide music production students from first idea to a finished track, each released at the end of the program.',
      ]
    },
    jobContent.mfaa,
    { ...projectContent.rivals, points:
      [
        'Managed a team of 26, coordinating event planners, designers, volunteers, and a media team.',
      ]
    },
    { ...jobContent.uwacc, points:
      [
        'Musical director for Canada’s largest a cappella club, leading over 50 members in weekly rehearsals.',
        'Front of house sound technician for quarterly concerts.',
        'Hosted workshops on beatboxing, music theory, and vocal technique.',
        'Led executive meetings for termly planning, event planning, and constitutional changes.',
      ]
    },
    jobContent.scyo,
  ];

  return <ExperienceBody title="Experience" entries={entries} />;
}

export default Experience;
