import React from 'react'

function Button({ text, color, bgcolor, borderRadius}) {
  return (
    <button className={`border-1 border-black  ${borderRadius} ${bgcolor} button px-4 py-1 ${color} font-light`}>{text}</button>
  )
}

export default Button