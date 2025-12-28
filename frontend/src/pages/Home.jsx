import Hero from '../components/Hero';
import Partners from '../components/Partners';
import About from '../components/About';
import Services from '../components/Services';
import News from '../components/News';
import Contact from '../components/Contact';

export default function Home() {
    return (
        <>
            <Hero />
            <Partners />
            <About />
            <Services />
            <News isHome={true} />
            <Contact />
        </>
    );
}
