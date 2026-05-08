import React from 'react'
import { useNavigate} from "react-router-dom";

function Header() {
    const navigate = useNavigate();
    const navigation = ['Home', 'About', 'Projects', 'Contact']
    const handleNavigation = (nav) => {
        if (nav === 'Home') {
          navigate('/');
        } else if (nav === 'About') {
          navigate('/about');
        }
      };

  return (
    <>
      <header className='flex justify-between items-center px-[100px] py-[10px] text-var(--tertiary-gray-color)-500'>
        <span className='text-lg'>Ohwifo Josephine</span>

        <nav className='z-[100]'>
          <ul className='flex gap-[32px] text-lg px-[20px] py-[10px] rounded-sm'>
        
            {navigation.map((list, index)=>(
              
                <li 
                  onClick={() => handleNavigation(list)} 
                  className='hover:underline underline-offset-{100px} cursor-pointer' 
                  key={index}>{list}
                </li>
            ))
            
            }
          </ul>
        </nav>
      </header>
    </>
  )
}

export default Header