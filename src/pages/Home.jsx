import React, { useEffect, useState } from 'react'

function Home() {
  const [activeDoor, setActiveDoor] = useState(null)

  const skills = [
    'Python',
    'Data Structures & Algorithms',
    'HTML',
    'CSS',
    'JavaScript',
    'React.js',
    'Django',
    'Tailwind CSS',
    'Git & GitHub'
  ]

  const achievements = [
    {
      icon: '🏆',
      title: 'State-Level Tennikoit',
      detail: 'Proud State-Level Tennikoit Player.'
    },
    {
      icon: '🏃',
      title: 'Athletics',
      detail: '100m Sprint, Long Jump and 8 × 100m Relay.'
    },
    {
      icon: '🏸',
      title: 'Badminton',
      detail: 'Passionate about sports and badminton.'
    },
    {
      icon: '🎤',
      title: 'Public Speaking',
      detail: 'Well speaker with public speaking experience.'
    },
    {
      icon: '👑',
      title: 'College Secretary',
      detail: 'Selected as College Secretary to handle senior and junior students.'
    }
  ]

  useEffect(() => {
    const sections = document.querySelectorAll('.royal-section')

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('fireworks-active')
            void entry.target.offsetWidth
            entry.target.classList.add('fireworks-active')

            setTimeout(() => {
              entry.target.classList.remove('fireworks-active')
            }, 1600)
          }
        })
      },
      { threshold: 0.5 }
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <main className="royal-portfolio">

      {/* NAVBAR */}
      <nav className="royal-navbar">
        <a href="#home" className="nav-logo">JEYARUBA ✨</a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#achievements">Achievements</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
          <a href="#resume">Resume</a>
        </div>
      </nav>

      {/* HOME */}
      <section className="royal-section hero-section" id="home">
        <div className="hero-content">

          <div className="photo-frame">
            <div className="photo-inner">
              <img src="/images/princess..jpeg" alt="Jeyaruba" />
            </div>
          </div>

          <div className="hero-info">
            <span className="royal-label">WELCOME TO MY PORTFOLIO</span>
            <h1>I'm <span>Jeyaruba</span></h1>
            <h2>3rd Year B.E. Computer Science Engineering</h2>
            <p>Aspiring Software Developer | Python Programmer | AI Enthusiast</p>
            <a href="#about" className="royal-button">
              Discover My World ✨
            </a>
          </div>

        </div>
        <span className="page-count">01 / 08</span>
      </section>

      {/* ABOUT */}
      <section className="royal-section king-section" id="about">
        <div className="royal-card">
          <span className="royal-label">MY STORY</span>
          <h1>About Me</h1>

          <p>
            Hello! I'm Jeyaruba, a third-year B.E. Computer Science
            Engineering student at Kathir College of Engineering.
          </p>

          <p>
            I am passionate about programming, Artificial Intelligence,
            software development and problem-solving.
          </p>

          <h2>Career Objective</h2>

          <p>
            To become a skilled software professional by continuously
            learning new technologies, developing innovative solutions
            and contributing to meaningful projects.
          </p>
        </div>

        <span className="page-count">02 / 08</span>
      </section>

      {/* SKILLS */}
      <section className="royal-section skills-section" id="skills">
        <span className="royal-label">MY TECHNICAL EXPERTISE</span>
        <h1>Technical Skills</h1>

        <div className="skills-grid">
          {skills.map((skill) => (
            <div className="skill-card" key={skill}>
              ✦ {skill}
            </div>
          ))}
        </div>

        <span className="page-count">03 / 08</span>
      </section>

      {/* PROJECTS */}
      <section className="royal-section projects-section" id="projects">
        <span className="royal-label">MY CREATIVE WORK</span>
        <h1>Projects</h1>

        <div className="projects-grid">

          <div className="project-card">
            <h2>JEYARUBA AI</h2>
            <p>
              A personalized Small Language Model project developed
              to create an intelligent AI assistant.
            </p>
            <span>Python • AI • Machine Learning</span>
            <a
              href="https://github.com/jeyaruba/JEYARUBA-AI"
              target="_blank"
              rel="noreferrer"
            >
              View Project ↗
            </a>
          </div>

          <div className="project-card">
            <h2>Health Coach Application</h2>
            <p>
              An application focused on health assistance and
              personalized user guidance.
            </p>
          </div>

          <div className="project-card">
            <h2>Water Intake Tracker</h2>
            <p>
              A project designed to help users track their daily
              water intake.
            </p>
          </div>

          <div className="project-card">
            <h2>BMS</h2>
            <p>
              A software project developed as part of my
              technical project experience.
            </p>
          </div>

        </div>

        <span className="page-count">04 / 08</span>
      </section>

      {/* ACHIEVEMENTS - PRINCESS CASTLE GAME */}
      <section
        className="royal-section achievements-section castle-game"
        id="achievements"
      >

        <span className="royal-label">THE ROYAL KINGDOM</span>

        <h1>🏰 My Achievement Castle</h1>

        <p className="castle-subtitle">
          Welcome to my magical kingdom! Open each royal door
          to discover my achievements.
        </p>

        <div className="castle-progress">
          ✨ ROYAL QUEST: 5 ACHIEVEMENTS
        </div>

        <div className="castle-building">

          <div className="castle-roof">
            <span>👑</span>
          </div>

          <div className="castle-tower tower-left">
            <span>✦</span>
          </div>

          <div className="castle-tower tower-right">
            <span>✦</span>
          </div>

          <div className="castle-main">

            <div className="castle-name">
              JEYARUBA'S ROYAL KINGDOM
            </div>

            <div className="castle-doors">

              {achievements.map((item, index) => (
                <div
                  className={`castle-door ${
                    activeDoor === index ? 'door-open' : ''
                  }`}
                  key={index}
                  onClick={() =>
                    setActiveDoor(
                      activeDoor === index ? null : index
                    )
                  }
                >

                  <div className="door-top">
                    <span>{item.icon}</span>
                  </div>

                  <div className="door-panel">
                    <span className="door-number">
                      0{index + 1}
                    </span>

                    <span className="door-label">
                      {item.title}
                    </span>

                    <span className="door-handle">●</span>
                  </div>

                  <div className="door-hint">
                    {activeDoor === index
                      ? '✨ ACHIEVEMENT UNLOCKED'
                      : '🔑 OPEN DOOR'}
                  </div>

                  {activeDoor === index && (
                    <div className="door-reveal">
                      <div className="reveal-icon">
                        {item.icon}
                      </div>

                      <h3>{item.title}</h3>

                      <p>{item.detail}</p>

                      <span>✦ ROYAL ACHIEVEMENT ✦</span>
                    </div>
                  )}

                </div>
              ))}

            </div>
          </div>

        </div>

        <p className="castle-instruction">
          ✨ Click any magical door to unlock an achievement ✨
        </p>

        <span className="page-count">05 / 08</span>

      </section>

      ```jsx
{/* EDUCATION */}
<section className="royal-section education-section" id="education">

  <span className="royal-label">MY LEARNING JOURNEY</span>
  <h1>🎓 Education & Qualifications</h1>

  <div className="royal-card">

    <div className="education-item">
      <h2>🎓 B.E. Computer Science Engineering</h2>
      <h3>Kathir College of Engineering</h3>
      <p>Currently Pursuing – 3rd Year</p>
      <p className="cgpa">CGPA: 9.6 / 10</p>
    </div>

    <div className="education-divider"></div>

    <div className="education-item">
      <h2>📚 12th – HSC</h2>
      <h3>T.M.H.N.U VID. MT. HR. SEC. SCHOOL</h3>
      <p>Higher Secondary Certificate</p>
      <p className="cgpa">Percentage: 87%</p>
    </div>

    <div className="education-divider"></div>

    <div className="education-item">
      <h2>📖 10th – SSLC</h2>
      <h3>T.M.H.N.U VID. MT. HR. SEC. SCHOOL</h3>
      <p>Secondary School Leaving Certificate</p>
      <p className="cgpa">Percentage: 85%</p>
    </div>

    <div className="education-divider"></div>

    <div className="education-item">
      <h2>🏅 Certifications</h2>
      <p>Technical certifications and courses.</p>
    </div>

  </div>

  <span className="page-count">06 / 08</span>

</section>

      {/* CONTACT */}
      <section className="royal-section contact-section" id="contact">
        <span className="royal-label">LET'S CONNECT</span>
        <h1>Contact Me</h1>

        <div className="royal-card">
          <h2>Jeyaruba</h2>
          <p>Let's connect and create something amazing!</p>

          <div className="contact-links">
            <a href="mailto:rubajeya35@gmail.com">
              Email Me ↗
            </a>

            <a
              href="https://github.com/jeyaruba"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>
          </div>
        </div>

        <span className="page-count">07 / 08</span>
      </section>

      {/* RESUME */}
      <section className="royal-section resume-section" id="resume">
        <span className="royal-label">MY PROFESSIONAL PROFILE</span>
        <h1>Download My Resume</h1>

        <div className="royal-card">
          <h2>Explore My Journey</h2>

          <p>
            Download my resume to learn more about my education,
            technical skills, projects and achievements.
          </p>

          <a
            href="/documents/Jeyaruba_Resume.pdf"
            download="Jeyaruba_Resume.pdf"
            className="royal-button"
          >
            ↓ Download Resume PDF
          </a>
        </div>

        <span className="page-count">08 / 08</span>
      </section>

    </main>
  )
}

export default Home
