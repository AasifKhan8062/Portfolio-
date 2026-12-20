import React from "react";
import Certification from "../components/Certification/Certification.jsx";
import "./Achievement.css";

const achievements = [
  {
    name: "AWS Certification",
    field: "Cloud Computing",
    link: "YOUR_CERTIFICATE_LINK",
  },
  {
    name: "Python Certification",
    field: "Programming",
    link: "YOUR_CERTIFICATE_LINK",
  },
  {
    name: "AI Certification",
    field: "Artificial Intelligence",
    link: "YOUR_CERTIFICATE_LINK",
  },
];

function Achievement() {
  return (
    <section className="achievement-section" id="achievements">
      <h1 className="achievement-title">Achievements</h1>

      <div className="achievement-grid">
        {achievements.map((item) => (
          <Certification
            key={item.name}
            name={item.name}
            field={item.field}
            link={item.link}
          />
        ))}
      </div>
    </section>
  );
}

export default Achievement;