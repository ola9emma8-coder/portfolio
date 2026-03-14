"use client";
import Link from "next/link";
import Image from "next/image";
import { FaTwitter, FaWhatsapp, FaLinkedin, FaGithub, FaReact, FaHtml5, FaGlobe, FaLayerGroup, FaMobile, FaArrowRight } from "react-icons/fa";
import { SiNextdotjs, SiTailwindcss, SiTypescript, SiJavascript } from "react-icons/si";
import { useEffect } from "react";
export default function Home(){
  const tag: string = "</>";
  interface footer{
    fullName: string,
    year: number,
  };
  const appFooter: footer = {
    fullName: "Ogunjobi Olamide",
    year: new Date().getFullYear(),
  };
  useEffect(() => {
    document.title = "Home | Olamide";
  })
  const goToMyTwitterPage = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.open("https://twitter.com/olaemmma", "blank", "noopener noreferrer");
  };
  const goToMyGitHubProfile = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.open("https://github.com/ola9emma8-coder", "_blank", "noopener noreferrer");
  };
  function goToMyWhatsAppChat(e: React.MouseEvent<HTMLButtonElement>){
    e.preventDefault();
    window.open("https://wa.me/2347086575277", "_blank", "noopener noreferrer");
  };
  function blockedAccessToLinkdeln(e: React.MouseEvent<HTMLButtonElement>){
     e.preventDefault();
     window.alert("Linkdeln has made the opening of account on their app way more stricter. So due to this reason, this linkdln account cannot be accessed");
  };
  return(
    <div>
    <div className="flex flex-col lg:flex-row justify-between items-center px-6 lg:px-0 lg:justify-center lg:gap-190">
    <h1 id="ola" className="text-purple-500 font-bold mr-20 ml-10 text-lg">
    Olamide{tag}
    </h1>
    <nav className="flex flex-wrap justify-center items-center gap-2 text-gray-400 font-light text-md mt-3 lg:mt-0">
    <Link className="text-purple-500 underline" href="/">Home</Link>|
    <Link href="/about">About</Link>|
    <Link href="/contact">Contact</Link>|
    <Link href="/projects">Projects</Link>
    </nav>
    </div>
   
   <main className="flex flex-col-reverse lg:flex-row text-center lg:text-left justify-center mt-16 lg:mt-20 items-center gap-10 lg:gap-20 px-6">
   <h1 className="text-purple-500 mb-4 font-semibold text-4xl sm:text-5xl lg:text-6xl">
   Hi, i am Olamide<br/>
   <span className="text-white font-semibold text-3xl">Full Stack Developer</span><br/>
   <span className="text-lg text-white font-light mb-10">
   Crafting modern, responsive, and user-friendly
   websites with passion and precision
   </span>
   </h1>
   <Image className="rounded-full"
  src="/images/olamide.jpg"
  alt="olamide"
  width={300}
  height={50} />
   </main>
        <div className="flex justify-center lg:justify-start items-center gap-3 mt-2 lg:mt-0 lg:relative lg:right-117 lg:bottom-25">
          <button onClick={goToMyTwitterPage} className="rounded-full bg-gray-600 p-3"><FaTwitter className="text-blue-400 w-6 h-6"/></button>

          <button onClick={goToMyWhatsAppChat} className="rounded-full bg-gray-600 p-3"><FaWhatsapp className="text-green-500 w-6 h-6"/></button>

          <button onClick={blockedAccessToLinkdeln} className="rounded-full bg-gray-600 p-3"><FaLinkedin className="text-black w-6 h-6"/></button>

          <button onClick={goToMyGitHubProfile} className="rounded-full bg-gray-600 p-3"><FaGithub className="text-white w-6 h-6"/></button>
          </div>
          
        
          <h1 id="skill" className="text-3xl lg:text-4xl ml-40 font-bold mb-10 lg:text-center lg:ml-130 relative top-2 underline">My Skills</h1>
          <section className="block m-auto lg:w-220 w-200 relative right-10 bottom-5 h-20 rounded-lg bg-gray-800 border-gray-700">
          <div id="logos" className="flex justify-center items-center gap-5 relative right-20 lg:left-10 lg:gap-15">
          <FaHtml5 className="text-orange-500 mt-3 w-15 h-15"/>
          <SiTailwindcss className="text-cyan-400 w-15 h-15"/>
          <SiJavascript className="text-yellow-400 mt-2.5 w-15 h-15"/>
          <FaReact className="text-sky-400 mt-2 w-15 h-15"/>
          <SiTypescript className="text-blue-600 mt-2.5 w-15 h-15"/>
          <SiNextdotjs className="text-white mt-2 w-15 h-15"/>
          </div>
          </section>


     <section
id="sections"
className="flex flex-col lg:flex-row justify-center items-center gap-4 lg:gap-10 m-auto w-[90%] lg:w-200 relative lg:right-10 lg:bottom-5 h-auto lg:h-20 rounded-lg bg-gray-800 border-gray-700">
      <p className="text-4xl text-white font-semibold">2years+<br/> experience</p><span className="text-white font-bold">|</span>
      <p className="text-4xl text-white font-semibold">10+<br/> projects</p><span className="text-white font-bold">|</span>
      <p className="text-4xl text-white font-semibold">5+<br/> connections</p>
      </section>

    <h1 className="text-purple-500 font-semibold underline text-4xl text-center mt-7">
    My Services
    </h1>
    <p className="text-white font-light text-center text-lg">
    I am a skilled web developer with expertise in creating responsive and user friendly websites. My passion for coding<br/>
    and my attention to detail allow me to create custom websites
    </p>

    <section className="flex flex-col lg:flex-row justify-center mt-12 items-center gap-12 px-6">
    <div className="rounded-lg bg-gray-600 w-80 h-80">
    <div className="w-30 h-30 bg-slate-950 relative bottom-10 rounded-lg block m-auto">
    <FaGlobe className="text-sky-400 relative top-10 block m-auto w-12 h-12"/>
    </div>
    <h1 className="text-white text-center relative bottom-5 text-2xl font-bold">Web Development</h1>
    <p className="font-extralight text-center relative bottom-3 text-md text-white">
    I will create a responsive and user friendly<br/>
    web application that meets your buisness<br/>
    needs. i will ensure that your web is professional
    </p>
    <Link href="/about" className="font-extrabold text-white flex items-center ml-28 underline">
    Learn More <FaArrowRight className="text-white ml-1.5 w-5 h-5"/>
    </Link>
    </div>





    <div className="rounded-lg bg-gray-600 w-80 h-80">
     <div className="w-30 h-30 bg-slate-950 relative bottom-10 rounded-lg block m-auto">
    <FaLayerGroup className="text-indigo-400 relative top-10 block m-auto w-12 h-12"/>
     </div>
     <h1 className="text-white text-center relative bottom-5 text-2xl font-bold">Web Application</h1>
     <p className="font-extralight text-center relative bottom-3 text-md text-white">
I will build a secure, scalable and user-friendly<br/>
    web application that meets your business<br/>
    needs. I will ensure smooth performance
     </p>
     <Link href="/about" className="font-extrabold text-white flex items-center ml-28 underline">
    Learn More <FaArrowRight className="text-white ml-1.5 w-5 h-5"/> 
    </Link>
    </div>








    <div className="rounded-lg bg-gray-600 w-80 h-80">
    <div className="w-30 h-30 bg-slate-950 relative bottom-10 rounded-lg block m-auto">
    <FaMobile className="text-emerald-400 relative top-10 block m-auto w-12 h-12"/>
    </div>
    <h1 className="text-white text-center relative bottom-5 text-2xl font-bold">App Development</h1>
    <p className="font-extralight text-center relative bottom-3 text-md text-white">
    I will develop a modern and intuitive<br/>
mobile application that works seamlessly<br/>
across all devices and platforms with<br/>
a clean interface and excellent user experience
    </p>
    <Link href="/about" className="font-extrabold text-white flex items-center ml-28 text-center underline">
    Learn More <FaArrowRight className="text-white ml-1.5 w-5 h-5"/>
    </Link>
    </div>
    </section>

     
  <br/>
  <footer className="text-gray-400 text-center font-bold text-lg lg:text-3xl mt-10">
    &copy;{appFooter.year} {appFooter.fullName}. All rights reserved
  </footer>
    </div>
  )
}