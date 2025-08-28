import React, { useState, useEffect } from 'react';
import { PurpleImages } from '../mockData/Data';
import img7 from '../../assets/image/Portfolio.png';
import img1 from '../../assets/image/Figma1.png';
import { blogPosts } from '../mockData/Data';
import { PorWeb } from '../mockData/Data';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';



export const Portfolio = () => {
const [selectedImg, setSelectedImg] = useState(null);

useEffect (() => {
  const handleEsc = (e) => {

  
   if (e.key == 'Escape'){
    setSelectedImg(null);
   }
   };
   window.addEventListener('keydown', handleEsc);
},[]);

const handleBackdropClick = (e) => {
  if (e.target.id === 'backdrop'){
    setSelectedImg(null);
  }
};


  return (
    <section className='px-16 mt-10'>
      <div className="flex flex-col items-center mx-auto">
        <span className="text-white text-7xl font-DM py-5">Portfolio</span>
      </div>
      <div className="px-7 mt-9">
          <div className="flex items-center justify-between pb-5">
            <p className='text-3xl font-EduNsw'>Website</p>
            <a href="#" className="!text-gray-400 hover:underline hover:!text-gray-600">See All</a>
          </div>
        </div>
      
      <div className="">
        <div className="grid md:grid-cols-4 gap-3">
          {
            PorWeb.map((item,index) =>(
              <div className="group relative h-[67%] w-[98%] overflow-hidden rounded-2xl aspect-square" key={index}>
                <img src={item.img} alt="PortWeb" className='w-full h-full  transform group-hover:scale-110 transition-transform duration-500'/>
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100  duration-300 flex items-end justify-end p-6">
                  <div className="translate-y-4 items-end justify-end group-hover:translate-y-0 transition-transform duration-500">
                    <a href={item.path} target='_blank' className='!text-white !text-center hover:!underline !text-2xl !font-bold !cursor-pointer'>{item.title}</a>
                    <p className='text-white mt-1 font-bold'>{item.description}</p>
                   
                  </div>
                </div>
                
              </div>
            ))
          }
        </div>
      </div>
      

      {/* socail Poster */}
      <div className="mx-auto">
        <div className="px-7">
          <div className="flex items-center justify-between pb-2">
            <p className='text-3xl font-EduNsw'>Socail Poster</p>
            <a href="#" className="!text-gray-400 hover:underline hover:!text-gray-600">See All</a>
          </div>
        </div>

        
        <div className="flex flex-col  px-6 py-1">
          <div className='grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-4 gap-3 mt-3 mx-auto'>
            
            {PurpleImages.map(({ img }, index) => (
              
              <img
                key={index}
                src={img}
                alt={`img-${index}`}
                className="w-full h-full gap-1 object-cover rounded-xl cursor-pointer hover:scale-105 transition"
                onClick={() => setSelectedImg(img)}
                
              />
              
            ))}
            
          </div>
     
    
          {selectedImg && (
            <div
              id="backdrop"
              className="fixed inset-0 bg-gray-400/80 bg-opacity-80 flex items-center justify-center z-50"
              onClick={handleBackdropClick}
            >
              <div className="relative max-w-4xl w-full px-4">

                <img
                  src={selectedImg}
                  alt="Full View"
                  className="w-full mx-auto max-h-[90vh] object-contain rounded-4xl"
                />
                <div
                  className="absolute top-5 right-20 text-black/50 text-3xl cursor-pointer bg-opacity-50 p-4 py-2 rounded hover:bg-opacity-70 transition"
                  onClick={() => setSelectedImg(null)}
                  aria-label="Close"
                >
                  &times;
                </div>
              </div>
            </div>
          )}
        </div>
        
      </div>

      {/* Figma */}
          <div className="px-7 mt-10 ">
          <div className="flex items-center justify-between pb-2">
            <p className='text-3xl font-EduNsw'>Figma</p>
            <a href="#" className="!text-gray-400 hover:underline hover:!text-gray-600">See All</a>
          </div>
        </div>   

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2 mb-15 mt-7">
          {
            blogPosts.map((post, index) => (
              <div key={index} className=" bg-white/90 rounded-lg group">
                <div className="relative  translate-y-4 group-hover:translate-y-0 transition-transform duration-500 group-hover:opacity-100 ">
                  <img src={post.image} alt={post.title} className='w-full h-64 object-cover rounded-2xl'/>
                  <span className='absolute top-2 right-2 bg-purple-600 text-white text-xs px-2 py-1 rounded-full'>Cooking</span>
                </div>
                <div className="px-5 mt-3 p-5 ">
                  <h1 className='!text-3xl text-blue-900 font-semibold'>{post.title}</h1>
                  <p className='text-sm text-gray-500 mt-1'>{post.description}</p>
                  <div className="text-right hover:text-black cursor-pointer hover:underline">
                    <a href="#" className='!text-gray-400 hover:underline hover:!text-gray-600'>View</a>
                  </div>
                </div>
              </div>
            ))
          }
        </div>
    </section>
  )
}
