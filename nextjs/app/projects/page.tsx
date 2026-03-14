"use client"; 
import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { FaHtml5, FaReact, FaGithub } from "react-icons/fa";
import { SiCss3, SiJavascript, SiTailwindcss, SiTypescript } from "react-icons/si";
export default function Projects(){
    useEffect(() => {
        document.title = "Projects | Olamide";
    }, []);
    interface footer{
      fullName: string,
      year: number,
    };
    const appFooter: footer = {
     fullName: "Ogunjobi Olamide",
     year: new Date().getFullYear(),
    };

     const tag: string = "</>";
     const goToBankingGithubRepo = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        window.open("https://github.com/ola9emma8-coder/banking-app", "_blank", "noopener noreferrer");
     };
     const goToFoodGithubRepo = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        window.open("https://github.com/ola9emma8-coder/food-ordering-webapp", "_blank", "noopener noreferrer");
     };
     const goToQuizGitHubRepo = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        window.open("https://github.com/ola9emma8-coder/Quiz-app", "_blank", "noopener noreferrer");
     };
     const goToECommerceGithubRepo = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        window.open("https://github.com/ola9emma8-coder/ecommerce-project", "_blank", "noopener noreferrer");
     };
     const goToAIStudyAssistantAppRepo = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        window.open("https://github.com/ola9emma8-coder/AI-study-Assistant-App", "_blank", "noopener noreferrer");
     };
     const goToTemperatureConverterRepo = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        window.open("https://github.com/ola9emma8-coder/Temperature-Converter-Program", "_blank", "noopener noreferrer");
     };
     const goToCalculatorAppRepo = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        window.open("https://github.com/ola9emma8-coder/Calculator-", "_blank", "noopener noreferrer");
     };
     const goToDiceRollerGameRepo = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        window.open("https://github.com/ola9emma8-coder/Dice-Roller-Game", "_blank", "noopener noreferrer");
     };
     const goToStopWatchProgramRepo = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        window.open("https://github.com/ola9emma8-coder/StopWatch-Program", "_blank", "noopener noreferrer");
     };
     const goToTicTacToeRepo = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        window.open("https://github.com/ola9emma8-coder/Tic-Tac-Toe", "_blank", "noopener noreferrer");
     };
     const goMyGithubProfile = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        window.open("https://github.com/ola9emma8-coder", "_blank", "noopener noreferrer");
     };
    return(
      <div>
        <div className="flex flex-col items-center justify-center gap-4 lg:flex-row lg:gap-190">
    <h1 id="ola" className="text-purple-500 font-bold mr-20 text-lg">
    Olamide{tag}
    </h1>
    <nav className="flex flex-wrap text-gray-400 font-light text-md justify-center items-center gap-2">
    <Link className="hover:text-purple-500" href="/">Home</Link>|
    <Link className="hover:text-purple-500" href="/about">About</Link>|
    <Link className="hover:text-purple-500" href="/contact">Contact</Link>|
    <Link className="text-purple-500 underline" href="/projects">Projects</Link>
    </nav>
    </div>
   
        <br/><br/>
           <div id="imageborder" className="bg-[#181F29] block m-auto w-[90%] max-w-[340px] lg:w-85 h-126 rounded border-white border-4 border-dotted relative lg:bottom-15">
            <Image
           src="/images/olapro.jpeg"
           alt="An Ai generated image of a guy showcasing floating programming languages"
           width={300} height={250}
           className="object-fill block m-auto scale-[1.1] relative top-6"/>
           </div>
           
           <p className="text-gray-400 lg:text-xl md:text-lg text-sm text-center px-4 mt-6 capitalize font-light lg:absolute lg:bottom-5">
                I don't just write code; I architect solutions.
                Below is a collection of projects where I’ve combined clean UI/UX with optimized logic—ranging from secure banking systems to high-speed web applications. 
                Each project represents a specific challenge solved <span className="flex justify-center">with modern tools and a focus on efficiency.</span>
               </p>
               
               <br/><br/><br/>
       
          
             <main className="flex flex-col items-center gap-10 lg:flex-row lg:justify-center">
                <div className="flex flex-col lg:flex-row items-center gap-2">
                  <p className="text-white font-bold text-4xl">1 .</p>
                 <div className="border-none rounded w-[90%] max-w-[520px] lg:w-130 h-40 bg-gray-700">
                    <div className="flex items-center gap-5">
                        <div className="w-30 h-25 bg-gray-800 relative left-10 rounded-full">
                         <span className="text-6xl relative left-5 top-5">🏦</span>
                        </div>
                    
                     <div className="border-white w-1 relative left-15 bg-white h-40"></div>
                     <p className="text-white font-bold bottom-3 relative ml-12 text-lg">
                     <span className="underline">Project 1:</span> Banking Web App<br/>
                     <span className="flex items-center gap-1">
            <span className="underline"> Stack used:</span> <FaReact className="w-10 h-10 text-sky-300"/> and  <SiTailwindcss className="w-10 h-10 text-cyan-400"/> 
                     </span>
                     </p>
                     <br/><br/>
                     
                    </div>
                     <button onClick={goToBankingGithubRepo}
                     className="bg-gradient-to-r relative bottom-12 left-20 cursor-pointer 
                     from-purple-500 via-pink-500 to-red-500 rounded w-[50%] 
                     h-10 block m-auto text-white font-bold">Go To Github</button>
                     
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-2">
                  <p className="text-white font-bold text-4xl">2 .</p>
                 <div className="border-none rounded w-[90%] max-w-[520px] lg:w-130 h-40 bg-gray-700">
                    <div className="flex items-center gap-5">
                    <div className="w-30 h-25 bg-gray-800 relative left-10 rounded-full">
                         <span className="text-6xl relative left-4 top-5">🍽️</span>
                        </div>
                     <div className="border-white w-1 relative left-15 bg-white h-40"></div>
                     <p className="text-white font-bold bottom-3 relative ml-12 text-lg">
                     <span className="underline">Project 2:</span> Food Website<br/>
                     <span className="flex items-center gap-1">
            <span className="underline"> Stack used:</span> <FaReact className="w-10 h-10 text-sky-300"/>, <SiTypescript className="w-10 h-10 text-blue-600"/>  and  <SiTailwindcss className="w-10 h-10 text-cyan-400"/> 
                     </span>
                     </p>
                    </div>
                    <button onClick={goToFoodGithubRepo}
                     className="bg-gradient-to-r relative bottom-12 left-20 cursor-pointer 
                     from-purple-500 via-pink-500 to-red-500 rounded w-[50%] 
                     h-10 block m-auto text-white font-bold">Go To Github</button>
                     </div>
                        </div>
                        </main>
        
                       <br/>



                 <main className="flex flex-col items-center gap-10 lg:flex-row lg:justify-center">
                   <div className="flex flex-col lg:flex-row items-center gap-2">
                  <p className="text-white font-bold text-4xl">3 .</p>
                  <div className="border-none rounded w-[90%] max-w-[520px] lg:w-130 h-40 bg-gray-700">
                    <div className="flex items-center gap-5">
                        <div className="w-30 h-25 bg-gray-800 relative left-10 rounded-full">
                         <span className="text-6xl relative left-4 top-5">🧠</span>
                        </div>
                    
                     <div className="border-white w-1 relative left-15 bg-white h-40"></div>
                     <p className="text-white font-bold bottom-3 relative ml-12 text-lg">
                     <span className="underline">Project 3:</span> Quiz Web App<br/>
                     <span className="flex items-center gap-1">
            <span className="underline"> Stack used:</span> <FaReact className="w-10 h-10 text-sky-300"/> and  <SiTailwindcss className="w-10 h-10 text-cyan-400"/> 
                     </span>
                     </p>
                     <br/><br/>
                     
                    </div>
                     <button onClick={goToQuizGitHubRepo}
                     className="bg-gradient-to-r relative bottom-12 left-20 cursor-pointer 
                     from-purple-500 via-pink-500 to-red-500 rounded w-[50%] 
                     h-10 block m-auto text-white font-bold">Go To Github</button>
                     
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-2">
                  <p className="text-white font-bold text-4xl">4 .</p>
                 <div className="border-none rounded w-[90%] max-w-[520px] lg:w-130 h-40 bg-gray-700">
                    <div className="flex items-center gap-5">
                    <div className="w-30 h-25 bg-gray-800 relative left-10 rounded-full">
                         <span className="text-6xl relative left-4 top-5">🛒</span>
                        </div>
                     <div className="border-white w-1 relative left-15 bg-white h-40"></div>
                     <p className="text-white font-bold bottom-3 relative ml-12 text-lg">
                     <span className="underline">Project 4:</span> e-commerce web<br/>
                     <span className="flex items-center gap-1">
            <span className="underline"> Stack used:</span> <FaReact className="w-10 h-10 text-sky-300"/>, <SiTypescript className="w-10 h-10 text-blue-600"/>  and  <SiTailwindcss className="w-10 h-10 text-cyan-400"/> 
                     </span>
                     </p>
                    </div>
                    <button onClick={goToECommerceGithubRepo}
                     className="bg-gradient-to-r relative bottom-12 left-20 cursor-pointer 
                     from-purple-500 via-pink-500 to-red-500 rounded w-[50%] 
                     h-10 block m-auto text-white font-bold">Go To Github</button>
                     </div>
                </div>
                 </main>
            <br/>

                <main className="flex flex-col items-center gap-10 lg:flex-row lg:justify-center">
                    <div className="flex flex-col lg:flex-row items-center gap-2">
                  <p className="text-white font-bold text-4xl">5 .</p>
                 <div className="border-none rounded w-[90%] max-w-[520px] lg:w-130 h-40 bg-gray-700">
                    <div className="flex items-center gap-5">
                        <div className="w-30 h-25 bg-gray-800 relative left-10 rounded-full">
                         <span className="text-6xl relative left-4 top-5">🤖</span>
                        </div>
                    
                     <div className="border-white w-1 relative left-15 bg-white h-40"></div>
                     <p className="text-white font-bold bottom-3 relative ml-12 text-lg">
                     <span className="underline">Project 5:</span> AI Study App<br/>
                     <span className="flex items-center gap-1">
                   <span className="underline"> Stacks:</span> <FaHtml5 className="w-9 h-9 text-orange-500"/>, <SiCss3 className="w-9 h-9 text-purple-700"/> and <SiJavascript className="text-yellow-400 w-9 h-9"/>
                     </span>
                     </p>
                     <br/><br/>
                     
                    </div>
                     <button onClick={goToAIStudyAssistantAppRepo}
                     className="bg-gradient-to-r relative bottom-12 left-20 cursor-pointer 
                     from-purple-500 via-pink-500 to-red-500 rounded w-[50%] 
                     h-10 block m-auto text-white font-bold">Go To Github</button>
                     
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-2">
                  <p className="text-white font-bold text-4xl">6 .</p>
                 <div className="border-none rounded w-[90%] max-w-[520px] lg:w-130 h-40 bg-gray-700">
                    <div className="flex items-center gap-5">
                    <div className="w-30 h-25 bg-gray-800 relative left-10 rounded-full">
                         <span className="text-6xl relative left-4 top-5">🌡️</span>
                        </div>
                     <div className="border-white w-1 relative left-15 bg-white h-40"></div>
                     <p className="text-white font-bold bottom-3 relative ml-12 text-lg">
                     <span className="underline">Project 6:</span> Temp Program
                     <span className="flex items-center gap-1">
                          <span className="underline"> Stacks:</span> <FaHtml5 className="w-9 h-9 text-orange-500"/>, <SiCss3 className="w-9 h-9 text-purple-700"/>  and  <SiJavascript className="w-9 h-9 text-yellow-400"/> 
                     </span>
           
                     
                     </p>
                    </div>
                    <button onClick={goToTemperatureConverterRepo}
                     className="bg-gradient-to-r relative bottom-12 left-20 cursor-pointer 
                     from-purple-500 via-pink-500 to-red-500 rounded w-[50%] 
                     h-10 block m-auto text-white font-bold">Go To Github</button> 
                     </div>
                </div>
                 </main>
        
                 <br/>
                 <main className="flex flex-col items-center gap-10 lg:flex-row lg:justify-center">
                   <div className="flex flex-col lg:flex-row items-center gap-2">
                  <p className="text-white font-bold text-4xl">7 .</p>
                  <div className="border-none rounded w-[90%] max-w-[520px] lg:w-130 h-40 bg-gray-700">
                    <div className="flex items-center gap-5">
                        <div className="w-30 h-25 bg-gray-800 relative left-10 rounded-full">
                         <span className="text-6xl relative left-4 top-5">🧮</span>
                        </div>
                    
                     <div className="border-white w-1 relative left-15 bg-white h-40"></div>
                     <p className="text-white font-bold bottom-3 relative ml-12 text-lg">
                     <span className="underline">Project 7:</span> Calculator App<br/>
                     <span className="flex items-center gap-1">
                   <span className="underline"> Stacks:</span> <FaHtml5 className="w-9 h-9 text-orange-500"/>, <SiCss3 className="w-9 h-9 text-purple-700"/> and <SiJavascript className="text-yellow-400 w-9 h-9"/>
                     </span>
                     </p>
                     <br/><br/>
                     
                    </div>
                     <button onClick={goToCalculatorAppRepo}
                     className="bg-gradient-to-r relative bottom-12 left-20 cursor-pointer 
                     from-purple-500 via-pink-500 to-red-500 rounded w-[50%] 
                     h-10 block m-auto text-white font-bold">Go To Github</button>
                     
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-2">
                  <p className="text-white font-bold text-4xl">8 .</p>
                 <div className="border-none rounded w-[90%] max-w-[520px] lg:w-130 h-40 bg-gray-700">
                    <div className="flex items-center gap-5">
                    <div className="w-30 h-25 bg-gray-800 relative left-10 rounded-full">
                         <span className="text-6xl relative left-4 top-5">🎲</span>
                        </div>
                     <div className="border-white w-1 relative left-15 bg-white h-40"></div>
                     <p className="text-white font-bold bottom-3 relative ml-12 text-lg">
                     <span className="underline">Project 8:</span> Dice Game
                     <span className="flex items-center gap-1">
                          <span className="underline"> Stacks:</span> <FaHtml5 className="w-9 h-9 text-orange-500"/>, <SiCss3 className="w-9 h-9 text-purple-700"/>  and  <SiJavascript className="w-9 h-9 text-yellow-400"/> 
                     </span>
           
                     
                     </p>
                    </div>
                    <button onClick={goToDiceRollerGameRepo}
                     className="bg-gradient-to-r relative bottom-12 left-20 cursor-pointer 
                     from-purple-500 via-pink-500 to-red-500 rounded w-[50%] 
                     h-10 block m-auto text-white font-bold">Go To Github</button> 
                     </div>
                </div>
                 </main>
        

               <br/>
                    <main className="flex flex-col items-center gap-10 lg:flex-row lg:justify-center">
                    <div className="flex flex-col lg:flex-row items-center gap-2">
                  <p className="text-white font-bold text-4xl">9 .</p>
                 <div className="border-none rounded w-[90%] max-w-[520px] lg:w-130 h-40 bg-gray-700">
                    <div className="flex items-center gap-5">
                        <div className="w-30 h-25 bg-gray-800 relative left-10 rounded-full">
                         <span className="text-6xl relative left-5 top-5">⏱️</span>
                        </div>
                    
                     <div className="border-white w-1 relative left-15 bg-white h-40"></div>
                     <p className="text-white font-bold bottom-3 relative ml-12 text-lg">
                     <span className="underline">Project 9:</span> StopWatch App<br/>
                     <span className="flex items-center gap-1">
                   <span className="underline"> Stacks:</span> <FaHtml5 className="w-9 h-9 text-orange-500"/>, <SiCss3 className="w-9 h-9 text-purple-700"/> and <SiJavascript className="text-yellow-400 w-9 h-9"/>
                     </span>
                     </p>
                     <br/><br/>
                     
                    </div>
                     <button onClick={goToStopWatchProgramRepo}
                     className="bg-gradient-to-r relative bottom-12 left-20 cursor-pointer 
                     from-purple-500 via-pink-500 to-red-500 rounded w-[50%] 
                     h-10 block m-auto text-white font-bold">Go To Github</button>
                     
                  </div>
                </div>

                <div className="flex flex-col lg:flex-row items-center gap-2">
                  <p className="text-white font-bold text-4xl">10 .</p>
                  <div className="border-none rounded w-[90%] max-w-[520px] lg:w-130 h-40 bg-gray-700">
                    <div className="flex items-center gap-5">
                    <div className="w-30 h-25 bg-gray-800 relative left-10 rounded-full">
                         <span className="text-5xl relative left-6 top-5">✖️</span>
                        </div>
                     <div className="border-white w-1 relative left-12 bg-white h-40"></div>
                     <p className="text-white font-bold bottom-3 relative ml-12 text-lg">
                     <span className="underline">Project 10:</span> TicTacToe App
                     <span className="flex items-center gap-1">
                          <span className="underline"> Stacks:</span> <FaHtml5 className="w-9 h-9 text-orange-500"/>, <SiCss3 className="w-9 h-9 text-purple-700"/>  and  <SiJavascript className="w-9 h-9 text-yellow-400"/> 
                     </span>
           
                     
                     </p>
                    </div>
                   <button onClick={goToTicTacToeRepo}
                     className="bg-gradient-to-r relative bottom-12 left-20 cursor-pointer 
                     from-purple-500 via-pink-500 to-red-500 rounded w-[50%] 
                     h-10 block m-auto text-white font-bold">Go To Github</button>
                     </div>
                </div>
                 </main>
        
                      <br/>
                   <p className="text-white font-bold text-center text-2xl">
                    More Projects will be built and uploaded to my github profile using top frameworks like ReactJS, NextJs, TailwindCSS including Typescript.<br/> Kindly click the button below to keep yourself updated on my github account
                   </p>
                   <button onClick={goMyGithubProfile} className="bg-gradient-to-r cursor-pointer
from-purple-500 via-pink-500 to-red-500 rounded w-[80%] sm:w-[60%] md:w-[40%] lg:w-[30%]
px-4 py-2 h-10 mx-auto text-white font-bold flex items-center justify-center gap-2">My Github Profile
                     <FaGithub className="text-white w-6 h-6"/>
                     </button>
 
                  <br/>

                  <footer className="text-gray-400 text-center font-bold text-xl md:text-2xl lg:text-3xl">
    &copy;{appFooter.year} {appFooter.fullName}. All rights reserved
  </footer>

                    
      </div>
    )
}