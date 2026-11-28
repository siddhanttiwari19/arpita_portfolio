import Navbar from './components/Navbar'
import Hero from './components/Hero'
import { About, Education, Experience, Projects, Certifications, Extra } from './components/Sections'
import Marquee from './components/Marquee'
import Gallery from './components/Gallery'
import Contact from './components/Contact'
import { P } from './data'
export default function App() {
  return (<>
    <Navbar />
    <main><Hero /><Marquee /><About /><Education /><Experience /><Projects /><Certifications /><Extra /><Gallery /><Contact /></main>
    <footer className="border-t border-line py-8 text-center mono text-xs text-muted">© {new Date().getFullYear()} {P.name} · All rights reserved</footer>
  </>)
}
