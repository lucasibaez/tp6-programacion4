import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar() {

  const [open, setOpen] = useState(false);

  return (

    <nav className="bg-blue-600 text-white p-4">

      <div className="flex justify-between items-center">

        <h1 className="font-bold">
          Registro Eventos
        </h1>

        {/* BOTÓN BURGER */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>

        {/* LINKS DESKTOP */}
        <div className="hidden md:flex gap-4">

          <Link to="/">Home</Link>

          <Link to="/nuevo">Nuevo</Link>

        </div>

      </div>

      {/* MENÚ MOBILE */}
      {
        open && (
          <div className="flex flex-col gap-2 mt-2 md:hidden">

            <Link
              to="/"
              onClick={() => setOpen(false)}
            >
              Home
            </Link>

            <Link
              to="/nuevo"
              onClick={() => setOpen(false)}
            >
              Nuevo
            </Link>

          </div>
        )
      }

    </nav>

  );
}