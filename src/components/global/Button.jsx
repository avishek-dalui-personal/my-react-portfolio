// import React from 'react'

// const Button = (props) => {
//   return (
//     <div>
//         <button className='bg-[#C8FF5A] rounded-[99px] text-black text-[16px] px-[20px] py-3 font-semibold' style={{color:props.color, backgroundColor:props.bg}}>{props.text} ↗</button>
//     </div>
//   )
// }backgroundColor

// export default Button


import React from 'react';

const Button = (props) => {
  return (
    <a href={props.link}
      onClick={props.onClickh} targEt={props.targEt}
      className="bg-[#C8FF5A] rounded-full text-[15px] md:text-[16px] px-5 py-3 font-semibold cursor-pointer hover:scale-104 duration-200 ease-in-out" target={props.target}
      style={{ color:props.color, backgroundColor:props.bg, border:props.stroke }}
    >
      {props.text} ↗
    </a>
  );
};

export default Button;