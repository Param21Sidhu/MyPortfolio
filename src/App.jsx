import Header from './components/layout/Header'

function App() {
  return (
    <>
      <Header />

      <main>
        <section id="home" className="container">
          <h1>Paramveer Singh Sidhu</h1>
          <p>Software Engineering Student</p>
        </section>

        <section id="skills" className="container">
          <h2>Skills</h2>
        </section>

        <section id="education" className="container">
          <h2>Education</h2>
        </section>

        <section id="experience" className="container">
          <h2>Experience</h2>
        </section>

        <section id="projects" className="container">
          <h2>Projects</h2>
        </section>

        <section id="achievements" className="container">
          <h2>Achievements</h2>
        </section>

        <section id="contact" className="container">
          <h2>Contact</h2>
        </section>
      </main>
    </>
  )
}

export default App