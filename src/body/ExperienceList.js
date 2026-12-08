import '../css/experience.css';

// Draws an "Experience" section from a list of jobs (see jobs.js).
function ExperienceList({ jobs }) {
  return (
    <div class="experience">
      <h1>Experience</h1>
      {jobs.map(x =>
        <div key={x.company}>
          <h2>
            <span>{x.company}</span>
            <span> | </span>
            <span class="job-description">{x.position}</span>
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

export default ExperienceList;
