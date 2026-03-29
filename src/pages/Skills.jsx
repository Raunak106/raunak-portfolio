import { useState, useEffect, useRef } from 'react';
import { data } from '../data';
import './Skills.css';

function ProgressBar({ level }) {
    const [width, setWidth] = useState(0);
    const ref = useRef();

    useEffect(() => {
        const timer = setTimeout(() => setWidth(level), 200);
        const observer = new IntersectionObserver(
            ([entry]) => { if (entry.isIntersecting) setWidth(level); },
            { threshold: 0.1 }
        );
        if (ref.current) observer.observe(ref.current);
        return () => { clearTimeout(timer); observer.disconnect(); };
    }, [level]);

    return (
        <div className="progress-bar-bg" ref={ref}>
            <div className="progress-bar-fill" style={{ width: `${width}%` }}></div>
        </div>
    );
}

// Map skill names from data.js to specific devicon classes or image URLs
const getSkillIcon = (name) => {
    const iconMap = {
        'C/C++': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/cplusplus/cplusplus-original.svg',
        'Python': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg',
        'Java': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg',
        'JavaScript': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg',
        'Node JS': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/nodejs/nodejs-original.svg',
        'Tailwind CSS': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
        'Python Libraries': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/pandas/pandas-original.svg',
        'MySQL': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg',
        'Power BI': 'https://upload.wikimedia.org/wikipedia/commons/c/cf/New_Power_BI_Logo.svg',
        'MS Excel': 'https://upload.wikimedia.org/wikipedia/commons/3/34/Microsoft_Office_Excel_%282019%E2%80%93present%29.svg',
        'Jupyter Notebook': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/jupyter/jupyter-original.svg',
        'Figma': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/figma/figma-original.svg',
        'VS Code': 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/vscode/vscode-original.svg',
    };
    return iconMap[name] || ''; 
};

export default function Skills() {
    const [activeFilter, setActiveFilter] = useState('All Skills');
    
    // Extract categories (excluding Soft Skills for the main grid)
    const techCategories = Object.keys(data.skills).filter(cat => cat !== 'Soft Skills');
    
    // Transform category names to be a bit more pill-friendly like the image if we wanted, 
    // but using actual names is safer.
    const filters = ['All Skills', ...techCategories];

    // Flatten skills for the grid
    const allSkills = techCategories.flatMap(category => 
        data.skills[category].map(skill => ({ ...skill, category }))
    );

    const filteredSkills = activeFilter === 'All Skills' 
        ? allSkills 
        : allSkills.filter(s => s.category === activeFilter);

    // Prepare Soft Skills
    const softSkills = data.skills['Soft Skills'] || [];
    const defaultSoftSkills = [
        { name: 'Problem-Solving', icon: '🧩' },
        { name: 'Leadership', icon: '🎯' },
        { name: 'Quick Learner', icon: '⚡' },
        { name: 'Adaptability', icon: '🔄' },
        { name: 'Team Collaboration', icon: '🤝' },
        { name: 'Analytical Thinking', icon: '📈' },
    ];
    
    // Attempt map soft skills from data.js
    const displaySoftSkills = softSkills.length > 0 ? softSkills.map(s => {
        const match = defaultSoftSkills.find(d => 
            d.name.toLowerCase() === s.name.toLowerCase() || 
            s.name.toLowerCase().includes(d.name.toLowerCase().split('-')[0])
        );
        return { name: s.name, level: s.level, icon: match ? match.icon : '✨' };
    }) : defaultSoftSkills;

    return (
        <div className="skills-page">
            <div className="container section">
                <h2 className="section-title gradient-text">Technical Skills</h2>
                <div className="title-underline"></div>
                
                {/* Filter Buttons */}
                <div className="skills-filter">
                    {filters.map(filter => (
                        <button 
                            key={filter} 
                            className={`filter-btn ${activeFilter === filter ? 'active' : ''}`}
                            onClick={() => setActiveFilter(filter)}
                        >
                            {filter}
                        </button>
                    ))}
                </div>

                {/* Skills Grid */}
                <div className="new-skills-grid">
                    {filteredSkills.map(skill => (
                        <div className="new-skill-card" key={skill.name}>
                            <div className="skill-icon-box">
                                {getSkillIcon(skill.name) ? (
                                    <img src={getSkillIcon(skill.name)} alt={skill.name} className="skill-svg-icon" />
                                ) : (
                                    <span className="skill-fallback-icon">🔧</span>
                                )}
                            </div>
                            <div className="skill-info">
                                <div className="skill-header-row">
                                    <span className="skill-title">{skill.name}</span>
                                    <span className="skill-percentage">{skill.level}%</span>
                                </div>
                                <ProgressBar level={skill.level} />
                                <div className="skill-category-label">
                                    {skill.category.replace(/[^a-zA-Z0-g]/g, '')}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Soft Skills Section */}
                <div className="soft-skills-section">
                    <h3 className="soft-title gradient-text">Soft Skills</h3>
                    <div className="soft-skills-grid">
                        {displaySoftSkills.map(s => (
                            <div className="soft-skill-item" key={s.name || s.label}>
                                <span>{s.icon}</span>
                                <span>{s.name || s.label}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
