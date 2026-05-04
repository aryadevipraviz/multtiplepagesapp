import { useParams, useNavigate } from "react-router-dom";

const users = [
  { id: 1, name: "Arya Devi", email: "arya@example.com" },
  { id: 2, name: "Jancy Johny", email: "jancy@example.com" },
  { id: 3, name: "Amritha Shaji", email: "amritha@example.com" }
];

function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();

  const user = users.find((u) => u.id === parseInt(id));

  if (!user) {
    return <h2 className="text-danger text-center mt-5">User not found</h2>;
  }

  return (
    <div className="container mt-5">
      <div className="card p-4 shadow">
        <h3>{user.name}</h3>
        <p className="text-muted">{user.email}</p>

        <button
          onClick={() => navigate("/users")}
          className="btn btn-primary mt-3"
        >
          Go Back
        </button>
      </div>
    </div>
  );
}

export default UserDetail;