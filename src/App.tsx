import { useState, useEffect } from 'react';
import SmoothScroll from './components/core/SmoothScroll';
import CustomCursor from './components/core/CustomCursor';
import LoadingScreen from './components/core/LoadingScreen';
import ScrollProgress from './components/core/ScrollProgress';
import Navbar from './components/navigation/Navbar';
import NavDock from './components/navigation/NavDock';
import Footer from './components/Footer';

import ImageSequenceHero from './components/hero/ImageSequenceHero';
import HeroText from './components/hero/HeroText';
import EasterEggs from './components/core/EasterEggs';

import About from './components/sections/About';
import TechStack from './components/sections/TechStack';
import Experience from './components/sections/Experience';
import Projects from './components/sections/Projects';
import Achievements from './components/sections/Achievements';
import Contact from './components/sections/Contact';

function App() {
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        // Simulate initial loading for assets
        const timer = setTimeout(() => {
            setIsLoading(false);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    return (
        <>
            {isLoading ? (
                <LoadingScreen />
            ) : (
                <SmoothScroll>
                    <CustomCursor />
                    <ScrollProgress />
                    <Navbar />
                    <NavDock />
                    <EasterEggs />

                    <main>
                        {/* Hero Section */}
                        <section className="relative">
                            <ImageSequenceHero />
                            <HeroText />
                        </section>

                        <About />
                        <TechStack />
                        <Experience />
                        <Projects />
                        <Achievements />
                        <Contact />
                    </main>

                    <Footer />
                </SmoothScroll>
            )}
        </>
    );
}

export default App;
