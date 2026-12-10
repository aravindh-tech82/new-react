import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <nav className="navbar navbar-dark bg-primary p-3">
        <h3 className="text-white">Student Portal</h3>
        <div>
          <a href="#home" className="text-white me-3">Home</a>
          <a href="#services" className="text-white me-3">Services</a>
          <a href="#contact" className="text-white">Contact</a>
        </div>
      </nav>

      <div id="home" className="text-center bg-light p-5">
        <h1>Welcome to Student Portal</h1>
        <p>Manage student information easily.</p>
        <a href="#services" className="btn btn-primary">Learn More</a>
      </div>

      <div id="services" className="container my-4">
        <h2 className="text-center">Our Services</h2>
        <div className="row text-center">

          <div className="col-md-4 p-3">
            <div className="card p-3">
              <h4>Student Records</h4>
              <p>Manage student details.</p>
              <button className="btn btn-primary">View Records</button>
            </div>
          </div>

          <div className="col-md-4 p-3">
            <div className="card p-3">
              <h4>Attendance</h4>
              <p>Check attendance.</p>
              <button className="btn btn-success">View Attendance</button>
            </div>
          </div>

          <div className="col-md-4 p-3">
            <div className="card p-3">
              <h4>Examination</h4>
              <p>Check examination results.</p>
              <button className="btn btn-warning">View Results</button>
            </div>
          </div>

        </div>
      </div>

      <div id="contact" className="bg-light text-center p-4">
        <h2>Contact Us</h2>
        <p>Email: studentportal@gmail.com</p>
        <p>Phone: 9876543210</p>
        <p>Address: Coimbatore</p>
      </div>

      <footer className="bg-dark text-white text-center p-3">
        © 2026 Student Portal. All Rights Reserved.
      </footer>
    </>
  )


  return (
    <>
      <section id="center">
        <div className="hero">
          <img src={heroImg} className="base" width="170" height="179" alt="" />
          <img src={reactLogo} className="framework" alt="React logo" />
          <img src={viteLogo} className="vite" alt="Vite logo" />
        </div>
        <div>
          <h1>Get started</h1>
          <p>
            Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
          </p>
        </div>
        <button
          type="button"
          className="counter"
          onClick={() => setCount((count) => count + 1)}
        >
          Count is {count}
        </button>
      </section>

      <div className="ticks"></div>

      <section id="next-steps">
        <div id="docs">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#documentation-icon"></use>
          </svg>
          <h2>Documentation</h2>
          <p>Your questions, answered</p>
          <ul>
            <li>
              <a href="https://vite.dev/" target="_blank">
                <img className="logo" src={viteLogo} alt="" />
                Explore Vite
              </a>
            </li>
            <li>
              <a href="https://react.dev/" target="_blank">
                <img className="button-icon" src={reactLogo} alt="" />
                Learn more
              </a>
            </li>
          </ul>
        </div>
        <div id="social">
          <svg className="icon" role="presentation" aria-hidden="true">
            <use href="/icons.svg#social-icon"></use>
          </svg>
          <h2>Connect with us</h2>
          <p>Join the Vite community</p>
          <ul>
            <li>
              <a href="https://github.com/vitejs/vite" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#github-icon"></use>
                </svg>
                GitHub
              </a>
            </li>
            <li>
              <a href="https://chat.vite.dev/" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#discord-icon"></use>
                </svg>
                Discord
              </a>
            </li>
            <li>
              <a href="https://x.com/vite_js" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#x-icon"></use>
                </svg>
                X.com
              </a>
            </li>
            <li>
              <a href="https://bsky.app/profile/vite.dev" target="_blank">
                <svg
                  className="button-icon"
                  role="presentation"
                  aria-hidden="true"
                >
                  <use href="/icons.svg#bluesky-icon"></use>
                </svg>
                Bluesky
              </a>
            </li>
          </ul>
        </div>
      </section>

      <div className="ticks"></div>
      <section id="spacer"></section>
    </>
  )
}

export default App
