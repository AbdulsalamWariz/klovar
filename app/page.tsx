import Navbar from '../components/Navbar';
import Hero from '../components/Hero';
import Projects from '../components/Projects';
import About from '../components/About';
import Skills from '../components/Skills';
import Contact from '../components/Contact';

export default function Home() {
    return (
        <>
            <div className="flex flex-col md:p-10 min-h-screen md:h-screen z-10 pt-6 pr-6 pb-6 pl-6 relative">
                <Navbar />
                <Hero />
            </div>

            <main className="relative flex flex-col w-full">
                <Projects />
                <About />
                <Skills />
                <Contact />
            </main>
        </>
    );
}
