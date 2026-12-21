function Skills() {
  const skills = [
    { icon: '🐍', name: 'Python', level: 'Advanced' },
    { icon: '🌐', name: 'HTML & CSS', level: 'Intermediate' },
    { icon: '⚛️', name: 'React.js', level: 'Learning' },
    { icon: '🤖', name: 'Artificial Intelligence', level: 'Learning' },
    { icon: '🗄️', name: 'SQL', level: 'Intermediate' },
    { icon: '💻', name: 'JavaScript', level: 'Intermediate' },
    { icon: '🧩', name: 'Data Structures', level: 'Learning' },
    { icon: '🎨', name: 'UI Design', level: 'Creative' },
  ];

  return (
    <section className="content-page" id="skills">
      <p className="section-label">✧ CHAPTER THREE ✧</p>

      <h1>My Magical Skills</h1>

      <p>Every skill is a new power in my kingdom.</p>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <span>{skill.icon}</span>
            <h2>{skill.name}</h2>
            <p>{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;
