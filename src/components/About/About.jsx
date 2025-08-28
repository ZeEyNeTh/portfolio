import React from 'react'
import { Info } from '../mockData/Data'
import { Skills } from '../mockData/Data'
import { li, title } from 'framer-motion/client'
import img from '../../assets/image/AboutProfile.png'
import { IoMdDownload } from "react-icons/io";
import CV from '../../assets/Neth_CV.pdf';

export const About = () => {
  
  return (
    // 
     <div class="md:mt-16 px-10 mx-15 mb-5">
            <h3 class="text-7xl font-DM text-white mb-10 text-center">About Me</h3>
            <div class="flex flex-col justify-between md:py-10 z-50">
                <div className="space-y-5 md:pl-30 pl-5">
                  <div className="grid md:grid-cols-2 ">
                  
                    <div class="text-left p-4 space-y-9">
                        <p className='text-5xl font-DM mb-12'>Personal Info</p>
                        {
                          Info.map(({title}, index) =>
                          <div key={index} className="flex flex-col">
                            <p className='text-xl font-extralight'>{title}</p>
                          </div>
                          )
                        }
                       
                    </div>
                     <div className="flex justify-center pr-20 ">
                       <img src={img} alt="Profile Image" className='w-72 md:w-10/11 h-fit rounded-full'/>
                      </div>
                  </div>
                    <button className="bg-amber-600 rounded-2xl p-4 ">
                      
                        <a href={CV} target='_blank' className=' flex text-xl font-EduNsw gap-2 z-50'>Click to Download <span><IoMdDownload size={28}/></span></a>
                      
                    </button>
                </div>   

                <div className="flex flex-col md:justify-end items-start space-y-10 mt-20">
                    <p className='text-3xl text-left font-extrabold '>My Skills</p>
                    <div class=" grid md:grid-cols-2 gap-5">
                     
                      {
                        Skills.map(({title, image, description}, index) =>(
                          <div key={index} className='bg-white/10 backdrop-blur-sm border mt-1 border-stone-600 p-8 cursor-pointer rounded-md hover:shadow-2xl hover:-translate-x-1 duration-500 space-y-5'>
                            
                              <div className="flex px-5 space-x-10">
                                  <img src={image} alt="" className='relative w-20  md:h-20 rounded-full border border-stone-600'/>
                                      <p className='!text-3xl pt-5'>{title}</p>
                                      
                              </div>
                                <p className='px-5 font-extralight text-left'>{description}</p>
                              
                          </div>
                        ))
                      }
                     
                         
                    </div> 
                  </div>
                </div>
                
            </div>
  

   
  )
}
