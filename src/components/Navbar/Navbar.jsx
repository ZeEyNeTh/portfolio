import React, { useState, useEffect } from 'react';
import { links } from '../mockData/Data';
import { NavLink } from 'react-router-dom';
import { RiMenu4Fill } from "react-icons/ri";
import { IoIosClose } from "react-icons/io";

export const Navbar = () => {
    const [showMenu, setShowMenu] = useState(false);
    const handleLinkClick = () => {
    setShowMenu(false);
  };

  const [IsOpen, setIsOpen] = React.useState(false);
  const toggleNavbar = () =>{
    setIsOpen(!IsOpen);
  };

  return (
    
            <div className="w-full h-2">
                <div className="flex mx-auto items-center justify-between">
                  <div className=" flex justify-start mr-3 md:hidden cursor-pointer">
                      <span className='fixed text-2xl font-Borel left-10 top-10'>NeTh.</span>
                  </div>
                  {!IsOpen && (
                    <div onClick={toggleNavbar} className="fixed cursor-pointer md:hidden right-10  top-10">
                      <RiMenu4Fill size={28}/>
                    </div>
                  )}   
                     
                  {IsOpen && (
                    <div onClick={toggleNavbar} className="fixed cursor-pointer md:hidden right-10  top-10">
                      <IoIosClose size={28}/>
                    </div>
                  )} 
                  {IsOpen ? (
                    <div className="relative">
                      <div className="fixed mt-25 space-y-8 mr-8 rounded-xl  right-0 z-50 ">
                        {
                                  links.map(({icon, path}, index) =>{
                                    return(
                                      <li onClick={handleLinkClick} key={index} className='flex'>
                                        <NavLink to={path} className={({isActive}) => `${isActive ? "":""}`}
                                          onClick={() => setShowMenu(!showMenu)}>
                                            <div className="">
                                              <h1 className='text-white font-extralight'>{icon}</h1>
                                            </div>
                                        </NavLink>
                                      </li>
                                    )
                                  })
                                }
                      </div>
                    </div>
                  ):(
                    <nav className=" top-0 left-0 w-full text-white h-screen items-end justify-end hidden md:flex z-50">
                      <div className=" fixed top-60 gap-5 items-center right-[-20px]">
                          <div className={`${showMenu ? 'nav':"nav"}`}>
                            <ul className=' text-5xl space-y-5 space-x-3 text-white '>
                                {
                                  links.map(({icon, path}, index) =>{
                                    return(
                                      <li onClick={handleLinkClick} key={index}>
                                        <NavLink to={path} className={({isActive}) => `${isActive ? "":""}`}
                                          onClick={() => setShowMenu(!showMenu)}>
                                            <div className="w-23 h-15 border-0 hover:bg-amber-600 rounded-l-2xl pr-10 pl-5 py-1 hover:border-b-4 hover:border-white transition-all ">
                                              <h1 className='text-white hover:!text-white'>{icon}</h1>
                                            </div>
                  
                                        </NavLink>
                                      </li>
                                    )
                                  })
                                }
                            </ul>
                        </div>
                      </div>
                    </nav>
                  )}           
                </div>
            </div>
        
  )
  
}

export default Navbar;

