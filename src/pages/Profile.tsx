import React from "react";
import '../../src/pages/profile.css'


const Profile: React.FC = () => {
  const fullname = localStorage.getItem("fullname");

  return (
    <div>
      <h1>Mon Profil</h1>
      <p>Bienvenue, Mme/Mr {fullname || "Utilisateur"} !</p>
    </div>
  );
};

export default Profile;
