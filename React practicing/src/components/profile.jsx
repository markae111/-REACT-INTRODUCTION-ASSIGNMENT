import React from "react";
import "./profile.css";

const Profile = () => {
  const age = 80;
  const location = "Benin City, Edo State.";
  const status = "Student";

  return (
    <div className="profileComp">
      Hi, I reside at {location}, I am {age} years of age, and I am a "{status}".
    </div>
  );
};

export default Profile;
