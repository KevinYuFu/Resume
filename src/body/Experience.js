import '../css/experience.css';

function Experience() {
  const exp = [
    { company: 'Workshop Consultant', position: 'Animusic', time: 'Jan 2025 – Present', points:
      [
        'Provide targeted workshops to close knowledge gaps for a university band.',
        'Design and facilitate customized workshops tailored to client needs and goals.',
        'Develop clear, structured curriculums with logical progression and measurable outcomes.',
      ]
    },
    { company: 'Musical Director & Sound Tech', position: 'UWACC', time: 'Jan 2017 - April 2019', points:
      [
        "Artistic Director for Canada’s largest a cappella group, overseeing all musical direction and creative decisions.",
        "Musical Director leading over 50 members with diverse musical background.",
        'Designed and led workshops on voice, beatboxing, audio/visual, music theory, and arrangement',
        'Directed sibling a cappella groups under tight time constraints to ensure a seamless soundcheck.',
      ]
    },
    { company: 'Music Instructor', position: 'Mississauga Fine Arts Academy', time: 'July 2013 - April 2015', points:
      [
        'Served as a substitute instructor, teaching multiple instruments including piano, voice, recorder, and clarinet.',
      ]
    },
    { company: 'Musical Conductor', position: 'SCYO', time: 'July 2013 - April 2015', points:
      [
        'Musical Conductor for a student-run concert band.',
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
