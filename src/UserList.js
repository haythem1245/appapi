import React, { useEffect, useState } from "react";
import axios from "axios";

function UserList() {
  const [listOfUser, setListOfUser] = useState([]);

  useEffect(() => {
    // Récupérer les données depuis l’API
    axios
      .get("https://jsonplaceholder.typicode.com/users")
      .then((response) => {
        setListOfUser(response.data);
      })
      .catch((error) => {
        console.error("Erreur lors de la récupération des utilisateurs :", error);
      });
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>👥 Liste des Utilisateurs</h1>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {listOfUser.map((user) => (
          <li
            key={user.id}
            style={{
              background: "#f4f4f4",
              margin: "10px 0",
              padding: "10px",
              borderRadius: "8px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h2>{user.name}</h2>
            <p>
              📧 <strong>Email :</strong> {user.email}
            </p>
            <p>
              📍 <strong>Ville :</strong> {user.address.city}
            </p>
            <p>
              📞 <strong>Téléphone :</strong> {user.phone}
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default UserList;
