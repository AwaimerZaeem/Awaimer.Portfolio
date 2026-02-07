import React, { useEffect, useRef, useState } from 'react';
import './Education.css';

const Education = () => {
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

    return (
        <section ref={sectionRef} className={`section-container glass ${isVisible ? 'fade-in-up' : ''}`}>
            <h2 className="section-title">My Path</h2>
            <h3 className="section-subtitle">Journey So Far</h3>
            <div className="timeline">
                <div className={`timeline-item ${isVisible ? 'slide-in-left' : ''}`} style={{ transitionDelay: '0.1s' }}>
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                        <div className="timeline-date">August 2022 - Present</div>
                        <h3>B.S. in Software Engineering</h3>
                        <p className="timeline-place">FAST NUCES ISLAMABAD</p>
                        <div className="timeline-tags">
                            <span className="timeline-tag">Software Engineering</span>
                            <span className="timeline-tag">Web Development</span>
                            <span className="timeline-tag">Programming</span>
                        </div>
                    </div>
                </div>
                <div className={`timeline-item ${isVisible ? 'slide-in-left' : ''}`} style={{ transitionDelay: '0.3s' }}>
                    <div className="timeline-marker"></div>
                    <div className="timeline-content">
                        <div className="timeline-date">2020 - 2022</div>
                        <h3>FSC (PRE Engineering)</h3>
                        <p className="timeline-place">ALIZIUM COLLEGE, LODHRAN</p>
                        <div className="timeline-tags">
                            <span className="timeline-tag">Pre-Engineering</span>
                            <span className="timeline-tag">Mathematics</span>
                            <span className="timeline-tag">Physics</span>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Education;
