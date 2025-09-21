import React from "react";

const UserCard = ({ user }) => {
  // Generate avatar URL dynamically
  const avatarUrl = `https://avatars.dicebear.com/v2/avataaars/${encodeURIComponent(
    user.username
  )}.svg?options[mood][]=happy`;

  return (
    <div className="card mb-4 shadow-sm">
      <img
        src={avatarUrl}
        className="card-img-top"
        alt={`${user.username} avatar`}
        style={{ height: "200px", objectFit: "contain", background: "#f0f0f0" }}
      />
      <div className="card-body">
        <h5 className="card-title">{user.name}</h5>
        <p className="card-text">
          <strong>Username:</strong> {user.username}
          <br />
          <strong>Email:</strong> {user.email}
          <br />
          <strong>Phone:</strong> {user.phone}
          <br />
          <strong>Website:</strong>{" "}
          <a href={`http://${user.website}`} target="_blank" rel="noreferrer">
            {user.website}
          </a>
          <br />
          <strong>Company:</strong> {user.company.name}
          <br />
          <strong>Address:</strong> {user.address.suite}, {user.address.street},{" "}
          {user.address.city} - {user.address.zipcode}
        </p>
      </div>
    </div>
  );
};

export default UserCard;