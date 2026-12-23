import React from 'react'

const TagSubTitle = (props) => {
  return (
     <div>
            <span className='inline-block text-[14px]  border-[#2A2A3A] border-[1px] rounded-[90px] text-[#9C9CB2] px-3.5 py-2.5'>
                <span className='inline-block w-[8px] h-[8px] bg-[#C8FF5A] rounded-[50%] mr-1'></span>{props.tagText}
            </span>
    </div>
  )
}

export default TagSubTitle
