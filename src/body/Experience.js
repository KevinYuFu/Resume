import '../css/experience.css';

function Experience() {
  const exp = [
    { company: 'Workshop Consultant', position: 'Animusic', time: 'Jan 2025 – Present', points:
      [
        "Understand my clients' workflows, needs, and requirements.",
        'Design and facilitate engaging workshops.',
        'Develop curriculums for seamless progression',
      ]
    },
    { company: 'Twitch Streamer', position: 'gension impact', time: 'Jan 2021 – Sept 2022', points:
      [
        'Foster a Twitch community with a consistent viewership of 20.',
        'Manage a Discord server dedicated to my Twitch community.',
      ]
    },
    { company: 'Musical Director & Sound Tech', position: 'UWACC', time: 'Jan 2017 - April 2019', points:
      [
        'Musical Director for one of Canada’s largest a cappella groups, leading over 50 members with diverse musical backgrounds.',
        'Direct sibling a cappella groups under tight time constraints to ensure a seamless soundcheck.',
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
