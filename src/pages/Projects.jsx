function Projects() {
  const projects = [
    {
      icon: '🤖',
      name: 'JEYARUBA AI',
      description: 'My personalized Small Language Model project.',
      tech: 'Python • Transformers • LoRA',
    },
    {
      icon: '🌤️',
      name: 'SKYCAST AI',
      description: 'AI-powered weather forecasting application.',
      tech: 'Python • Streamlit • AI',
    },
    {
      icon: '📚',
      name: 'NEBULA AI',
      description: 'AI-powered PDF and document assistant.',
      tech: 'Python • RAG • Groq',
    },
  ];

  return (
    <section className="content-page" id="projects">
      <p className="section-label">✧ CHAPTER FOUR ✧</p>

      <h1>My Royal Creations</h1>

      <p>Ideas transformed into magical digital experiences.</p>

      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.name}>
            <span>{project.icon}</span>
            <h2>{project.name}</h2>
            <p>{project.description}</p>
            <small>{project.tech}</small>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;
