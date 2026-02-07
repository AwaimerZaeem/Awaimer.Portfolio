import React, { useEffect, useRef, useState } from 'react';
import './Experience.css';

const Experience = () => {
    const [visibleItems, setVisibleItems] = useState([]);
    const sectionRef = useRef(null);

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const itemIndex = parseInt(entry.target.dataset.index);
                        setVisibleItems(prev => {
                            if (!prev.includes(itemIndex)) {
                                return [...prev, itemIndex];
                            }
                            return prev;
                        });
                    }
                });
            },
            { threshold: 0.2 }
        );

        const items = sectionRef.current?.querySelectorAll('.timeline-item');
        items?.forEach(item => observer.observe(item));

        return () => {
            items?.forEach(item => observer.unobserve(item));
        };
    }, []);

    const experiences = [
        { title: "Society Management", desc: "Gained a lot of experience of management by participating in the societies within the university." },
        { title: "Communication", desc: "Enhanced communication abilities whilst volunteering at different social and tech events." },
        { title: "Time Management", desc: "Developed excellent time management skills during university studies." },
        { title: "Team Work", desc: "Gained valuable team working experience by participating in multiple group projects." },
        { title: "Merit Certificates (NASCON, DEENFEST)", desc: "Received multiple merit and appreciation certificates in different social and tech events. (2022-2024)" },
        { title: "Society Participation", desc: "Active participation and management experience in various university societies. (2022-Present)" }
    ];

    return (
        <section ref={sectionRef} id="experience" className="section-container glass">
            <h2 className="section-title fade-in-up">Experience & Achievements</h2>
            <div className="timeline">
                {experiences.map((exp, index) => (
                    <div
                        key={index}
                        data-index={index}
                        className={`timeline-item ${visibleItems.includes(index) ? 'slide-in-right' : ''}`}
                        style={{ transitionDelay: `${index * 0.1}s` }}
                    >
                        <div className="timeline-marker"></div>
                        <div className="timeline-content">
                            <h3>{exp.title}</h3>
                            <p className="timeline-place">{exp.desc}</p>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Experience;
