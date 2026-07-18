import React from "react";
import { Link, useLocation } from "react-router-dom";

const links = [
  { to: "/workshops", label: "Workshops" },
  { to: "/students", label: "Students" },
  { to: "/registrations", label: "Registrations" },
  { to: "/attendance", label: "Attendance" },
  { to: "/certificates", label: "Certificates" },
];

export default function Navbar() {
  const location = useLocation();
  return (
    <div className="navbar">
      <h1>🎓 Workshop Registration Portal</h1>
      <nav>
        {links.map((l) => (
          <Link
            key={l.to}
            to={l.to}
            style={{
              fontWeight: location.pathname.startsWith(l.to) ? 700 : 500,
              textDecoration: location.pathname.startsWith(l.to) ? "underline" : "none",
            }}
          >
            {l.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
