import { Link } from 'react-router-dom'

function About() {
  return (
    <div className="page">
      <h1>About This App</h1>
      <p>This app is built using React Router.</p>

      <Link to="/">⬅ Go Back Home</Link>
    </div>
  )
}

export default About
