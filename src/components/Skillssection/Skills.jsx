import React from 'react'
import frontendImg from '../../assets/code.svg'

function Skills() {
  const skills = [
    {
      id: 1,
      img: frontendImg,
      title: 'Frontend Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Responsive Design Principle', 'Accessibility Fundamentals']
    },
    {
      id: 2,
      img: frontendImg,
      title: 'Debugging',
      skills: ['HTML', 'CSS', 'JavaScript', 'React']
    },
    {
      id: 3,
      img: frontendImg,
      title: 'Documentation & Communication',
      skills: ['Technical writing', 'Clear documentation', 'Developer experience (DX)']
    },
  ]

  return (
    <>
          <div className='flex flex-col items-center'>
            <h2 className='flex text-[32px] font-bold text-[var(--primary-yellow-color)] my-[10px]'>Skills</h2>
            <hr className='w-[70px] border-2 border-[var(--primary-yellow-color)] mb-[40px]'></hr>
            <div className='flex flex-col md:flex-row gap-[40px]'>
                {skills.map((skill) => (
                  <div
                    key={skill.id}
                    className='flex flex-col gap-4 border border-[var(--primary-yellow-color)] rounded-lg py-4 mb-[30px] w-[300px] px-3 shadow-xl'
                  >
                    <img className="w-12 h-12" src={skill.img} alt="" />

                    <h3>{skill.title}</h3>

                    <div className='flex gap-4 flex-wrap'>
                      {skill.skills.map((item, index) => (
                        <span
                          key={index}
                          className='p-2 rounded-full bg-[var(--primary-yellow-color)] text-black font-bold'
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
            </div>
          </div>
    </>
  )
}

export default Skills