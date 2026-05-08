import React from 'react'
import LinkedinIcon from '../../assets/Linkedin-Icon.svg'
import InstagramIcon from '../../assets/Instagram-Icon.svg'
import EmailIcon from '../../assets/Email-Icon.svg'
import FooterImage from '../../assets/Footer-Icon.png'
function Footer() {
    const socialMediaIcons = [
        {id: 1, image: InstagramIcon, url: "https://www.instagram.com/josephine_ohwifo/"},
        {id: 2, image: LinkedinIcon, url: "https://www.linkedin.com/in/josephine-ohwifo-9a8b4a1b3/"},
        {id: 3, image: EmailIcon, url: "mailto:ohwifojosephine@example.com"}
    ]
  return (
    <>
      <footer className='flex flex-col'>
            <div className='flex justify-center gap-4 mt-[40px]'>
                {socialMediaIcons.map((icon, key)=>(
                    <a key={icon.id} href={icon.url} target="_blank" rel="noopener noreferrer">
                         <img src={icon.image} alt={icon.name} />
                    </a>
                ))}
            </div>

            <p className='text-center mt-[20px] text-[var(--primary-gray-color)] text-base'>
                Ohwifo Josephine © 2026
            </p>

            <img src={FooterImage} alt="Footer Image" />
      </footer>
    </>
    
  )
}

export default Footer