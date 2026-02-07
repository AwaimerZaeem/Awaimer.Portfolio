import React, { useEffect, useRef, useState } from 'react';
import './About.css';

const About = () => {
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

    const stats = [
        { number: '4+', label: 'Projects Completed' },
        { number: '2+', label: 'Years Learning' },
        { number: '10+', label: 'Technologies' },
        { number: '100%', label: 'Dedication' }
    ];

    return (
        <section ref={sectionRef} id="about" className={`section-container glass ${isVisible ? 'fade-in-up' : ''}`}>
            <h2 className="section-title">About Me</h2>
            <div className="about-content">
                <div className="about-text">
                    <p className="about-intro">
                        🚀 Hey, I'm <strong>Muhammad Awaimer Zaeem</strong>!
                    </p>
                    <p>
                        I'm a Software Engineering student at FAST NUCES Islamabad, passionate about building scalable web applications 🚀 
                        and innovative software solutions. With hands-on experience in the MERN stack, C++, Python, Java, and modern development 
                        practices, I've worked on various projects ranging from console-based games to full-stack web applications.
                    </p>
                    <p>
                        I specialize in creating user-centric applications, implementing clean code principles, applying SDLC methodologies, 
                        and leveraging modern technologies to deliver reliable, production-ready solutions 🔥.
                    </p>
                    <div className="about-highlights">
                        <div className="highlight-item">
                            <span className="highlight-icon">💻</span>
                            <div>
                                <h4>Problem Solver</h4>
                                <p>I enjoy tackling complex challenges and finding elegant solutions</p>
                            </div>
                        </div>
                        <div className="highlight-item">
                            <span className="highlight-icon">🚀</span>
                            <div>
                                <h4>Continuous Learner</h4>
                                <p>Always exploring new technologies and best practices</p>
                            </div>
                        </div>
                        <div className="highlight-item">
                            <span className="highlight-icon">🤝</span>
                            <div>
                                <h4>Team Player</h4>
                                <p>Experienced in collaborative development and group projects</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="about-stats">
                    <h3>Quick Stats</h3>
                    <div className="stats-grid">
                        {stats.map((stat, index) => (
                            <div 
                                key={index} 
                                className={`stat-card ${isVisible ? 'fade-in-scale' : ''}`}
                                style={{ transitionDelay: `${index * 0.1}s` }}
                            >
                                <div className="stat-number">{stat.number}</div>
                                <div className="stat-label">{stat.label}</div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default About;
