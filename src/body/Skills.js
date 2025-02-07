import '../css/skills.css';

function Skills() {

  const skills = [
    'This is a skill',
    'This is another'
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
