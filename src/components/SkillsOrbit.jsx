const skills = [
  "HTML5",
  "CSS3",
  "JavaScript",
  "TypeScript",
  "React",
  "Java",
  "Spring Boot",
  "MySQL",
  "PHP",
  "PostgreSQL",
  "Tailwind",
  "Git",
];

function SkillsOrbit() {
  return (
    <div className="orbit-compact" aria-label="Skills">
      <div className="orbit-ring-small">
        {skills.map((skill, i) => (
          <span
            key={skill}
            className="orbit-item-small"
            style={{ "--i": i, "--total": skills.length }}
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  );
}
export default SkillsOrbit;
