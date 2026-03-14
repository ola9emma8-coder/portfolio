"use client"
import { useRouter } from "next/navigation";
export default function page(){
  const router = useRouter();
  const url: string = "/home";
   const goToHomePage = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
   router.push(url);
  };
  return(
    <div className="px-4 sm:px-6 md:px-10">
    <h1 className="text-purple-500 text-4xl font-semibold lg:text-6xl sm:text-5xl sm:mt-32 lg:mt-40 text-center capitalize">
      Welcome to my portfolio
    </h1>
    <p className="text-white font-bold text-center
    text-base sm:text-lg md:text-xl lg:text-2xl
leading-relaxed sm:leading-7 md:leading-8 lg:leading-tight mt-2">
    Hey there! I’m Olamide, a Web Developer with a love for building beautiful and efficient web applications.<br/> 
    From designing pixel-perfect UIs to implementing smooth functionality,<br/>
    I enjoy every part of the process. My toolkit includes Next.js, React, and Tailwind CSS,<br/> 
    and I’m always exploring new technologies to make the web a better place.
    </p>
    <button id="landingpagebtn" onClick={goToHomePage} className="bg-pink-500 hover:bg-indigo-400 transition-colors duration-500 ease-in-out
    cursor-pointer block m-auto py-2 rounded-lg text-white mt-4 sm:mt-6 h-10 sm:h-12 px-4 sm:px-6 text-sm sm:text-base
  font-semibold">
      Get Started
      </button>
    </div>
  )
}