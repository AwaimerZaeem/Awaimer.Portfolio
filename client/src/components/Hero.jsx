import { useEffect, useState } from 'react';
import './Hero.css';

const Hero = () => {
    const [displayedText, setDisplayedText] = useState('');
    const roles = ['Software Engineering Student', 'Full Stack Developer', 'Problem Solver', 'Tech Enthusiast'];
    const [currentRoleIndex, setCurrentRoleIndex] = useState(0);
    const [isDeleting, setIsDeleting] = useState(false);

    useEffect(() => {
        let timeout;
        const currentRole = roles[currentRoleIndex];
        
        if (!isDeleting && displayedText === currentRole) {
            timeout = setTimeout(() => setIsDeleting(true), 2000);
        } else if (isDeleting && displayedText === '') {
            setIsDeleting(false);
            setCurrentRoleIndex((prev) => (prev + 1) % roles.length);
        } else {
            const speed = isDeleting ? 50 : 100;
            timeout = setTimeout(() => {
                setDisplayedText(
                    isDeleting 
                        ? currentRole.substring(0, displayedText.length - 1)
                        : currentRole.substring(0, displayedText.length + 1)
                );
            }, speed);
        }

        return () => clearTimeout(timeout);
    }, [displayedText, isDeleting, currentRoleIndex, roles]);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <section id="hero" className="hero">
            <div className="container hero-content">
                <div className="hero-main">
                    <div className="hero-text-wrapper">
                        <p className="greeting">Hello, I'm</p>
                        <h1 className="hero-title">
                            <span className="highlight">Muhammad Awaimer Zaeem</span>
                        </h1>
                        <p className="subtitle typing-animation">
                            <span className="typing-prefix">I'm a </span>
                            <span className="typing-text">{displayedText}</span>
                            <span className="cursor">|</span>
                        </p>
                        <p className="hero-description">
                            I craft exceptional digital experiences through clean code and innovative design. 
                            Specializing in modern web technologies to build scalable, user-centric applications that make a difference.
                        </p>
                        <div className="hero-info">
                            <div className="info-item">
                                <span className="info-label">📍 Location</span>
                                <span className="info-value">Islamabad, Pakistan</span>
                            </div>
                            <div className="info-item">
                                <span className="info-label">💼 Available</span>
                                <span className="info-value">Available for work</span>
                            </div>
                        </div>
                        <div className="hero-buttons">
                            <button onClick={() => scrollToSection('projects')} className="btn btn-primary btn-animate">
                                <span>View My Work</span>
                                <svg className="btn-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                    <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                </svg>
                            </button>
                            <button onClick={() => scrollToSection('contact')} className="btn btn-secondary btn-animate">
                                <span>Get In Touch</span>
                            </button>
                            <a href="/AWAIMER_CV_FINAL.pdf" download className="btn btn-outline btn-animate">
                                <span>Download Resume</span>
                                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                                    <polyline points="7 10 12 15 17 10"></polyline>
                                    <line x1="12" y1="15" x2="12" y2="3"></line>
                                </svg>
                            </a>
                        </div>
                    </div>
                    <div className="hero-code-block">
                        <div className="code-header">
                            <span className="code-dot red"></span>
                            <span className="code-dot yellow"></span>
                            <span className="code-dot green"></span>
                            <span className="code-filename">engineer.js</span>
                        </div>
                        <div className="code-content">
                            <div className="code-line">
                                <span className="code-keyword">const</span> engineer = {'{'}
                            </div>
                            <div className="code-line indent">
                                <span className="code-property">name</span>: <span className="code-string">"Muhammad Awaimer Zaeem"</span>,
                            </div>
                            <div className="code-line indent">
                                <span className="code-property">roles</span>: [
                            </div>
                            <div className="code-line indent-2">
                                <span className="code-string">"Software Engineering Student"</span>,
                            </div>
                            <div className="code-line indent-2">
                                <span className="code-string">"Full Stack Developer"</span>,
                            </div>
                            <div className="code-line indent-2">
                                <span className="code-string">"Problem Solver"</span>
                            </div>
                            <div className="code-line indent">
                                ],
                            </div>
                            <div className="code-line indent">
                                <span className="code-property">skills</span>: [
                            </div>
                            <div className="code-line indent-2">
                                <span className="code-string">"React"</span>, <span className="code-string">"Node.js"</span>, <span className="code-string">"Python"</span>,
                            </div>
                            <div className="code-line indent-2">
                                <span className="code-string">"C++"</span>, <span className="code-string">"Java"</span>, <span className="code-string">"SQL"</span>
                            </div>
                            <div className="code-line indent">
                                ],
                            </div>
                            <div className="code-line indent">
                                <span className="code-property">passion</span>: <span className="code-string">"Building innovative solutions"</span>,
                            </div>
                            <div className="code-line indent">
                                <span className="code-property">available</span>: <span className="code-boolean">true</span>
                            </div>
                            <div className="code-line">
                                {'}'};
                            </div>
                            <div className="code-line">
                                <span className="code-keyword">export</span> <span className="code-keyword">default</span> engineer;
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="hero-background">
                <div className="floating-shapes">
                    <div className="shape shape-1"></div>
                    <div className="shape shape-2"></div>
                    <div className="shape shape-3"></div>
                </div>
            </div>
        </section>
    );
};

export default Hero;
