import './ServicesSection.css';
import { Blocks, LayoutPanelTop, LayoutDashboard, ServerCog, Wrench } from 'lucide-react';

const services = [
  {
    title: 'dApp Development',
    description: 'Build wallet-connected Web3 apps, token presales, and NFT marketplace interfaces with wagmi, web3.js, and ethers.js.',
    Icon: Blocks,
  },
  {
    title: 'SaaS Development',
    description: 'Build complete SaaS platforms, subscription systems, and business applications.',
    Icon: LayoutPanelTop,
  },
  {
    title: 'CRM & Dashboards',
    description: 'Build complex dashboards, admin panels, and CRM systems.',
    Icon: LayoutDashboard,
  },
  {
    title: 'Backend & APIs',
    description: 'Develop Node.js APIs, authentication, integrations, and databases.',
    Icon: ServerCog,
  },
  {
    title: 'Application Improvement',
    description: 'Fix bugs, optimize performance, and extend existing applications.',
    Icon: Wrench,
  },
];

const ServicesSection = () => (
  <section id="services" className="services-section">
    <div className="services-header animate-fade-in-up reveal-on-scroll">
      <span className="section-label">What I Do</span>
      <div className="section-label-line" />
      <h2 className="section-title-serif">Services</h2>
      <p className="services-intro">Practical full-stack development to take your product from idea to dependable software.</p>
    </div>
    <div className="services-grid">
      {services.map(({ title, description, Icon }, index) => (
        <article className="service-card animate-fade-in-up reveal-on-scroll" key={title} style={{ animationDelay: `${index * 0.1}s` }}>
          <div className="service-card__icon"><Icon size={22} aria-hidden="true" /></div>
          <h3>{title}</h3>
          <p>{description}</p>
        </article>
      ))}
    </div>
  </section>
);

export default ServicesSection;
