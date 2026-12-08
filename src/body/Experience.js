import '../css/experience.css';

function Experience() {
  const exp = [
    { company: 'JSTDRMN', position: 'Academy Lead', time: 'Oct 2025 - present', points:
      [
        'Oversee all academy operations, from course design and teaching to marketing and budget.',
        'Teach DJ Bootcamp students from complete beginners to performing live at a large public show.',
        'Guide music production students from first idea to a finished track, each released at the end of the program.',
      ]
    },
    { company: 'Mississauga Fine Arts Academy', position: 'Substitute Teacher', time: 'Jan 2022 - present', points:
      [
        'Substitute teacher for students of all ages, writing custom lesson plans for piano, clarinet, and voice.',
      ]
    },
    { company: 'Rivals Gaming Rave', position: 'Founder & CEO', time: 'Dec 2025 - Mar 2026', points:
      [
        'Managed a team of 26, coordinating event planners, designers, volunteers, and a media team.',
      ]
    },
    { company: 'UWACC', position: 'Musical Director', time: 'Sept 2016 - April 2019', points:
      [
        'Musical director for Canada’s largest a cappella club, leading over 50 members in weekly rehearsals.',
        'Front of house sound technician for quarterly concerts.',
        'Hosted workshops on beatboxing, music theory, and vocal technique.',
        'Led executive meetings for termly planning, event planning, and constitutional changes.',
      ]
    },
    { company: 'SCYO', position: 'Conductor', time: 'June 2013 - April 2016', points:
      [
        'Musical conductor for a student-run concert band, leading rehearsals to prepare for concerts.',
      ]
    },
  ]

  const expElement = exp.map(x =>
    <div>
      <h2>
        <span>{x.company}</span>
        <span> | </span>
        <span class="job-description">{x.position}</span>
        <p class="time-span">{x.time}</p>
      </h2>
      <ul>
        {
          x.points.map( p => (
            <li>{p}</li>
          ))
        }
      </ul>
    </div>
  );

  return (
    <div class="experience">
      <h1>Experience</h1>
      {expElement}
    </div>
  );
}

export default Experience;
