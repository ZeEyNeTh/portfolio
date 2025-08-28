import React, { useState, useEffect } from 'react';
import { ContactD } from '../components/mockData/Data'

export const Contact = () => {
  
    
    
  return (
    <main className="md:mt-16 mb-36 px-10 mx-30  ">
      <div className="flex flex-col justify-center items-center space-y-8">
        <h1 className="text-7xl font-DM">Contact Me</h1>
          <p className="text-lg text-gray-300">
            The Ticketmaster app makes it easier to buy, sell,
          </p>

        <div className="flex flex-col mt-10 justify-center items-center w-full md:max-w-4xl">
      <div className="grid md:grid-cols-2 grid-cols-1 md:gap-10 w-full">
        <div className="flex justify-center items-center">
          <input
            type="text"
            id="Email"
            placeholder="Email"
            className="bg-gray-300 py-3 text-[18px] rounded-3xl px-10 md:pr-32 text-black/50 hover:border-white hover:text-gray-200 mt-5 w-full"
          />
        </div>
        <div className="flex justify-center items-center">
          <input
            type="text"
            id="Name"
            placeholder="Name"
            className="bg-gray-300 py-3 text-[18px] rounded-3xl px-10 md:pr-32 text-black/50 hover:border-white hover:text-gray-200 mt-5 w-full"
          />
        </div>
      </div>

      <button className="mt-10 py-4 px-10 bg-amber-600 hover:bg-purple-950 hover:underline text-xl rounded-2xl text-white font-bold">
        SUBMIT
      </button>
    </div>

    <div className="bg-white/10 text-center rounded-4xl px-10 pb-16 pt-10 mt-10 w-full mx-auto z-50">
      <div className="grid md:grid-cols-4 sm:grid-cols-2 grid-cols-1 gap-8">
                  
                        {ContactD.map((item, index) => (
                            <li  key={index}
                            
                              
                              className="flex flex-col items-center"
                            >
                              <a
                                href={item.path}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="text-white text-xl bg-amber-600 rounded-full p-4 font-sans"
                              >
                                <h2 className="text-white text-4xl">{item.icon}</h2>
                              </a>
                              <div className="flex flex-col justify-center items-center mt-3">
                                <h3 className="text-xl text-white font-bold">{item.title}</h3>
                                <p className="text-sm text-gray-300 hidden md:block mt-1">
                                  {item.description}
                                </p>
                              </div>
                            </li>
                          ))}
                        
                    </div>
                  </div>
  </div>
</main>
  )
}
