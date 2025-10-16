import { useState } from "react";
import { Link } from "react-router-dom";

export default function Header() {
  const [open, setOpen] = useState(false);
  // const { pathname } = useLocation();
  const currentpPath = location.pathname;
  const toggleMenu = () => setOpen((prev) => !prev);
  const handleClick = () => {
    setOpen(false);
  };

  const menuItems = [
    { label: "Collection", path: "/" },
    { label: "New In", path: "/new-in" },
    { label: "About Us", path: "/about-us" },
    { label: "Sustainability", path: "/sus" },
  ];

  return (
    <div className='w-full'>
      <section className="w-full bg-white text-black h-38 flex flex-col justify-center fixed lg:static">
        <div className="w-full justify-between hidden lg:flex p-4">
          <div className="w-2/12 flex flex-col items-center">
            <h1 className="text-2xl font-bold">
              YPD
            </h1>
            <p>E-commerce</p>
          </div>

          <div className="flex gap-4 items-center">
            <p>Collection</p>
            <p>New In</p>
            <p>About Us</p>
            <p>Sustainability</p>
          </div>

          <div className="flex gap-4 items-center">
            <p> <i className="fa-solid fa-user text-black"></i> </p>
            <p> <i className="fa-solid fa-heart text-black"></i> </p>
            <p> <i className="fa-solid fa-bag-shopping text-black"></i> </p>
          </div>
        </div>

        {/* sm nav */}
        <div className="fixed top-0 bg-white z-30 flex items-center justify-between w-full gap-2 pr-2 lg:hidden p-4">
          <button onClick={toggleMenu} className="relative cursor-pointer">
            <div className="relative flex flex-col justify-between w-5 h-3 mt-1">
              <span
                className={`hamburger-menu ${open ? "rotate-45 translate-y-1.5" : ""
                  }`}
              ></span>
              <span
                className={`hamburger-menu ${open ? "opacity-0" : "opacity-100"
                  }`}
              ></span>
              <span
                className={`hamburger-menu ${open ? "-rotate-45 -translate-y-1" : ""
                  }`}
              ></span>
            </div>
          </button>

          <div className="flex flex-col items-center h-full">
            <h1 className="text-2xl font-bold">
              YPD
            </h1>
            <p className="text-nowrap">E-commerce</p>
          </div>

          <div className="flex gap-4 items-center">
            <p> <i className="fa-solid fa-heart text-black"></i> </p>
            <p> <i className="fa-solid fa-bag-shopping text-black"></i> </p>
          </div>
        </div>

        {/* Dropdown Menu */}
        <div
          className={`lg:hidden fixed top-0 left-0 w-full h-full bg-white/40 backdrop-blur-xl z-10 duration-300 ${open ? "translate-x-0" : "translate-x-full hidden"
            }`}
        >
          <div className="px-6 mt-24 space-y-4 text-lg text-black">
            {menuItems.map((item, index) => (
              <Link
                to={item.path}
                key={index}
                onClick={handleClick}
                className={`cursor-pointer flex justify-center items-center h-10 rounded-xl hover:bg-white hover:border border-black ${currentpPath === item.path ? "font-bold bg-white border" : ""
                  }`}
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>

      </section>
    </div>
  );
}
