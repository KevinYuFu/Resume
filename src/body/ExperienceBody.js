import '../css/experience.css';

// Draws a section (like "Experience" or "Projects") from entries from jobContent.js or projectContent.js.
function ExperienceBody({ title, entries }) {
  return (
    <div class="experience">
      <h1>{title}</h1>
      {entries.map(x =>
        <div key={x.name}>
          <h2>
            <span>{x.name}</span>
            {x.position && <span> | </span>}
            {x.position && <span class="job-description">{x.position}</span>}
            <p class="time-span">{x.time}</p>
          </h2>
          <ul>
            {x.points.map(p => <li key={p}>{p}</li>)}
          </ul>
        </div>
      )}
    </div>
  );
}

export default ExperienceBody;
