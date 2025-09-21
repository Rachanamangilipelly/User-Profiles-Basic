import React, { useState, useEffect } from "react";
import UserCard from "./UserCard";
import "./App.css";

function App() {
  const [users, setUsers] = useState([]); // Store user data
  const [loading, setLoading] = useState(true); // Loading state

  useEffect(() => {
    // Fetch user data on component mount
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        return response.json();
      })
      .then((data) => {
        setUsers(data);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error fetching users:", error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="container my-5">
      <h1 className="mb-4 text-center">User  Profiles</h1>

      {loading ? (
        <div className="spinner">
          <div className="double-bounce1"></div>
          <div className="double-bounce2"></div>
        </div>
      ) : (
        <div className="row">
          {users.map((user) => (
            <div key={user.id} className="col-md-4">
              <UserCard user={user} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default App;