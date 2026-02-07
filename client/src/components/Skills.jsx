import React, { useEffect, useRef, useState } from 'react';
import './Skills.css';

const Skills = () => {
    const [isVisible, setIsVisible] = useState(false);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            { threshold: 0.2 }
        );

        if (sectionRef.current) {
            observer.observe(sectionRef.current);
        }

        return () => {
            if (sectionRef.current) {
                observer.unobserve(sectionRef.current);
            }
        };
    }, []);

    const skills = [
        { name: 'C/C++', level: 85, color: '#3b82f6' },
        { name: 'Python', level: 80, color: '#6366f1' },
        { name: 'Java', level: 75, color: '#8b5cf6' },
        { name: 'SQL', level: 80, color: '#3b82f6' },
        { name: 'Web Development', level: 70, color: '#6366f1' },
        { name: 'Data Structures', level: 85, color: '#8b5cf6' },
    ];

    const tools = [
        'Visual Studio 2022', 'VS Code', 'Eclipse', 'Oracle', 'MySQL',
        'SQL Server', 'Figma', 'Cisco Packet', 'Wireshark', 'Linux',
        'MongoDB', 'Docker'
    ];

    return (
        <section ref={sectionRef} className={`section-container glass ${isVisible ? 'fade-in-up' : ''}`}>
            <h2 className="section-title">Skills & Tools</h2>
            <div className="skills-content">
                <div className="skill-category">
                    <h3>Technical Skills</h3>
                    <div className="skill-bars">
                        {skills.map((skill, index) => (
                            <div key={index} className="skill-bar-wrapper">
                                <div className="skill-bar-header">
                                    <span className="skill-name">{skill.name}</span>
                                    <span className="skill-percentage">{skill.level}%</span>
                                </div>
                                <div className="skill-bar-container">
                                    <div
                                        className={`skill-bar ${isVisible ? 'animate' : ''}`}
                                        style={{
                                            width: isVisible ? `${skill.level}%` : '0%',
                                            background: `linear-gradient(90deg, ${skill.color}, ${skill.color}dd)`,
                                            transitionDelay: `${index * 0.1}s`
                                        }}
                                    >
                                        <div className="skill-bar-glow"></div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                    <div className="additional-skills">
                        <p><strong>Testing:</strong> Manual and Automated (Junit, Selenium)</p>
                        <p><strong>Core Concepts:</strong> DBMS, Data Structures, OOP</p>
                        <p><strong>Other:</strong> Basic experience in R language</p>
                    </div>
                </div>
                <div className="skill-category">
                    <h3>Tools & Technologies</h3>
                    <div className="tools-grid">
                        {tools.map((tool, index) => (
                            <div
                                key={index}
                                className={`tool-tag ${isVisible ? 'fade-in-scale' : ''}`}
                                style={{ transitionDelay: `${(skills.length + index) * 0.05}s` }}
                            >
                                {tool}
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Skills;
