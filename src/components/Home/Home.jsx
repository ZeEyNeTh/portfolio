import React from 'react'
import img from '../../assets/image/Profile2.png'
import { HiArrowSmRight } from "react-icons/hi";
import CV from '../../assets/Neth_CV.pdf'
import { HiOutlineLogout } from "react-icons/hi";
import 'remixicon/fonts/remixicon.css';

export const Home = () => {
  return (
    <div className='w-full space-y-5 py-10 p-10 mt-15'>
        <div className="grid md:grid-cols-2 grid-cols-1">
          <div className="flex justify-center pr-20 ">
              <img src={img} alt="Profile Image" className='w-72 md:w-10/11 h-fit rounded-full'/>
          </div>
          <div className="flex flex-col md:mt-10 space-y-10 pr-20 mt-10">
            <h1 className='md:text-9xl text-5xl font-Borel'>Sreyneth Bun</h1>
            <p className='text-3xl text-white/80 font-Macondo'>I am Full Stack Develper</p>
            <p className='font-extralight text-2xl leading-10'>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum is simply dummy text of the printing and typesetting industry.</p>
            <div className="flex gap-5">
              <button className='bg-amber-600 rounded-2xl p-3 '>
                <a href="/about" className='flex font-EduNsw text-xl gap-2'>More  <span className='flex hidden md:block'>about me</span><HiArrowSmRight className='pt-1' size={25}/></a>
              </button>
              <button className='bg-amber-600 rounded-2xl p-3 '>
                <a href={CV} className='flex font-EduNsw text-xl gap-2'>Resume <span className='pt-1'><HiOutlineLogout size={25}/></span></a>
              </button>
            </div>
          </div>
        </div>
    </div>
  )
}
