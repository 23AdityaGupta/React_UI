import React from 'react'
import TextContent from './TextContent'
import Arrow from './Arrow'

const Leftcontent = () => {
    return (
        <div className='h-full w-1/3 flex flex-col justify-between'>
            <TextContent/>
            <Arrow/>
        </div>
    )
}

export default Leftcontent
