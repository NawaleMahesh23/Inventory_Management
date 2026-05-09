import { NavLink } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 bg-gray-900 text-white min-h-screen p-5">
      <h1 className="text-2xl font-bold mb-10">
        Inventory
      </h1>

      <div className="flex flex-col gap-4">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `p-3 rounded-lg ${
              isActive
                ? "bg-blue-600"
                : "bg-gray-800"
            }`
          }
        >
          Dashboard
        </NavLink>

        <NavLink
          to="/products"
          className={({ isActive }) =>
            `p-3 rounded-lg ${
              isActive
                ? "bg-blue-600"
                : "bg-gray-800"
            }`
          }
        >
          Products
        </NavLink>

        <NavLink
          to="/orders"
          className={({ isActive }) =>
            `p-3 rounded-lg ${
              isActive
                ? "bg-blue-600"
                : "bg-gray-800"
            }`
          }
        >
          Orders
        </NavLink>
      </div>
    </div>
  );
}

export default Sidebar;