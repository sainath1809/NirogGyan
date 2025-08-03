// src/components/Navbar.tsx
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {
  return (
    <nav className="bg-blue-600 text-white px-4 py-3 shadow-md flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold">
        NirogGyan
      </Link>

      <div className="space-x-6 text-lg">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? 'font-semibold underline' : 'hover:underline'
          }
        >
          Home
        </NavLink>
        <NavLink
          to="/book"
          className={({ isActive }) =>
            isActive ? 'font-semibold underline' : 'hover:underline'
          }
        >
          Book Appointment
        </NavLink>
        <NavLink
          to="/appointments"
          className={({ isActive }) =>
            isActive ? 'font-semibold underline' : 'hover:underline'
          }
        >
          Appointments
        </NavLink>
      </div>
    </nav>
  );
};

export default Navbar;
