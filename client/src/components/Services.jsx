import React, { useEffect, useRef, useState } from 'react';
import './Services.css';

const Services = () => {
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

    const services = [
        {
            title: "Web Development",
            description: "Building responsive, modern web applications using React, Next.js, and cutting-edge technologies.",
            features: ["Responsive Design", "Performance Optimization", "SEO Friendly", "Modern Frameworks"],
            icon: "🌐"
        },
        {
            title: "Backend Development",
            description: "Developing robust server-side applications with secure APIs and database management.",
            features: ["RESTful APIs", "Database Design", "Authentication", "Cloud Integration"],
            icon: "⚙️"
        },
        {
            title: "Full Stack Solutions",
            description: "End-to-end development from frontend to backend, ensuring seamless integration and scalability.",
            features: ["MERN Stack", "System Architecture", "API Integration", "Deployment"],
            icon: "🚀"
        },
        {
            title: "Software Engineering",
            description: "Applying SDLC principles to design, develop, and maintain high-quality software solutions.",
            features: ["SDLC", "OOP", "Design Patterns", "Code Quality"],
            icon: "💻"
        }
    ];

    return (
        <section ref={sectionRef} id="services" className={`section-container glass ${isVisible ? 'fade-in-up' : ''}`}>
            <h2 className="section-title">My Services</h2>
            <div className="services-grid">
                {services.map((service, index) => (
                    <div 
                        key={`service-${index}`}
                        className={`service-card glass ${isVisible ? 'fade-in-scale visible' : ''}`}
                        style={{ 
                            transitionDelay: `${index * 0.1}s`,
                            opacity: isVisible ? 1 : 0,
                            transform: isVisible ? 'scale(1)' : 'scale(0.95)'
                        }}
                    >
                        <div className="service-icon">{service.icon}</div>
                        <h3>{service.title}</h3>
                        <p>{service.description}</p>
                        <ul className="service-features">
                            {service.features.map((feature, i) => (
                                <li key={i}>• {feature}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
        </section>
    );
};

export default Services;
