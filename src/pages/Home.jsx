import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="container text-center mt-5">
      <h1 className="mb-3">Welcome 👋</h1>
      <p className="text-muted">
        This is a React multi-page app using routing.
      </p>

      <div className="mt-4">
        <Link to="/about" className="btn btn-primary me-2">
          About
        </Link>

        <Link to="/users" className="btn btn-success">
          Users
        </Link>
      </div>
    </div>
  );
}

export default Home;