import React, { useState } from 'react'
import { useNavigate } from "react-router-dom";
import { Menu, X } from 'lucide-react';
import MoonIcon from '../../assets/Moon-Icon.svg';
import ForwardArrow from '../../assets/Forward-Arrow.svg';

function Header() {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navigation = ['Services', 'Work', 'About', 'Reviews', 'Blog','Contact'];

  const handleNavigation = (nav) => {
    navigate(nav === "Home" ? "/" : `/${nav.toLowerCase()}`);
    setIsMenuOpen(false); 
  }

  return (
    <header className="flex border-b-1 border-gray-200 flex-row justify-between items-center py-4 fixed px-[20px] md:px-[130px] mb-[20px] bg-white left-0 right-0">

      <span className="text-sm font-bold">
      jose<span className="text-[var(--primary-orange-color)]">phine</span>
      </span>

      {/* DESKTOP NAV */}
      <nav className="hidden md:block">
        <ul className="flex gap-8 text-sm ">
          {navigation.map((list, index) => (
            <li
              key={index}
              onClick={() => handleNavigation(list)}
              className="cursor-pointer hover:underline text-zinc-700"
            >
              {list}
            </li>
          ))}
        </ul>
      </nav>

      <div className='hidden md:flex items-center gap-4'>
          <div className=' border-1 rounded-full p-2 cursor-pointer border-zinc-700'>
            <img  src={MoonIcon} alt="moon"/>
          </div>

          <button className='flex md:flex-row items-center gap-2 bg-[var(--primary-orange-color)] text-sm text-white px-4 py-2 rounded-full hover:bg-[var(--primary-orange-color)] hover:text-white'>
              Hire me
              <img src={ForwardArrow} alt="forward arrow" />
          </button>
      </div>

      {/* MOBILE HAMBURGER */}

      <div className='flex md:hidden items-center gap-4'>
          <div className=' border-1 rounded-full p-2 cursor-pointer border-zinc-700'>
                <img className="w-5 h-5" src={MoonIcon} alt="moon"/>
          </div>
          <button
            className="md:hidden rounded-full p-2.5 border-1 border-zinc-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={15} /> : <Menu size={15} />}
          </button>
      </div>
      

      {/* MOBILE MENU */}
      {isMenuOpen && (
        <div className="absolute border-t-1 border-zinc-200 top-16.5 left-0 w-full  bg-[var(--primary-white-color)] shadow-md flex flex-col px-[1.2rem] gap-6 py-6 md:hidden z-10">
          {navigation.map((list, index) => (
            <p
              key={index}
              onClick={() => handleNavigation(list)}
              className="cursor-pointer text-zinc-700 text-[13px]"
            >
              {list}
            </p>
          ))}

          <div className='flex flex-col'>
              <div className='border-b-1 border-zinc-200 mb-[8px]'>
                
              </div>
                <button className='flex md:flex-row items-center gap-2 w-[115px] font-medium bg-[var(--primary-orange-color)] z-10 text-sm text-white px-4 py-3 rounded-full hover:bg-[var(--primary-orange-color)] hover:text-white'>
                    Hire me
                    <img src={ForwardArrow} alt="forward arrow"/>
                </button>
          </div>
          
        </div>
      )}

    </header>
  );
}

export default Header;