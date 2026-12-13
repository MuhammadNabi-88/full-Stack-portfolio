const groups = [
  ["Front-end", ["React", "JavaScript", "TypeScript", "HTML5", "CSS3"]],
  ["Styling", ["Tailwind CSS", "Responsive design"]],
  ["Back-end", ["Java", "Spring Boot", "PHP"]],
  ["Databases", ["MySQL", "PostgreSQL"]],
  ["APIs", ["REST APIs", "API integration"]],
  ["Tools", ["Git", "GitHub", "Docker", "Maven", "IntelliJ IDEA"]],
];

function Skills() {
  const handleMouseMove = (e) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    el.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    el.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section className="section container split" id="expertise">
      <div className="section-head">
        <h2>Technical expertise</h2>
      </div>

      <dl className="skills">
        {groups.map(([name, items]) => (
          <div key={name} className="skill-row">
            <dt>{name}</dt>
            <dd>
              <ul>
                {items.map((item) => (
                  <li key={item}>
                    <span className="skill-pill" onMouseMove={handleMouseMove}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

export default Skills;
