import { Link } from "react-router-dom";

const users = [
  { id: 1, name: "Arya Devi", email: "arya@example.com" },
  { id: 2, name: "Jancy Johny", email: "jancy@example.com" },
  { id: 3, name: "Amritha Shaji", email: "amritha@example.com" }
];

function Users() {
  return (
    <div className="container mt-5">
      <h2 className="mb-4">Users List</h2>

      <div className="row">
        {users.map((user) => (
          <div className="col-md-4 mb-3" key={user.id}>
            <div className="card shadow-sm">
              <div className="card-body">
                <h5>{user.name}</h5>
                <p className="text-muted">{user.email}</p>

                <Link
                  to={`/users/${user.id}`}
                  className="btn btn-outline-primary btn-sm"
                >
                  View Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Users;