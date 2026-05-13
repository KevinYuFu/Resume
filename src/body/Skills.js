import '../css/skills.css';

function Skills() {

  const skills = [
    'RCM Grade 9 Piano',
    'Oboe', 'Clarinet', 'Vocals', 'Music Production', 'Ableton', 'Sibelius'
  ]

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
}

export default Skills;
