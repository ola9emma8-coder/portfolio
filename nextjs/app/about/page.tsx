"use client";
import Link from "next/link";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
import { FaLaptopCode, FaGraduationCap, FaBrain, FaMobile, FaBullseye, FaCode, FaReact, FaRocket } from "react-icons/fa";
import { useRouter } from "next/navigation";
import { SiJavascript, SiNextdotjs, SiTypescript, SiTailwindcss } from "react-icons/si";
import { useEffect } from "react";

export default function About(){
  useEffect(() => {
  document.title = "About | Olamide";
}, []);
    const tag: string = "</>";
    const router = useRouter();
    const url: string = "/contact";
    const goToContactPage = (e: React.MouseEvent<HTMLButtonElement>) => {
     e.preventDefault();
     router.push(url);
    };
const goals = ["- Build Scalable and Responsive Web Applications", "- Continuously Improve My Skills", "- Work On Meaningful Projects"];
const listofgoals = goals.map((goal, index) => <li key={index}>{goal}</li>);
interface footer{
    fullName: string,
    year: number,
  };
  const appFooter: footer = {
    fullName: "Ogunjobi Olamide",
    year: new Date().getFullYear(),
  };
  const sendEmail = (e:React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    window.open("https://mail.google.com/mail/?view=cm&to=youremail@example.com&su=Project%20Inquiry&body=Hi%20Olamide,%0A%0AI%20would%20like%20to%20discuss%20a%20project.", 
      "_blank", "noopener noreferrer")
  };
    return(
    <div>
    <div className="flex flex-col lg:flex-row justify-center items-center gap-4 lg:gap-190">
    <h1 id="ola" className="text-purple-500 font-bold mr-20 text-lg">
    Olamide{tag}
    </h1>
    <nav className="flex text-gray-400 font-light text-md justify-center items-center gap-2">
    <Link className="hover:text-purple-500" href="/">Home</Link>|
    <Link className="text-purple-500 underline" href="/about">About</Link>|
    <Link className="hover:text-purple-500" href="/contact">Contact</Link>|
    <Link className="hover:text-purple-500" href="/projects">Projects</Link>
    </nav>
    </div>


      <div className="text-purple-400 text-center text-5xl font-bold">
   <TypeAnimation
        sequence={[
          'Coding...', 1000,
          'Building cool UIs...', 1000,
          'Fixing bugs...', 1000,
          'Learning every day...', 1000,
          'Creating amazing web experiences...', 1000,
        ]}
        wrapper="h1"
        speed={50}
        repeat={Infinity}
      />
      </div>
        
    <section className="flex flex-col lg:flex-row text-center lg:text-left justify-center relative top-10 items-center gap-6 lg:gap-5 px-6">
    <Image className="rounded-lg object-fill"
    src="/images/3d olamide.jpeg"
    alt="an image of olamide coding on his laptop"
    width={250} height={250}
    />

     <div className="relative bottom-10">
     <p className="text-white font-bold text-md mt-4">
     👨‍💻 Ogunjobi Olamide
     </p>
     <h1 className="text-white font-semibold text-xl mt-2 capitalize">
     a full stack web developer
     </h1>
     <p className="text-gray-500 font-extralight text-md">
     As a Full Stack Web Developer, i am responsible for designing and building<br/>
     complete web applications from start to finish. This includes creating user<br/>
     interfaces, writing server-side code, and managing databases with my<br/>
     comprehensive knowledge of the entire web development process. i can<br/>
     efficiently turn ideas into fully functional websites or applications
     </p>
     <button onClick={goToContactPage} className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 mt-5 cursor-pointer  text-white font-bold px-4 py-2 rounded">
      Contact Me
</button>
     </div>
     </section>

<br/><br/><br/>

   <h1 className="text-white underline flex items-center gap-1 text-4xl">
    <FaLaptopCode className="w-10 h-10 text-cyan-400 ml-6 lg:ml-120"/>My Background</h1>
      <div className="text-white font-bold mt-5 text-center capitalize text-2xl">
      <TypeAnimation sequence={[
      "Web development", 1000,
      "My journey to web development began in 2023 where i became interested in how websites work, since then i've been learning and building projects using modern web technologies"
      ]}
       wrapper="p"
       speed={50}
      repeat={Infinity}
      />
      </div>

      <br/><br/>
      <h1 className="text-white underline flex ml-6 lg:ml-130 items-center gap-1 text-4xl">
      <FaGraduationCap className="w-10 h-10 text-purple-400"/>Education
      </h1>
      <div className="text-white font-bold mt-5 text-center capitalize text-2xl">
      <TypeAnimation sequence={[
      "My Education", 1000,
      "I have a solid educational background including high school and primary school, a bachelor of science in the making in Computer Science and Engineering(CSE)"
      ]}
      wrapper="p"
      repeat={Infinity}
      speed={50} />
      </div>

<br/>

     <section className="flex flex-col lg:flex-row justify-center items-center gap-10 lg:gap-15 px-6">
     <div className="w-50 h-20 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded">
    <div className="relative top-1 right-5">
    <span className="text-sm text-white font-bold relative left-9">⚪
     2010-2012
     </span>
     <div className="border-0 rounded bg-gray-300 w-0.5 h-5 relative bottom-1 left-11"></div>
     <span className="text-sm text-white font-bold bottom-3 relative left-9">⚪
     KHMS
     </span>
     <div className="w-40 h-10 relative left-7 bottom-8 bg-white rounded">
      <p className="text-black font-bold mt-7 text-center">Nursery School</p>
     </div>
     </div>
    </div>
     

     <div className="w-50 h-20 bg-black rounded">
    <div className="relative top-1 right-5">
    <span className="text-sm text-white font-bold relative left-9">⚪
     2012-2016
     </span>
     <div className="border-0 rounded bg-gray-300 w-0.5 h-5 relative bottom-1 left-11"></div>
     <span className="text-sm text-white font-bold bottom-3 relative left-9">⚪
     KHMS
     </span>
     <div className="w-40 h-10 relative left-7 bottom-8 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded">
      <p className="text-white font-bold mt-7 text-center">Primary School</p>
     </div>
     </div>
     </div>
     </section>

<br/><br/><br/>
       <section className="flex flex-col lg:flex-row justify-center items-center gap-10 lg:gap-15 px-6">
     <div className="w-50 h-20 bg-black rounded">
    <div className="relative top-1 right-5">
    <span className="text-sm text-white font-bold relative left-9">⚪
     2016-2022
     </span>
     <div className="border-0 rounded bg-gray-300 w-0.5 h-5 relative bottom-1 left-11"></div>
     <span className="text-sm text-white font-bold bottom-3 relative left-9">⚪
     FAGE
     </span>
     <div className="w-40 h-10 relative left-7 bottom-8 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded">
      <p className="text-white font-bold mt-7 text-center">High School</p>
     </div>
     </div>
    </div>
     

     <div className="w-50 h-20 bg-black rounded">
    <div className="relative top-1 right-5">
    <span className="text-sm text-white font-bold relative left-9">⚪
     2023-Present
     </span>
     <div className="border-0 rounded bg-gray-300 w-0.5 h-5 relative bottom-1 left-11"></div>
     <span className="text-sm text-white font-bold bottom-3 relative left-9">⚪
     OAU
     </span>
     <div className="w-40 h-10 relative left-7 bottom-8 bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 rounded">
      <p className="text-white font-bold mt-7 text-center">University</p>
     </div>
     </div>
     </div>
     </section>


      <br/><br/><br/>

      <div className="text-white font-bold underline text-center text-4xl">
      <TypeAnimation sequence={[
      "Strengths and Skills", 1000,
      "Why I Stand Out", 1000,
      "What Sets Me Apart?"
      ]}
      repeat={Infinity}
      speed={50}
      wrapper="h1" />
      </div>
      
      <br/><br/>
      <section className="flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-15 px-6">
        <div className="bg-gray-600 rounded w-80 h-50">
         <div className="w-30 h-30 bg-slate-950 relative bottom-10 block m-auto rounded">
         <FaBrain className="text-purple-500 relative top-10 block m-auto w-12 h-12"/>
         </div>
        <h1 className="text-white font-bold relative bottom-10 text-2xl text-center">Problem Solving</h1>
        <p className="font-extralight text-white relative bottom-10 text-center text-md">
        I enjoy breaking down complex problems and finding efficient solutions through clean and logical code.
        </p>
        </div> 

        <div className="bg-gray-600 rounded w-80 h-50">
          <div className="w-30 h-30 bg-slate-950 relative bottom-10 block m-auto rounded">
          <FaLaptopCode className="text-cyan-400 relative top-10 block m-auto w-12 h-12"/>
          </div>
       <h1 className="text-white font-bold relative bottom-10 text-2xl text-center">Maintainable Code</h1>
       <p className="font-extralight text-white relative bottom-10 text-center text-md">
        I focus on writing structured, readable, and maintainable code that is easy to scale and improve.
       </p>
        </div>   
        </section>

<br/><br/>
        <section className="flex flex-col lg:flex-row justify-center items-center gap-8 lg:gap-15 px-6">
           <div className="bg-gray-600 rounded w-80 h-50">
               <div className="w-30 h-30 bg-slate-950 relative bottom-10 block m-auto rounded">
               <FaMobile className="text-emerald-400 relative top-10 w-12 h-12 block m-auto"/>
               </div>
        <h1 className="text-white font-bold relative bottom-10 text-2xl text-center">Responsive Design</h1>
        <p className="font-extralight text-white relative bottom-10 text-center text-md">
            I build responsive websites that adapt seamlessly across mobile, tablet, and desktop devices.
        </p>
           </div>

          
         <div className="bg-gray-600 rounded w-80 h-50">
            <div className="w-30 h-30 bg-slate-950 relative bottom-10 block m-auto rounded">
            <FaBullseye className="text-red-500 relative top-10 w-12 h-12 block m-auto"/>
            </div>
        <h1 className="text-white font-bold relative bottom-10 text-2xl text-center">Attention Detail</h1>
        <p className="font-extralight text-white relative bottom-10 text-center text-md">
            I pay close attention to small details to ensure every interface looks polished and works smoothly.
        </p>
            </div>        
        </section>
     <br/><br/>
        
      <h1 className="flex items-center gap-1 ml-6 lg:ml-130 text-white font-bold text-4xl">
      <FaCode className="w-12 h-12 underline text-purple-500"/> Tech Stack</h1>
      <p className="text-white text-center font-light text-2xl">
        Here are some of the technologies I use to build modern and responsive web applications.
      </p>


      <section className="flex flex-col lg:flex-row justify-center items-start gap-10 lg:gap-7 px-6">
    <div>
        <div className="flex items-center gap-1">
    <SiJavascript className="text-yellow-400 w-12 h-12"/>
    <h1 className="text-white text-2xl font-bold">Javascript<br/>
    <span className="font-extralight ">Core language for interactive web applications</span>
    </h1>
     </div>
<br/>
       <div className="flex items-center gap-1">
       <SiNextdotjs className="text-white w-12 h-12"/>
       <h1 className="text-white text-2xl font-bold">NextJS<br/>
       <span className="font-extralight">Full-stack React framework for modern web apps</span>
       </h1>
       </div>

       <br/>
    <div className="flex items-center gap-1">
    <FaReact className="text-sky-300 w-12 h-12"/>
    <h1 className="text-white text-2xl font-bold">React Native<br/>
    <span className="font-extralight">Cross-platform mobile app development</span>
    </h1>
    </div>
   </div>
     


         <div>
    <div className="flex items-center gap-1">
      <FaReact id="reactlogo" className="text-sky-400 w-12 h-12"/>
      <h1 className="text-white text-2xl font-bold">ReactJS<br/>
      <span className="font-extralight">Building reusable and dynamic UI components</span>
      </h1>
    </div>
<br/>
       <div className="flex items-center gap-1">
       <SiTypescript className="text-blue-600 w-12 h-12"/>
       <h1 className="text-white text-2xl font-bold">Typescript<br/>
       <span className="font-extralight">Type-safe JavaScript for scalable applications</span>
       </h1>
       </div>

<br/>
       <div className="flex items-center gap-1">
       <SiTailwindcss className="text-cyan-400 w-12 h-12"/>
       <h1 className="text-white text-2xl font-bold">Tailwind CSS<br/>
       <span className="font-extralight">Utility-first styling for responsive UI design</span>
       </h1>
       </div>
        </div>
      </section>
 
 <br/><br/>
      <h1 className="text-center flex items-center text-white font-bold text-4xl">
      <FaRocket className="text-orange-500 ml-6 lg:ml-140 w-12 h-12"/>Goals</h1>
      <ul className="text-white font-bold text-2xl text-center">{listofgoals}</ul>
<br/><br/>
      <p className="text-2xl text-center text-white font-bold">If you'd like to work together or have a project in mind, feel free to reach out.</p>
      <div className="flex flex-col sm:flex-row justify-center items-center gap-5">
    <button onClick={goToContactPage} className="bg-gradient-to-r from-purple-500 via-pink-500 px-4 py-2 to-red-500 
    cursor-pointer rounded w-50 h-10 text-white font-bold text-lg">Contact Me</button>
    <button onClick={sendEmail} className="bg-gradient-to-r from-purple-500 via-pink-500 px-4 py-2 to-red-500 
    cursor-pointer rounded w-50 h-10 text-white font-bold text-lg">Send Email</button>
      </div>
      <br/>
      <footer className="text-gray-400 text-center font-bold text-3xl">
    &copy;{appFooter.year} {appFooter.fullName}. All rights reserved
  </footer>
    </div>
    )
}