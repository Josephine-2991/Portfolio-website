import React from 'react'

function ProjectButton({ text, color, bgcolor, borderRadius}) {
  return (
    <button className={`border-1 border-black  ${borderRadius} ${bgcolor} button px-8 py-1 mb-25 ${color} font-light`}>{text}</button>
  )
}

export default ProjectButton