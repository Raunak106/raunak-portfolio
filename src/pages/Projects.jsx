import React, { useState } from 'react';
import { data } from '../data';
import './Projects.css';

const allCategories = ['All', ...new Set(data.projects.flatMap(p => p.categories || [p.type]))];

export default function Projects() {
    const [filter, setFilter] = useState('All');
    const [modalImages, setModalImages] = useState(null);
    const [currentImgIndex, setCurrentImgIndex] = useState(0);

    const openGallery = (images, startIndex = 0) => {
        if (!images || images.length === 0) return;
        setModalImages(images);
        setCurrentImgIndex(startIndex);
    };

    const nextImg = (e) => {
        e.stopPropagation();
        setCurrentImgIndex(prev => (prev < modalImages.length - 1 ? prev + 1 : 0));
    };

    const prevImg = (e) => {
        e.stopPropagation();
        setCurrentImgIndex(prev => (prev > 0 ? prev - 1 : modalImages.length - 1));
    };

    const filtered = filter === 'All'
        ? data.projects
        : data.projects.filter(p => (p.categories || [p.type]).includes(filter));

    return (
        <div className="projects-page">
            <div className="container section">
                <h2 className="section-title gradient-text">My Projects</h2>
                <div className="title-underline"></div>
                <p className="section-subtitle">A showcase of what I've built</p>

                <div className="filter-row">
                    {allCategories.map(t => (
                        <button
                            key={t}
                            className={`filter-btn ${filter === t ? 'active' : ''}`}
                            onClick={() => setFilter(t)}
                        >
                            {t}
                        </button>
                    ))}
                </div>

                <div className="projects-grid">
                    {filtered.map(proj => (
                        <ProjectCard key={proj.name} proj={proj} openGallery={openGallery} />
                    ))}
                </div>
            </div>

            {/* Image Gallery Modal */}
            {modalImages && (
                <div className="project-modal-overlay" onClick={() => setModalImages(null)}>
                    <div className="project-modal" onClick={e => e.stopPropagation()}>
                        <button className="project-modal-close" onClick={() => setModalImages(null)}>✕</button>
                        <img src={modalImages[currentImgIndex]} alt="Gallery" className="project-modal-img" />
                        
                        {modalImages.length > 1 && (
                            <>
                                <button className="modal-prev" onClick={prevImg}>‹</button>
                                <button className="modal-next" onClick={nextImg}>›</button>
                                <div className="modal-counter">
                                    {currentImgIndex + 1} / {modalImages.length}
                                </div>
                            </>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}

// Subcomponent to handle individual card state (auto-sliding images)
function ProjectCard({ proj, openGallery }) {
    const [imgIdx, setImgIdx] = useState(0);

    // Auto-advance slideshow if there are multiple images
    // Note: React 18 uses effects, we must import useEffect
    React.useEffect(() => {
        if (!proj.images || proj.images.length <= 1) return;
        const interval = setInterval(() => {
            setImgIdx(prev => (prev + 1) % proj.images.length);
        }, 3000); // 3 seconds per slide
        return () => clearInterval(interval);
    }, [proj.images]);

    const activeImage = proj.images && proj.images.length > 0 ? proj.images[imgIdx] : proj.image;

    return (
        <div className="portfolio-card">
            <div 
                className="portfolio-image-container" 
                onClick={() => proj.images && openGallery(proj.images, imgIdx)}
                style={{ cursor: proj.images && proj.images.length > 0 ? 'pointer' : 'default' }}
            >
                {activeImage && (
                    <div 
                        className="portfolio-bg-blur" 
                        style={{ backgroundImage: `url(${activeImage})` }}
                    ></div>
                )}
                {proj.featured && <span className="featured-badge">Featured</span>}
                
                {activeImage ? (
                    <img src={activeImage} alt={`${proj.name} slide ${imgIdx + 1}`} className="portfolio-img" />
                ) : (
                    <div className="portfolio-placeholder">
                        <span className="placeholder-icon">💻</span>
                    </div>
                )}
                
                {proj.images && proj.images.length > 1 && (
                    <div className="gallery-indicator">
                        📷 {imgIdx + 1} / {proj.images.length}
                    </div>
                )}
                <div className="portfolio-categories">
                    {proj.categories && proj.categories.length > 0 
                        ? proj.categories.map(cat => <span key={cat} className="cat-badge">{cat}</span>)
                        : <span className="cat-badge">{proj.type}</span>
                    }
                </div>
            </div>

            <div className="portfolio-content">
                <h3 className="portfolio-title" style={{ color: proj.color || '#60a5fa' }}>{proj.name}</h3>
                <p className="portfolio-desc">{proj.description}</p>

                <div className="portfolio-tech-list">
                    {proj.tech.map(t => (
                        <span key={t} className="tech-badge">{t}</span>
                    ))}
                </div>

                <div className="portfolio-actions">
                    {proj.live ? (
                        <a href={proj.live} target="_blank" rel="noopener noreferrer" className="btn-live">
                            🔗 Live Demo
                        </a>
                    ) : (
                        <span className="btn-live btn-disabled">🔗 Live Demo</span>
                    )}
                    {proj.github ? (
                        <a href={proj.github} target="_blank" rel="noopener noreferrer" className="btn-source">
                            {'</>'}  Source Code
                        </a>
                    ) : (
                        <span className="btn-source btn-disabled">{'</>'}  Source Code</span>
                    )}
                </div>
            </div>
        </div>
    );
}
