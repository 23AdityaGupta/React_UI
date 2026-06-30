import React from 'react'

const RightCardContent = (props) => {
    return (
        <div>
            <div className=' absolute top-0 left-0 h-full w-full p-8 flex flex-col justify-between'>
                <h1 className='bg-white flex justify-center items-center w-10 h-10 rounded-full text-2xl font-bold'>{props.id +1}</h1>
                <div>
                    <p className='text-xl leading-relaxed text-white mb-10'>{props.intro}</p>
                    <div className='flex justify-between'>
                        <button className='bg-blue-600 text-white font-medium px-8 py-2  rounded-full'>{props.tag}</button>
                        <button className='bg-blue-600 text-white font-medium px-3 py-2  rounded-full'><i class="ri-arrow-right-line"></i></button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default RightCardContent
