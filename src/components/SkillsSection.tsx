import './SkillsSection.css';

const skills = [
  { name: 'Angular', group: 'Frontend', icon: 'angularjs/angularjs-original.svg', color: '#dd0031' },
  { name: 'Next.js', group: 'Frontend', icon: 'nextjs/nextjs-original.svg', color: '#111827' },
  { name: 'React.js', group: 'Frontend', icon: 'react/react-original.svg', color: '#61dafb' },
  { name: 'TypeScript', group: 'Frontend', icon: 'typescript/typescript-original.svg', color: '#3178c6' },
  { name: 'JavaScript', group: 'Frontend', icon: 'javascript/javascript-original.svg', color: '#f7df1e' },
  { name: 'Node.js / Express.js', group: 'Backend', icon: 'nodejs/nodejs-original.svg', color: '#339933' },
  { name: 'MongoDB', group: 'Backend', icon: 'mongodb/mongodb-original.svg', color: '#47a248' },
  { name: 'WebSockets / Socket.IO', group: 'Backend', color: '#111827' },
  { name: 'web3.js', group: 'Web3', color: '#f0a500' },
  { name: 'REST APIs', group: 'Backend', color: '#2563eb' },
  { name: 'Web3 Networks', group: 'Ethereum · BNB · Solana', color: '#627eea' },
  { name: 'AWS & Docker', group: 'Cloud & DevOps', icon: 'docker/docker-original.svg', color: '#2496ed' },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="skills-section">
      {/* Left: header */}
      <div className="skills-header animate-fade-in-left reveal-on-scroll">
        <span className="section-label">My Skills</span>
        <div className="section-label-line" />
        <h2 className="section-title-serif">Technologies<br />I Work With</h2>
        <p className="skills-desc">
          Frontend, backend, cloud, and Web3 technologies used across my professional work. Next.js is also used in my multi-vendor e-commerce project.
        </p>
      </div>

      {/* Right: skills grid */}
      <div className="skills-grid">
        {skills.map((skill, index) => (
          <div
            key={index}
            className="skill-card animate-fade-in-up reveal-on-scroll"
            style={{ animationDelay: `${0.1 + index * 0.07}s` }}
          >
            <div className="skill-icon-bg" style={{ background: `${skill.color}18` }}>
              {skill.icon ? (
                <img src={`https://cdn.jsdelivr.net/gh/devicons/devicon/icons/${skill.icon}`} alt="" className="skill-icon" />
              ) : (
                <span className="skill-icon-fallback" style={{ color: skill.color }}>{skill.name.slice(0, 2)}</span>
              )}
            </div>
            <div>
              <p className="skill-name">{skill.name}</p>
              <span className="skill-level">{skill.group}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default SkillsSection;
