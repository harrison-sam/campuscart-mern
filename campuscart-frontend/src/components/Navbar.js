import { Link } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

function Navbar() {
  const { user, logout } = useContext(AuthContext);

  return (
    <nav className="bg-white shadow-md px-8 py-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold text-blue-600">
        CampusCart
      </Link>

      <div className="space-x-6 flex items-center">
        <Link to="/cart" className="text-gray-700 hover:text-blue-600">
          Cart
        </Link>

        {user && user.role === "admin" && (
          <Link
            to="/admin"
            className="text-purple-600 font-semibold"
          >
            Admin
          </Link>
        )}

        {user ? (
          <>
            <Link
              to="/orders"
              className="text-gray-700 hover:text-blue-600"
            >
              Orders
            </Link>

            <span className="text-gray-700 font-medium">
              {user.name}
            </span>

            <button
              onClick={logout}
              className="text-red-500 hover:text-red-700"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              to="/login"
              className="text-gray-700 hover:text-blue-600"
            >
              Login
            </Link>
            <Link
              to="/register"
              className="text-gray-700 hover:text-blue-600"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
