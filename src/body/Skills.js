import '../css/skills.css';

function Skills() {

  const skills = [
    'RCM Grade 9 Piano',
    'Oboe', 'Clarinet', 'Vocals', 'Music Production', 'Ableton', 'Sibelius'
  ]

  /*
  return (
    <div class="skills">
      <h1>Skills</h1>
      <ul>
      {skills.map( x => (
        <li>{x}</li>
      ))}
      </ul>
    </div>
  );
  */

  return (
    <div class="skills">
      <h1>Skills</h1>
      <div>
        <ul>
        {skills.map( (x, i) => (
          <li><i>
            {x}{i !== skills.length - 1 && ' | '}
          </i></li>
        ))}
        </ul>
      </div>
    </div>
  );

}

export default Skills;
