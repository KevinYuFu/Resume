import '../css/resumeMenu.css';

// Buttons down the left edge, under Download PDF, one per resume.
function ResumeMenu({ resumes, current }) {
  return (
    <nav class="resume-menu">
      {resumes.map(r =>
        <a
          key={r.path}
          href={'/' + r.path}
          class={r.path === current ? 'resume-menu-button current' : 'resume-menu-button'}
        >
          {r.label}
        </a>
      )}
    </nav>
  );
}

export default ResumeMenu;
