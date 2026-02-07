import { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import './Navbar.css';

const Navbar = () => {
    const [activeSection, setActiveSection] = useState('home');
    const [scrollProgress, setScrollProgress] = useState(0);
    const [isScrolled, setIsScrolled] = useState(false);
    const { theme, toggleTheme } = useTheme();

    useEffect(() => {
        const handleScroll = () => {
            const sections = ['home', 'about', 'education', 'experience', 'skills', 'services', 'projects', 'contact'];
            const scrollPosition = window.scrollY + 150;

            for (let i = sections.length - 1; i >= 0; i--) {
                const section = document.getElementById(sections[i]);
                if (section && section.offsetTop <= scrollPosition) {
                    setActiveSection(sections[i]);
                    break;
                }
            }

            // Scroll progress
            const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
            const scrolled = (window.scrollY / windowHeight) * 100;
            setScrollProgress(scrolled);
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const scrollToSection = (sectionId) => {
        const element = document.getElementById(sectionId);
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    };

    return (
        <>
            <div className="scroll-progress" style={{ width: `${scrollProgress}%` }}></div>
            <nav className={`navbar glass ${isScrolled ? 'scrolled' : ''}`}>
                <div className="app-container nav-content">
                    <h1 className="logo" onClick={() => scrollToSection('home')} style={{ cursor: 'pointer' }}>Portfolio</h1>
                    <ul className="nav-links">
                        <li>
                            <a
                                href="#home"
                                onClick={(e) => { e.preventDefault(); scrollToSection('home'); }}
                                className={activeSection === 'home' ? 'active' : ''}
                            >
                                Home
                            </a>
                        </li>
                        <li>
                            <a
                                href="#about"
                                onClick={(e) => { e.preventDefault(); scrollToSection('about'); }}
                                className={activeSection === 'about' ? 'active' : ''}
                            >
                                About
                            </a>
                        </li>
                        <li>
                            <a
                                href="#education"
                                onClick={(e) => { e.preventDefault(); scrollToSection('education'); }}
                                className={activeSection === 'education' ? 'active' : ''}
                            >
                                Education
                            </a>
                        </li>
                        <li>
                            <a
                                href="#experience"
                                onClick={(e) => { e.preventDefault(); scrollToSection('experience'); }}
                                className={activeSection === 'experience' ? 'active' : ''}
                            >
                                Experience
                            </a>
                        </li>
                        <li>
                            <a
                                href="#skills"
                                onClick={(e) => { e.preventDefault(); scrollToSection('skills'); }}
                                className={activeSection === 'skills' ? 'active' : ''}
                            >
                                Skills
                            </a>
                        </li>
                        <li>
                            <a
                                href="#services"
                                onClick={(e) => { e.preventDefault(); scrollToSection('services'); }}
                                className={activeSection === 'services' ? 'active' : ''}
                            >
                                Services
                            </a>
                        </li>
                        <li>
                            <a
                                href="#projects"
                                onClick={(e) => { e.preventDefault(); scrollToSection('projects'); }}
                                className={activeSection === 'projects' ? 'active' : ''}
                            >
                                Projects
                            </a>
                        </li>
                        <li>
                            <a
                                href="#contact"
                                onClick={(e) => { e.preventDefault(); scrollToSection('contact'); }}
                                className={activeSection === 'contact' ? 'active' : ''}
                            >
                                Contact
                            </a>
                        </li>
                    </ul>
                    <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
                        {theme === 'dark' ? (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <circle cx="12" cy="12" r="5"></circle>
                                <line x1="12" y1="1" x2="12" y2="3"></line>
                                <line x1="12" y1="21" x2="12" y2="23"></line>
                                <line x1="4.22" y1="4.22" x2="5.64" y2="5.64"></line>
                                <line x1="18.36" y1="18.36" x2="19.78" y2="19.78"></line>
                                <line x1="1" y1="12" x2="3" y2="12"></line>
                                <line x1="21" y1="12" x2="23" y2="12"></line>
                                <line x1="4.22" y1="19.78" x2="5.64" y2="18.36"></line>
                                <line x1="18.36" y1="5.64" x2="19.78" y2="4.22"></line>
                            </svg>
                        ) : (
                            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
                            </svg>
                        )}
                    </button>
                </div>
            </nav>
        </>
    );
};

export default Navbar;
