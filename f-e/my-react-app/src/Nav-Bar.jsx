import React, { useState } from "react";




const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <header className={`absolute left-0 top-0 z-20 flex w-full items-center`}>
      <div className="container">
        <div className="relative -mx-4 flex items-center justify-between">
          <div className="w-60 max-w-full px-4">
            <div className="block w-full py-5">
              <div className="flex items-center ">
              <div className="w-17 h-11 ml-8 bg-blue-600 rounded-md flex items-center justify-center text-white font-bold text-2xl">
            CD
          </div>
              <div>

                <h1 className="text-2xl font-bold text-gray-800 tracking-tight mr-0">Contact Directory</h1>
              </div>
              </div>
             

            </div>
          </div>
          <div className="flex w-full items-center justify-between px-4">
  <div>
    <button
      onClick={() => setOpen(!open)}
      id="navbarToggler"
      className={`${
        open && "navbarTogglerActive"
      } absolute right-4 top-1/2 block -translate-y-1/2 rounded-lg px-3 py-[6px] ring-primary focus:ring-2 lg:hidden`}
    >
      <span className="relative my-[6px] block h-[2px] w-[30px] bg-gray-800"></span>
      <span className="relative my-[6px] block h-[2px] w-[30px] bg-gray-800"></span>
      <span className="relative my-[6px] block h-[2px] w-[30px] bg-gray-800"></span>
    </button>

    <nav
      id="navbarCollapse"
      className={`absolute right-4 top-full w-full max-w-[250px] rounded-lg bg-white px-6 py-5 shadow dark:bg-dark-2 lg:static lg:block lg:w-full lg:max-w-full lg:bg-transparent lg:shadow-none lg:dark:bg-transparent ${
        !open && "hidden"
      }`}
    >
      <ul className="block lg:flex text-lg font-medium   ">
        <li>
          <a
            href="/#"
            className="block px-4 py-2 text-gray-800 hover:text-indigo-700 lg:inline-block  transition transform hover:scale-105"
          >
            Home
          </a>
        </li>
        <li>
          <a
            href="#Features"
            className="block px-4 py-2 text-gray-800 hover:text-indigo-700  lg:inline-block  transition transform hover:scale-105"
          >
            Feature
          </a>
        </li>
        <li>
          <a
            href="#form"
            className="block px-4 py-2 text-gray-800 hover:text-indigo-700 lg:inline-block  transition transform hover:scale-105"
          >
            Form
          </a>
        </li>
        <li>
          <a
            href="#cards"
            className="block px-4 py-2 text-gray-800 hover:text-indigo-700 lg:inline-block  transition transform hover:scale-105"
          >
            Contacts
          </a>
          
        </li>
      </ul>
      
    </nav>
    
  </div>
   <div className="hidden justify-end pr-16 sm:flex lg:pr-0">
              <a
                href=""
                className="px-7 py-3 text-base text-lg font-medium text-dark  dark:text-white  transition transform hover:scale-110 hover:border-cyan-400 hover:text-bg-[#1e2939]"
              >
                Sign in
              </a>

            </div>
</div>

           
        </div>
      </div>
    </header>
  );
};



export default Navbar;




