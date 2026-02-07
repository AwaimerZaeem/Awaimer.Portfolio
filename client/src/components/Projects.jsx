import React, { useEffect, useRef, useState } from 'react';
import './Projects.css';

const Projects = () => {
    const [visibleCards, setVisibleCards] = useState([]);
    const sectionRef = useRef(null);

    const projects = [
        {
            id: 1,
            title: "Ludo and Chess Game",
            description: "Made Ludo and Chess game (Console based) using C++ programming as a semester project. Managed multiplayer functionality, allowing real-time gameplay between users.",
            longDescription: "A comprehensive console-based game application featuring both Ludo and Chess. Implemented game logic, turn-based mechanics, and multiplayer support. Used object-oriented programming principles for clean code architecture.",
            tech: ["C++", "Console", "OOP", "Game Development"],
            image: "https://images.unsplash.com/photo-1606092195730-5d7b9af1efc5?w=800&h=600&fit=crop&q=80",
            github: "https://github.com/AwaimerZaeem",
            live: "#",
            category: "Game Development"
        },
        {
            id: 2,
            title: "Hospital Management System",
            description: "Developed a Hospital Management System as part of a Software Engineering course project. Applied SDLC principles, including requirements gathering, design, implementation, and testing.",
            longDescription: "A complete hospital management solution following Software Development Life Cycle (SDLC) principles. Includes patient management, appointment scheduling, staff management, and reporting features. Applied agile methodologies and thorough testing.",
            tech: ["SDLC", "Software Engineering", "Database", "System Design"],
            image: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop&q=80",
            github: "https://github.com/AwaimerZaeem",
            live: "#",
            category: "System Development"
        },
        {
            id: 3,
            title: "Forever E-commerce Website",
            description: "Worked on a full-stack E-commerce website with frontend and backend functionalities. Implemented key features including product management, cart system, checkout process, and order tracking.",
            longDescription: "A full-stack e-commerce platform with complete shopping functionality. Features include user authentication, product catalog, shopping cart, payment integration, order management, and admin dashboard. Built with modern web technologies for scalability.",
            tech: ["Full Stack", "Web Dev", "React", "Node.js", "Database"],
            image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=800&h=600&fit=crop&q=80",
            github: "https://github.com/AwaimerZaeem",
            live: "#",
            category: "Web Application"
        },
        {
            id: 4,
            title: "Social Media App",
            description: "Developed a social media app similar to Facebook using concepts of Object-Oriented Programming.",
            longDescription: "A social media platform implementing core features like user profiles, posts, comments, likes, and friend connections. Designed with OOP principles, featuring modular architecture and reusable components.",
            tech: ["OOP", "Social Media", "Java", "Database"],
            image: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=800&h=600&fit=crop&q=80",
            github: "https://github.com/AwaimerZaeem",
            live: "#",
            category: "Social Platform"
        }
    ];

    useEffect(() => {
        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        const cardId = parseInt(entry.target.dataset.cardId);
                        setVisibleCards(prev => {
                            if (!prev.includes(cardId)) {
                                return [...prev, cardId];
                            }
                            return prev;
                        });
                    }
                });
            },
            { threshold: 0.2 }
        );

        const cards = sectionRef.current?.querySelectorAll('.project-card');
        cards?.forEach(card => observer.observe(card));

        return () => {
            cards?.forEach(card => observer.unobserve(card));
        };
    }, []);

    return (
        <section ref={sectionRef} id="projects" className="projects-section glass">
            <div className="container">
                <h2 className="section-title fade-in-up">Projects</h2>
                <div className="projects-grid">
                    {projects.map((project, index) => (
                        <div 
                            key={project.id} 
                            data-card-id={project.id}
                            className={`project-card glass ${visibleCards.includes(project.id) ? 'slide-in' : ''}`}
                            style={{ transitionDelay: `${index * 0.15}s` }}
                        >
                            <div className="card-image-wrapper">
                                <div className="card-image" style={{ backgroundImage: `url(${project.image})` }}></div>
                                <div className="card-overlay"></div>
                            </div>
                            <div className="card-content">
                                <div className="project-category">{project.category}</div>
                                <h3>{project.title}</h3>
                                <p>{project.description}</p>
                                <div className="tech-tags">
                                    {project.tech.map((t, i) => (
                                        <span key={i} className="tag">{t}</span>
                                    ))}
                                </div>
                                <div className="project-links">
                                    <a href={project.github} className="project-link" target="_blank" rel="noopener noreferrer">
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                            <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"/>
                                        </svg>
                                        Code
                                    </a>
                                    {project.live && (
                                        <a href={project.live} className="project-link" target="_blank" rel="noopener noreferrer">
                                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                                <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path>
                                                <polyline points="15 3 21 3 21 9"></polyline>
                                                <line x1="10" y1="14" x2="21" y2="3"></line>
                                            </svg>
                                            Live
                                        </a>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;
