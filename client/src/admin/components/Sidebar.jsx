import {
  FiGrid,
  FiShoppingBag,
  FiList,
  FiUsers,
  FiShoppingCart,
  FiTag,
  FiLogOut,
} from "react-icons/fi";

import { Link, NavLink, useNavigate } from "react-router-dom";

const Sidebar = () => {

  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/admin/login");
  };
  const menus = [
    {
      name: "Dashboard",
      path: "/admin",
      icon: <FiGrid />,
    },
    {
      name: "Categories",
      path: "/admin/categories",
      icon: <FiList />,
    },
    {
      name: "Products",
      path: "/admin/products",
      icon: <FiShoppingBag />,
    },
    {
      name: "Orders",
      path: "/admin/orders",
      icon: <FiShoppingCart />,
    },
    {
      name: "Customers",
      path: "/admin/customers",
      icon: <FiUsers />,
    },
    {
      name: "Coupons",
      path: "/admin/coupons",
      icon: <FiTag />,
    },
  ];

  return (
    <aside className="w-64 bg-green-700 text-white min-h-screen">

      <div className="p-5 border-b border-green-600">

        <Link
          to="/admin"
          className="text-2xl font-bold"
        >
          Amit Kirana
        </Link>

      </div>

      <nav className="p-4 space-y-2">

        {menus.map((menu) => (

          <NavLink
            key={menu.path}
            to={menu.path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg transition ${isActive
                ? "bg-white text-green-700"
                : "hover:bg-green-600"
              }`
            }
          >
            {menu.icon}
            {menu.name}
          </NavLink>

        ))}

      </nav>

      <div className="absolute bottom-5 w-64 px-4">

        <button
          onClick={handleLogout}
          className="flex items-center gap-3 w-full px-4 py-3 rounded-lg hover:bg-red-600 transition"
        >
          <FiLogOut />
          Logout
        </button>

      </div>

    </aside>
  );
};

export default Sidebar;