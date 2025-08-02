// src/UserList.js
import React, { useEffect, useState } from 'react';
import axios from 'axios';

const UserList = () => {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/users")
      .then((res) => setListOfUser(res.data))
      .catch((err) => console.log(err));
  }, []);

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2 style={{ textAlign: "center", color: "#4e4e4e" }}>Liste des Utilisateurs</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {listOfUser.map((user) => (
          <li key={user.id} style={{
            margin: "10px 0",
            padding: "15px",
            border: "1px solid #ddd",
            borderRadius: "8px",
            backgroundColor: "#f9f9f9"
          }}>
            <strong>{user.name}</strong> <br />
            📧 {user.email} <br />
            🌍 {user.address.city}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default UserList;
