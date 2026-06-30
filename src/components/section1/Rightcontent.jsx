import React from 'react'
import 'remixicon/fonts/remixicon.css'
import RightCard from './RightCard'

const Rightcontent = (props) => {
    return (
        <div className='h-full w-2/3 flex flex-nowrap overflow-auto gap-10 p-6 '>
            {props.users.map(function(elem , idx){
                return <RightCard  id = {idx} img = {elem.img} intro = {elem.intro} tag = {elem.tag} / >
            })}
        </div>
    )
}

export default Rightcontent
