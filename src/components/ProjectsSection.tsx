import { useState, useEffect } from 'react';
import './ProjectsSection.css';
import { ExternalLink, Github, Plus, Trash2, Edit, Save, X, Image } from 'lucide-react';
import { useContent } from '../contexts/ContentContext';

interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  tags: string[];
  links: { live: string; github: string };
  overview?: string;
  features?: string[];
  contribution?: string;
  gallery?: Array<{ image: string; label: string }>;
}

const defaultProjects: Project[] = [
  {
    id: 1,
    title: 'Pawn CRM',
    description: 'Business CRM with real-time chat, voice calling, SMS, calendar scheduling, campaign management, role-based permissions, and live notifications.',
    image: 'projects/pawncrm-dashboard.webp',
    tags: ['Angular', 'TypeScript', 'Node.js', 'WebSockets', 'RBAC'],
    links: { live: 'https://pawncrm.com/', github: '' }
  },
  {
    id: 2,
    title: 'Store-On-Board',
    description: 'Responsive e-commerce administration dashboard with product and order management, bulk contact import, a drag-and-drop sales pipeline, and email campaign tooling.',
    image: 'https://images.unsplash.com/photo-1557821552-17105176677c?auto=format&fit=crop&w=800&q=80',
    tags: ['Angular', 'REST APIs', 'GrapesJS', 'EmailJS'],
    links: { live: '', github: '' }
  },
  {
    id: 3,
    title: 'Next.js Multi-Vendor E-Commerce Platform',
    description: 'E-commerce platform built with Next.js, with complete vendor and admin systems for managing marketplace operations.',
    image: 'https://images.unsplash.com/photo-1611224923853-80b023f02d71?auto=format&fit=crop&w=800&q=80',
    tags: ['Next.js', 'Multi-Vendor', 'Vendor System', 'Admin System'],
    links: { live: '', github: '' }
  },
  {
    id: 4,
    title: 'Utherverse Presale',
    description: 'Frontend delivery for a multi-chain token presale dApp supporting USDT, USDC, DAI, and ETH, with secure transaction handling. The live site presents membership packages, token access, and beta access.',
    image: 'projects/utherverse-presale.png',
    tags: ['Angular', 'web3.js', 'Ethereum', 'BNB Smart Chain', 'Solana'],
    links: { live: 'https://utherverse_affiliate.nexusecosystem.io/', github: '' }
  },
  {
    id: 5,
    title: 'ElmonX NFT Marketplace',
    description: 'Contributed Angular frontend features for a licensed NFT marketplace, including browsing, minting, and trading digital collectibles. ElmonX now showcases limited digital collectibles, drops, and auctions.',
    image: 'projects/elmonx.png',
    tags: ['Angular', 'NFT', 'Web3'],
    links: { live: 'https://elmonx.com/', github: '' }
  },
  {
    id: 6,
    title: 'Med-Care Solutions LLC',
    description: 'Website for a medical billing company that presents its revenue cycle management services for healthcare providers.',
    image: 'projects/medcare-solutions.png',
    tags: ['Healthcare', 'Medical Billing', 'Business Website'],
    links: { live: 'https://medcaresolutionsllc.com/home', github: '' }
  },
  {
    id: 7,
    title: 'Umbrella Healthcare LLC',
    description: 'Healthcare billing website focused on claim submissions, reimbursement, and revenue cycle services.',
    image: 'projects/umbrella-healthcare.png',
    tags: ['Healthcare', 'Medical Billing', 'Business Website'],
    links: { live: 'https://umbrellahealthcarellc.com/', github: '' }
  },
  {
    id: 8,
    title: 'ShopZone — MEAN Stack Multi-Vendor Marketplace',
    description: 'A multi-vendor e-commerce platform with a customer storefront and a comprehensive admin portal for managing marketplace operations.',
    image: 'projects/shopzone/storefront-homepage.png',
    tags: ['MongoDB', 'Express.js', 'Angular', 'Node.js', 'MEAN Stack', 'RBAC'],
    links: { live: '', github: '' },
    overview: 'A multi-vendor commerce platform combining a customer-facing storefront with an administration portal for overseeing products, orders, users, vendors, stores, and marketplace settings.',
    features: ['Customer storefront with product discovery, search, featured collections, and shopping cart entry points.', 'Admin dashboard summarizing revenue, orders, products, and users.', 'Catalog administration for products and categories.', 'Marketplace operations for orders, users, vendors, stores, coupons, and shipments.', 'Roles and permissions interface for access control.', 'Global notification broadcast interface for connected users.', 'Dark and light themes across the admin portal.'],
    contribution: 'Built the marketplace using the MEAN stack, developing the customer storefront and admin portal. Implemented the product and marketplace management interfaces, dashboard views, notification tools, and role and permission workflows, connecting the Angular application with the Node.js and Express backend and MongoDB data.',
    gallery: [
      { image: 'projects/shopzone/storefront-homepage.png', label: 'Customer storefront homepage' },
      { image: 'projects/shopzone/admin-dashboard.png', label: 'Admin dashboard' },
      { image: 'projects/shopzone/products-empty-dark.png', label: 'Product management in dark theme' },
      { image: 'projects/shopzone/products-empty-light.png', label: 'Product management in light theme' },
      { image: 'projects/shopzone/products-loading.png', label: 'Product list loading state' },
      { image: 'projects/shopzone/roles-permissions.png', label: 'Roles and permissions management' },
      { image: 'projects/shopzone/admin-notifications.png', label: 'Admin notification broadcast' }
    ]
  }
];

const getProjectImage = (image: string) => image.startsWith('http')
  ? image
  : `${import.meta.env.BASE_URL}${image.replace(/^\/+/, '')}`;

const hasProjectLink = (project: Project) =>
  [project.links.live, project.links.github].some((link) => link && link.trim() !== '#' );

const sortProjectsWithLinksFirst = (items: Project[]) =>
  [...items].sort((a, b) => Number(hasProjectLink(b)) - Number(hasProjectLink(a)));

const ProjectsSection = () => {
  const { content: globalContent, updateContent } = useContent();
  const [isAdmin, setIsAdmin] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const projects = sortProjectsWithLinksFirst(
    globalContent.projects && globalContent.projects.length > 0
      ? globalContent.projects
      : defaultProjects
  );

  const [editProjects, setEditProjects] = useState<Project[]>(projects);

  useEffect(() => {
    setIsAdmin(localStorage.getItem('portfolio_admin') === 'true');
    setEditProjects(sortProjectsWithLinksFirst(
      globalContent.projects && globalContent.projects.length > 0
        ? globalContent.projects
        : defaultProjects
    ));
  }, [globalContent.projects]);

  const handleSave = async () => {
    await updateContent('projects', editProjects);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setEditProjects(projects);
    setIsEditing(false);
  };

  const handleUpdateProject = (index: number, field: string, value: string) => {
    const updated = [...editProjects];
    if (field === 'tags') {
      updated[index].tags = value.split(',').map(t => t.trim()).filter(t => t);
    } else if (field === 'live' || field === 'github') {
      updated[index].links = { ...updated[index].links, [field]: value };
    } else {
      (updated[index] as any)[field] = value;
    }
    setEditProjects(updated);
  };

  const handleAddProject = () => {
    setEditProjects([
      ...editProjects,
      {
        id: Date.now(),
        title: 'New Project',
        description: 'Describe your project here...',
        image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=800&q=80',
        tags: ['React', 'TypeScript'],
        links: { live: '#', github: '#' }
      }
    ]);
  };

  const handleRemoveProject = (index: number) => {
    const updated = [...editProjects];
    updated.splice(index, 1);
    setEditProjects(updated);
  };

  const handleProjectClick = (project: Project) => {
    if (isEditing) return; // Don't open modal while editing
    setSelectedProject(project);
  };

  return (
    <section id="projects" className="projects-section">
      {/* Header */}
      <div className="projects-header animate-fade-in-up reveal-on-scroll">
        <div className="projects-header__left">
          <span className="section-label">My Work</span>
          <div className="section-label-line" />
          <h2 className="section-title-serif">Featured<br />Projects</h2>
          
          {/* Admin controls inside header */}
          {isAdmin && (
            <div className="projects-admin-controls">
              {isEditing ? (
                <>
                  <button className="edit-btn-dark edit-btn--save" onClick={handleSave}>
                    <Save size={16} /> Save
                  </button>
                  <button className="edit-btn-dark edit-btn--cancel" onClick={handleCancel}>
                    <X size={16} /> Cancel
                  </button>
                  <button className="btn-outline-pill" onClick={handleAddProject} style={{ marginTop: '8px', width: '100%', justifyContent: 'center' }}>
                    <Plus size={16} /> Add Project
                  </button>
                </>
              ) : (
                <button className="edit-btn-dark" onClick={() => setIsEditing(true)}>
                  <Edit size={16} /> Edit Projects
                </button>
              )}
            </div>
          )}
        </div>
        <p className="projects-intro">
          A selection of projects that showcase my skills in building full-stack web applications — from concept to deployment.
        </p>
      </div>

      {/* Grid */}
      <div className="projects-grid">
        {(isEditing ? editProjects : projects).map((project, index) => (
          <div
            key={project.id}
            className={`project-card animate-fade-in-up reveal-on-scroll ${isEditing ? 'project-card--editing' : ''}`}
            style={{ animationDelay: `${0.15 + index * 0.15}s` }}
            onClick={() => handleProjectClick(project)}
          >
            {/* Remove button */}
            {isEditing && (
              <button 
                className="project-remove-btn"
                onClick={(e) => { e.stopPropagation(); handleRemoveProject(index); }}
                title="Remove Project"
              >
                <Trash2 size={16} />
              </button>
            )}

            <div className="project-img-wrap">
              {isEditing ? (
                <div className="project-img-edit">
                  <Image size={24} />
                  <input 
                    className="form-input"
                    value={project.image}
                    onChange={(e) => handleUpdateProject(index, 'image', e.target.value)}
                    placeholder="Image URL..."
                    onClick={(e) => e.stopPropagation()}
                    style={{ fontSize: '0.75rem' }}
                  />
                </div>
              ) : (
                <>
                  <img src={getProjectImage(project.image)} alt={project.title} className="project-img" />
                  {/* Hover overlay only in non-edit mode, no click needed — modal handles it */}
                  <div className="project-overlay">
                    <div className="project-lighthouse">
                      <div className="lighthouse-item">
                        <div className="lighthouse-circle" style={{ borderColor: '#00e676' }}>98</div>
                        <span>Perf</span>
                      </div>
                      <div className="lighthouse-item">
                        <div className="lighthouse-circle" style={{ borderColor: '#00e676' }}>100</div>
                        <span>SEO</span>
                      </div>
                      <div className="lighthouse-item">
                        <div className="lighthouse-circle" style={{ borderColor: '#00e676' }}>95</div>
                        <span>A11y</span>
                      </div>
                    </div>
                    <span className="project-overlay__text">View Case Study</span>
                  </div>
                </>
              )}
            </div>

            <div className="project-body">
              {isEditing ? (
                <>
                  <input
                    className="form-input"
                    value={project.title}
                    onChange={(e) => handleUpdateProject(index, 'title', e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    style={{ fontWeight: 'bold', marginBottom: '10px' }}
                  />
                  <textarea
                    className="form-textarea"
                    value={project.description}
                    onChange={(e) => handleUpdateProject(index, 'description', e.target.value)}
                    onClick={(e) => e.stopPropagation()}
                    style={{ minHeight: '60px', marginBottom: '10px' }}
                  />
                  <input
                    className="form-input"
                    value={project.tags.join(', ')}
                    onChange={(e) => handleUpdateProject(index, 'tags', e.target.value)}
                    placeholder="Comma separated tags"
                    onClick={(e) => e.stopPropagation()}
                    style={{ fontSize: '0.8rem', marginBottom: '10px' }}
                  />
                  <div style={{ display: 'flex', gap: '8px' }}>
                    <input
                      className="form-input"
                      value={project.links.live}
                      onChange={(e) => handleUpdateProject(index, 'live', e.target.value)}
                      placeholder="Live URL"
                      onClick={(e) => e.stopPropagation()}
                      style={{ fontSize: '0.75rem' }}
                    />
                    <input
                      className="form-input"
                      value={project.links.github}
                      onChange={(e) => handleUpdateProject(index, 'github', e.target.value)}
                      placeholder="GitHub URL"
                      onClick={(e) => e.stopPropagation()}
                      style={{ fontSize: '0.75rem' }}
                    />
                  </div>
                </>
              ) : (
                <>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-desc">{project.description}</p>
                  <div className="project-tags">
                    {project.tags.map((tag, i) => (
                      <span key={i} className="project-tag">{tag}</span>
                    ))}
                  </div>
                </>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* ── Project Action Modal ── */}
      {selectedProject && (
        <div className="project-modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="project-modal" onClick={(e) => e.stopPropagation()}>
            <button className="project-modal__close" onClick={() => setSelectedProject(null)}>
              <X size={20} />
            </button>
            <img src={getProjectImage(selectedProject.image)} alt={selectedProject.title} className="project-modal__img" />
            <h3 className="project-modal__title">{selectedProject.title}</h3>
            <p className="project-modal__desc">{selectedProject.description}</p>
            <h4 className="project-modal__technology-label">Technology</h4>
            <div className="project-modal__tags">
              {selectedProject.tags.map((tag, i) => (
                <span key={i} className="project-tag">{tag}</span>
              ))}
            </div>
            <div className="project-modal__actions">
              <div className="project-case-study">
                <h4>Project overview</h4>
                <p>{selectedProject.overview || selectedProject.description}</p>
                {selectedProject.features?.length ? (
                  <>
                    <h4>Key features</h4>
                    <ul>{selectedProject.features.map((feature, index) => <li key={index}>{feature}</li>)}</ul>
                  </>
                ) : null}
                {selectedProject.contribution && (
                  <>
                    <h4>My contribution</h4>
                    <p>{selectedProject.contribution}</p>
                  </>
                )}
                {selectedProject.gallery?.length ? (
                  <>
                    <h4>Project screenshots</h4>
                    <div className="project-case-study__gallery">
                      {selectedProject.gallery.map((item) => (
                        <figure key={item.image}>
                          <img src={getProjectImage(item.image)} alt={item.label} loading="lazy" />
                          <figcaption>{item.label}</figcaption>
                        </figure>
                      ))}
                    </div>
                  </>
                ) : null}
              </div>
              <button 
                className="btn-pill project-modal__close-study" 
                style={{ width: '100%', justifyContent: 'center' }}
                onClick={() => setSelectedProject(null)}
              >
                Close Case Study
              </button>
              <div className="project-modal__links">
                {selectedProject.links.live && selectedProject.links.live !== '#' && (
                  <a
                    href={selectedProject.links.live}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-coral"
                    aria-label={`View live project ${selectedProject.title}`}
                  >
                    <ExternalLink size={16} /> Live Project
                  </a>
                )}
                {selectedProject.links.github && selectedProject.links.github !== '#' && (
                  <a
                    href={selectedProject.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-pill"
                    aria-label={`View GitHub repository for ${selectedProject.title}`}
                  >
                    <Github size={16} /> Source
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default ProjectsSection;
