import React from 'react'

function Button({ onClick, text, color, bgcolor, borderRadius}) {
  return (
    <button onClick={onClick} className={`border-1 border-zinc-400  ${borderRadius} ${bgcolor} button px-[20px] md:px-[30px] py-4 ${color} font-light text-[11px] md:text-sm min-w-[130px] md:min-w-[180px] `}>{text}</button>
  )
}

export default Button