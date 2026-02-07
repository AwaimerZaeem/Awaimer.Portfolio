import React, { useEffect } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import Contact from './components/Contact';
import Experience from './components/Experience';
import Education from './components/Education';
import Skills from './components/Skills';
import Services from './components/Services';
import Footer from './components/Footer';
import Particles from './components/Particles';

function App() {
    useEffect(() => {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -100px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        const sections = document.querySelectorAll('.page-section');
        sections.forEach(section => observer.observe(section));

        return () => {
            sections.forEach(section => observer.unobserve(section));
        };
    }, []);

    return (
        <div className="app">
            <Particles />
            <Navbar />
            <main className="main-content app-container">
                <section id="home" className="page-section">
                    <Hero />
                </section>
                <section id="about" className="page-section">
                    <About />
                </section>
                <section id="education" className="page-section">
                    <Education />
                </section>
                <section id="experience" className="page-section">
                    <Experience />
                </section>
                <section id="skills" className="page-section">
                    <Skills />
                </section>
                <section id="services" className="page-section">
                    <Services />
                </section>
                <section id="projects" className="page-section">
                    <Projects />
                </section>
                <section id="contact" className="page-section">
                    <Contact />
                </section>
            </main>
            <Footer />
        </div>
    );
}

export default App;
