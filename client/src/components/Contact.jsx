import React, { useState, useEffect, useRef } from 'react';
import './Contact.css';

const Contact = () => {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [status, setStatus] = useState('');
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

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus('sending');

        try {
            const res = await fetch('http://localhost:3000/api/contact', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(formData)
            });
            const data = await res.json();
            if (data.success) {
                setStatus('success');
                setFormData({ name: '', email: '', message: '' });
            } else {
                setStatus('error');
            }
        } catch (err) {
            console.error(err);
            setStatus('error');
        }
    };

    return (
        <section ref={sectionRef} id="contact" className="contact-section">
            <div className="container">
                <h2 className={`section-title ${isVisible ? 'fade-in-up' : ''}`}>Let's Build Something Amazing</h2>
                <p className="contact-subtitle">Whether you have a project idea, need technical expertise, or want to collaborate, I'm here to help transform your vision into reality.</p>
                <div className="contact-wrapper">
                    <div className={`contact-form-container glass ${isVisible ? 'fade-in-scale' : ''}`}>
                    <form onSubmit={handleSubmit} className="contact-form">
                        <div className="form-group">
                            <label htmlFor="name">Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="email">Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="message">Message</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                required
                                rows="5"
                            ></textarea>
                        </div>
                        <button type="submit" className="btn btn-primary btn-animate" disabled={status === 'sending'}>
                            {status === 'sending' ? (
                                <>
                                    <span className="spinner"></span>
                                    <span>Sending...</span>
                                </>
                            ) : (
                                <>
                                    <span>Send Message</span>
                                    <svg className="btn-arrow" width="20" height="20" viewBox="0 0 20 20" fill="none">
                                        <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                    </svg>
                                </>
                            )}
                        </button>
                        {status === 'success' && <p className="success-msg animate-pop">✓ Message sent successfully!</p>}
                        {status === 'error' && <p className="error-msg animate-pop">✗ Failed to send. Please try again.</p>}
                    </form>
                    </div>
                    <div className={`contact-info glass ${isVisible ? 'fade-in-scale' : ''}`} style={{ transitionDelay: '0.2s' }}>
                        <h3>Get In Touch</h3>
                        <div className="contact-details">
                            <div className="contact-detail-item">
                                <span className="contact-icon">📧</span>
                                <div>
                                    <h4>Email</h4>
                                    <a href="mailto:awaimerzaeem488@gmail.com">awaimerzaeem488@gmail.com</a>
                                </div>
                            </div>
                            <div className="contact-detail-item">
                                <span className="contact-icon">📍</span>
                                <div>
                                    <h4>Location</h4>
                                    <p>Islamabad, Pakistan</p>
                                </div>
                            </div>
                            <div className="contact-detail-item">
                                <span className="contact-icon">💼</span>
                                <div>
                                    <h4>Availability</h4>
                                    <p>Available for work</p>
                                </div>
                            </div>
                        </div>
                        <div className="contact-socials">
                            <a href="https://github.com/AwaimerZaeem" target="_blank" rel="noopener noreferrer" className="contact-social-link">
                                GitHub
                            </a>
                            <a href="https://www.linkedin.com/in/muhammad-awaimer-zaeem-884515334/" target="_blank" rel="noopener noreferrer" className="contact-social-link">
                                LinkedIn
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Contact;
