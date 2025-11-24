import React, { useEffect, useRef, useState } from 'react'
import './App.css'


export default function App(){
  return (
    <div className='min-h-100vh w-full flex flex-col items-center justify-center' >

      <section style={{ height: "100vh",backgroundColor:"blue" }}>
        <h1 style={{ fontSize: "45px", marginBottom: "20px" }}>
          React Scroll Animations (Pure CSS)
        </h1>
        <p style={{ opacity: 0.6 }}>Scroll down to see effects</p>
      </section>

<Animated className="fadeup h-screen w-full flex  items-center justify-center gap-10">
  <div className='w-[30%] h-[400px] flex flex-col items-center justify-center bg-amber-400'>
    x
  </div>
  <div className='w-[30%] h-[400px] flex flex-col items-center justify-center bg-amber-700'>
    y
  </div>
</Animated>

<Animated className=" showfromleft h-screen w-full flex  items-center justify-center gap-10">
  <div className='  w-[30%] h-[400px] flex flex-col items-center justify-center bg-amber-400'>
    x
  </div>
  <div className=' w-[30%] h-[400px] flex flex-col items-center justify-center bg-amber-700'>
    y
  </div>
</Animated>

<Animated className=" showfromleft h-screen w-full flex  items-center justify-center gap-10">
  <div className=' w-full flex justify-center items-center gap-10'>
<img src="/bg.png" alt="" className='w-[50%] h-[500px] rounded-lg object-cover'/>

<h1 className='text-[30px] text-bold text-white-900'>lmaooooo this is some heading</h1>

  </div>
  
  
</Animated>


<Animated className="h-screen w-[70%] flex items-center justify-center gap-10 flex-wrap">

  <div className="slideleft w-[30%] h-[400px] bg-amber-400 flex items-center justify-center">
    Left
  </div>

  <div className="slideright w-[30%] h-[400px] bg-amber-700 flex items-center justify-center">
    Right
  </div>

  <div className="zoom w-[30%] h-[400px] bg-purple-500 flex items-center justify-center">
    Zoom
  </div>

  <div className="blur w-[30%] h-[400px] bg-green-600 flex items-center justify-center">
    Blur
  </div>

</Animated>


    </div>
  )
}

const useIntersectionObserver=(ref,rootMargin="0px")=>{
const [visible,setvisible]=useState(false)

useEffect(()=>{
if(!ref.current) return;

const observer=new IntersectionObserver(
  ([entry])=>{
    setvisible(entry.isIntersecting)


  },{rootMargin}
  
)
observer.observe(ref.current)

return () => observer.disconnect();


},[])
return visible;
}


function Animated({ children, className }) {
  const ref = useRef(null);
  const visible = useIntersectionObserver(ref, "-50px");

  return (
    <section ref={ref} className={`${className} ${visible ? "show" : ""}`}>
      {React.Children.map(children, (child) => {
        if (!React.isValidElement(child)) return child;

        return React.cloneElement(child, {
          className: `${child.props.className || ""} ${visible ? "show" : ""}`
        });
      })}
    </section>
  );
}



