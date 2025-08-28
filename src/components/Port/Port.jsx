import React from 'react'
import img1 from '../../assets/image/1.png'
import { HiOutlineLogout } from "react-icons/hi";
const Port = () => {
  return (
    <div className='w-full h-fit mt-10 py-5'> 
            <div className="flex flex-col justify-center  items-center">
                <h1 className='text-3xl '>Portfolio</h1>

                <div className="grid md:grid-cols-2 grid-cols-1 ">
                    <div className="">
                       <img src={img1} alt="img1" className='w-full border-amber-100 border-1 hover:shadow-2xl'/>
                    </div>
                    <div className="flex flex-col text-center justify-center items-center ">
                        <h1>Title</h1>
                        <h2>Description</h2>
                        <p>Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
                        <div className="flex gap-5 items-center ">
                            <button className='rounded-2xl bg-amber-400 py-5 text-black px-5'>
                                <a href='' className='flex '>Click to View <span><HiOutlineLogout size={25}/></span></a>
                            </button>
                            <div className="">
                                Face
                            </div>
                            <div className="">
                                Tel
                            </div>
                            <div className="">
                                ttt
                            </div>
                        </div>
                    </div>
                    
                </div>

                <div className="grid md:grid-cols-2 grid-cols-1 ">
                    <div className="flex flex-col text-center justify-center items-center ">
                        <h1>Title</h1>
                        <h2>Description</h2>
                        <p>Sentent</p>
                    </div>
                    <div className="">
                       <img src={img1} alt="img1" className='w-full border-amber-100 border-1 hover:shadow-2xl'/>
                    </div>
                    
                </div>

                <div className="grid md:grid-cols-2 grid-cols-1 ">
                    <div className="">
                       <img src={img1} alt="img1" className='w-full border-amber-100 border-1 hover:shadow-2xl'/>
                    </div>
                    <div className="flex flex-col text-center justify-center items-center ">
                        <h1>Title</h1>
                        <h2>Description</h2>
                        <p>Sentent</p>
                    </div>
                    
                </div>
                <div className="grid md:grid-cols-2 grid-cols-1 ">
                    <div className="flex flex-col text-center justify-center items-center ">
                        <h1>Title</h1>
                        <h2>Description</h2>
                        <p>Sentent</p>
                    </div>
                    <div className="">
                       <img src={img1} alt="img1" className='w-full border-amber-100 border-1 hover:shadow-2xl'/>
                    </div>
                    
                </div>
             </div>
            
    </div>
  )
}

export default Port