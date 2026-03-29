import { useState } from 'react';
import { data } from '../data';
import './Certifications.css';
import certCloudComputing from '../assets/cert_cloud_computing.png';
import certDsaLpu from '../assets/cert_dsa_lpu.png';
import certJavaOop from '../assets/cert_java_oop.png';
import certGenAiInfosys from '../assets/cert_genai_infosys.png';
import certPythonGoogle from '../assets/cert_python_google.png';

// Map hasCert flag to actual imported images if available
const certImages = {
    "Cloud Computing": certCloudComputing,
    "Master Generative AI & Generative AI Tools": certGenAiInfosys,
    "Data Structure and Algorithm in Java": certDsaLpu,
    "ChatGPT Prompt Engineering": certPythonGoogle, // Placeholder
};

export default function Certifications() {
    const [modalImg, setModalImg] = useState(null);

    const handleViewCert = (cert) => {
        const imageSrc = cert.image || certImages[cert.name];
        if (imageSrc) {
            setModalImg(imageSrc);
        } else {
            alert("Certificate specific image not uploaded yet. This is a placeholder action.");
        }
    };

    return (
        <div className="certs-page">
            <div className="container section">
                <h2 className="section-title gradient-text">Certifications</h2>
                <div className="title-underline"></div>
                <p className="section-subtitle">Professional credentials and courses I've completed</p>

                <div className="certs-grid">
                    {data.certifications.map((cert, i) => (
                        <div className="cert-card-container" key={i} style={{ animationDelay: `${i * 0.1}s` }}>
                            <div className="cert-card">
                                {/* FRONT OF CARD */}
                                <div className="cert-card-front">
                                    <div className="cert-card-image-wrapper">
                                        <div className="cert-platform-badge">{cert.platform}</div>
                                        {cert.image || certImages[cert.name] ? (
                                            <img src={cert.image || certImages[cert.name]} alt={cert.name} className="cert-banner-img" />
                                        ) : (
                                            <div className="cert-banner-placeholder">
                                                <span>{cert.icon}</span>
                                            </div>
                                        )}
                                    </div>
                                    <div className="cert-card-body">
                                        <h3 className="cert-name">{cert.name}</h3>
                                        <p className="cert-desc">{cert.description}</p>
                                        <div className="cert-front-footer">
                                            <span className="cert-footer-issuer">{cert.platform}</span>
                                            <span className="cert-footer-date">{cert.date}</span>
                                        </div>
                                    </div>
                                </div>

                                {/* HOVER OVERLAY (BACK OF CARD) */}
                                <div className="cert-card-hover">
                                    <h3 className="cert-hover-title">{cert.name}</h3>
                                    
                                    <div className="cert-hover-details">
                                        <div className="cert-detail-row">
                                            <span className="detail-icon">📚</span>
                                            <div className="detail-text">
                                                <small>Issued by:</small>
                                                <strong>{cert.issuer}</strong>
                                            </div>
                                        </div>

                                        <div className="cert-detail-row">
                                            <span className="detail-icon">🗓️</span>
                                            <div className="detail-text">
                                                <small>Date:</small>
                                                <strong>{cert.date}</strong>
                                            </div>
                                        </div>

                                        {cert.skills && cert.skills.length > 0 && (
                                            <div className="cert-detail-row skills-row">
                                                <span className="detail-icon">🔍</span>
                                                <div className="detail-text">
                                                    <small>Skills:</small>
                                                    <div className="cert-skills-group">
                                                        {cert.skills.map((skill, idx) => (
                                                            <span key={idx} className="cert-skill-pill">{skill}</span>
                                                        ))}
                                                    </div>
                                                </div>
                                            </div>
                                        )}
                                    </div>

                                    <button
                                        className="cert-view-btn-full"
                                        onClick={() => handleViewCert(cert)}
                                    >
                                        View Certificate
                                    </button>
                                </div>
                            </div>
                            <div className="hover-hint">Hover to view details</div>
                        </div>
                    ))}
                </div>
            </div>

            {/* Modal */}
            {modalImg && (
                <div className="cert-modal-overlay" onClick={() => setModalImg(null)}>
                    <div className="cert-modal" onClick={e => e.stopPropagation()}>
                        <button className="cert-modal-close" onClick={() => setModalImg(null)}>✕</button>
                        <img src={modalImg} alt="Certificate" className="cert-modal-img" />
                    </div>
                </div>
            )}
        </div>
    );
}
