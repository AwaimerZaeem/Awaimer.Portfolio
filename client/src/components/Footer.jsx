import React from 'react';
import './Footer.css';

const Footer = () => {
    const currentYear = new Date().getFullYear();
    
    const socialLinks = [
        { name: 'GitHub', url: 'https://github.com/AwaimerZaeem', icon: 'github' },
        { name: 'LinkedIn', url: 'https://www.linkedin.com/in/muhammad-awaimer-zaeem-884515334/', icon: 'linkedin' },
        { name: 'Email', url: 'mailto:awaimerzaeem488@gmail.com', icon: 'email' }
    ];

    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-main">
                    <div className="footer-section">
                        <h3>Muhammad Awaimer Zaeem</h3>
                        <p>Software Engineering Student passionate about building innovative solutions.</p>
                    </div>
                    <div className="footer-section">
                        <h4>Quick Links</h4>
                        <ul className="footer-links">
                            <li><a href="#home">Home</a></li>
                            <li><a href="#about">About</a></li>
                            <li><a href="#projects">Projects</a></li>
                            <li><a href="#contact">Contact</a></li>
                        </ul>
                    </div>
                    <div className="footer-section">
                        <h4>Connect</h4>
                        <div className="socials">
                            {socialLinks.map((social, index) => (
                                <a 
                                    key={index}
                                    href={social.url} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="social-link"
                                    aria-label={social.name}
                                >
                                    {social.name}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>
                <div className="footer-bottom">
                    <p>&copy; {currentYear} Muhammad Awaimer Zaeem. All rights reserved.</p>
                    <p className="footer-note">Built with React & ❤️</p>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
