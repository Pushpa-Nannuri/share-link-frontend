import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/Home.css";
import group2 from "../assets/group 2.png";
import sharelock from "../assets/sharelock.png";
import vector from "../assets/vector.png";
import vector2 from "../assets/Vector (2).png";

const Home = () => {
  const navigate = useNavigate();

  const bgImages = [
    "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1500534623283-312aade485b7?auto=format&fit=crop&w=1920&q=80",
    "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=1920&q=80",
  ];

  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % bgImages.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [bgImages.length]);

  return (
    <div className="container">
      {/* Background layers for fade + 3D effect */}
      {bgImages.map((img, index) => (
        <div
          key={index}
          className={`bg-image ${index === currentIndex ? "active" : ""}`}
          style={{ backgroundImage: `url('${img}')` }}
        ></div>
      ))}

      <div className="top-right-nav">
        <div className="nav-item" onClick={() => navigate("/login")}>
          <img src={vector} alt="Login Icon" className="icon" />
          <span>Login</span>
        </div>
        <div className="divider"></div>
        <div className="nav-item" onClick={() => navigate("/signup")}>
          <img src={vector2} alt="Sign Up Icon" className="icon" />
          <span>Sign Up</span>
        </div>
      </div>

      <img src={group2} alt="Group Icon" className="group2" />
      <img src={sharelock} alt="Sharelock Logo" className="sharelock" />
      <div className="ellipse"></div>

      <div className="confidential-text">
        Confidential
        <br />
        Sharing Made Simple
      </div>

      <div className="description-text">
        Share URLs, documents, PDFs, and images securely with view-only links.
        Control access, block downloads, set expiry dates—keeping your files
        safe and sharing simple.
      </div>

      <div className="new-element"></div>
      <div className="another-element"></div>
      <div className="send-documents">Send Documents</div>
      <div className="share-url">Share Url</div>
    </div>
  );
};

export default Home;
