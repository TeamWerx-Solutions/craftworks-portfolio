import { Routes, Route } from 'react-router-dom'
import Nav from './components/Nav.jsx'
import Footer from './components/Footer.jsx'
import Home from './pages/Home.jsx'
import Projects from './pages/Projects.jsx'
import ProjectDetail from './pages/ProjectDetail.jsx'
import Quote from './pages/Quote.jsx'
import About from './pages/About.jsx'
import Testimonials from './pages/Testimonials.jsx'

export default function App() {
  return (
    <>
      <Nav />
      <main style={{ paddingTop: 'var(--nav-h)' }}>
        <Routes>
          <Route path="/"                  element={<Home />} />
          <Route path="/projects"          element={<Projects />} />
          <Route path="/projects/:id"      element={<ProjectDetail />} />
          <Route path="/quote"             element={<Quote />} />
          <Route path="/about"             element={<About />} />
          <Route path="/testimonials"      element={<Testimonials />} />
        </Routes>
      </main>
      <Footer />
    </>
  )
}
