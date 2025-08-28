import React, { useState, useEffect } from 'react';
import { FooterD } from '../mockData/Data';


export const Footer = () => {

  return (
             <div className=" flex flex-col justify-center border-0 h-full w-full mt-auto bg-blue-900/10 text-white p-4 py-10 space-y-5">
                    <div className="flex justify-center items-center gap-8">
             
                           {
                            FooterD.map(({title, icon,path}, index) =>
                                <li key={index} className='flex hover:scale-110'>
                                    <a href={path} target="_blank" rel="noopener noreferrer" className='text-white text-xl font-sans'>
                                        <h2 className='text-amber-600 bg-white/80 rounded-lg text-4xl'>{icon}</h2>
                                    </a>
                                </li>
                            )
                           }
                   </div>
                         <p class="text-center text-white/50 font-medium">&copy; 2022 Company Ltd. All rights reservered.</p>
             </div>
  )
}
