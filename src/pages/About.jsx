import { Link } from "react-router-dom";

function About() {
  return (
    <div className="container mt-5 text-center">
      <h1>About</h1>
      <p className="text-muted">
        This app demonstrates React Router navigation.
      </p>

      <Link to="/" className="btn btn-dark mt-3">
        Go Back Home
      </Link>
    </div>
  );
}

export default About;