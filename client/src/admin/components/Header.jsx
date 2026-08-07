import { FiMenu, FiBell, FiUser } from "react-icons/fi";

const Header = ({ setOpen }) => {
  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-6">

      {/* Left */}
      <div className="flex items-center gap-4">

        <button
          onClick={() => setOpen(true)}
          className="lg:hidden text-2xl"
        >
          <FiMenu />
        </button>

        <h2 className="text-2xl font-bold">
          Admin Dashboard
        </h2>

      </div>

      {/* Right */}
      <div className="flex items-center gap-6">

        <button className="relative">

          <FiBell className="text-2xl" />

          <span className="absolute -top-2 -right-2 w-5 h-5 rounded-full bg-red-500 text-white text-xs flex items-center justify-center">

            2

          </span>

        </button>

        <div className="flex items-center gap-3">

          <div className="w-10 h-10 rounded-full bg-green-600 text-white flex items-center justify-center">

            <FiUser />

          </div>

          <div className="hidden sm:block">

            <p className="font-semibold">
              Admin
            </p>

            <p className="text-sm text-gray-500">
              administrator
            </p>

          </div>

        </div>

      </div>

    </header>
  );
};

export default Header;