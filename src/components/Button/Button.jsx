import React from 'react'

function Button({ onClick, text, color, bgcolor, borderRadius}) {
  return (
    <button onClick={onClick} className={`border-1 border-zinc-400  ${borderRadius} ${bgcolor} button px-[40px] py-4 ${color} font-light text-sm`}>{text}</button>
  )
}

export default Button