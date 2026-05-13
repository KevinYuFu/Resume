import '../css/experience.css';

function Experience() {
  const exp = [
    { company: 'JSTDRMN', position: 'Academy Lead', time: 'Oct 2025 - present', points:
      [
        'Lead the academy division of an artist incubator, designing and delivering result-drivens music production courses that help students build release-ready tracks and performance skills.',
        'Taught musical concepts including music theory, arrangement, sound design, and musicality.',
        'Led DJ Bootcamp students from complete beginners to performing at their first show.',
      ]
    },
    { company: 'Mississauga Fine Arts Academy', position: 'Substitute Teacher', time: 'June 2023 - Nov 2025', points:
      [
        'Substitute teacher, curated custom lesson plans for students learning instruments including piano, clarinet, and voice.',
      ]
    },
    { company: 'UWACC', position: 'Musical Director', time: 'Sept 2016 - April 2019', points:
      [
        'Musical director for Canada’s largest a cappella club, planning and directing weekly rehearsals.',
        'Front of house sound technician for quarterly concerts.',
        'Hosted workshops on beatboxing, music theory, and vocal technique.',
      ]
    },
    { company: 'SCYO', position: 'Conductor', time: 'June 2013 - April 2016', points:
      [
        'Musical conductor for a student-run concert band.',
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
