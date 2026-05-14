import { useEffect, useState } from "react";

export default function App() {

  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data.slice(0, 5));
        setLoading(false);
      })
      .catch((err) => {
        setError("Error fetching data.");
        setLoading(false);
      });
  }, []);

  return (
    <div className="container">
      <h1>PELEC202 Finals Hands On Quiz 1</h1>
      <p>by Jodel Labios</p>
      <p>BSIT - 3B</p>


      <hr />

      {loading && <p>Loading...</p>}

      {error && <p className="error">{error}</p>}

      {!loading && !error && users.map((user) => (
        <div className="user-card" key={user.id}>
          <p><b>Name:</b> {user.name}</p>
          <p><b>Email:</b> {user.email}</p>
          <p><b>Company:</b> {user.company.name}</p>
        </div>
      ))}
    </div>
  );
}
