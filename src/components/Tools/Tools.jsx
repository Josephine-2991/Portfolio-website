import React from "react";
import { Link } from "react-router-dom";




const Tools = ({toolTitle, bgColor, borderColor, fontColor }) => {
  return (

    <> 
      
       <div 
        style={{ backgroundColor: bgColor, 
                borderColor: borderColor,
                color:fontColor }}
        className={`text-[.65rem] border-1 rounded-[25px] px-4 py-1`}>{toolTitle}
        </div>
    </>
    
  )
}

export default Tools