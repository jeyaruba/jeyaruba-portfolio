function Achievements() {
  const achievements = [
    {
      icon: '🏅',
      title: 'State-Level Tennikoit Player',
      description: 'Represented at state-level sports competitions.',
    },
    {
      icon: '🏃‍♀️',
      title: 'Athletics',
      description: '100m Sprint, Long Jump and 8×100m Hurdles.',
    },
    {
      icon: '🏸',
      title: 'Badminton',
      description: 'Passionate badminton player.',
    },
    {
      icon: '🎤',
      title: 'Public Speaking',
      description: 'Confident speaker and communicator.',
    },
  ];

  return (
    <section className="content-page" id="achievements">
      <p className="section-label">✧ CHAPTER FIVE ✧</p>

      <h1>My Achievements</h1>

      <p>Every achievement is a chapter in my journey.</p>

      <div className="achievements-grid">
        {achievements.map((item) => (
          <div className="achievement-card" key={item.title}>
            <span>{item.icon}</span>
            <h2>{item.title}</h2>
            <p>{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Achievements;
