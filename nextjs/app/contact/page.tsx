"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { TypeAnimation } from "react-type-animation";
export default function Contact(){
    useEffect(() => {
        document.title = "Contact | Olamide";
    }, []);
    const [firstname, setFirstName] = useState<string>("");
    const [lastName, setLastName] = useState<string>("");
    const [email, setEmail] = useState<string>("");
    const [phoneNumber, setPhoneNumber] = useState<string>("");
    const [firstnamePh, setFirstNamePh] = useState<string>("Enter Your Surname");
    const [lastnameph, setLastNamePh] = useState<string>("Enter Your Name");
    const [emailPh, setEmailPh] = useState<string>("Enter Your Email");
    const [phoneNumberPh, setPhoneNumberPh] = useState<string>("Enter Your PhoneNumber");
    const [message, setMessage] = useState<string>("")
    const tag: string = "</>";

    const sendMessage = (e: React.MouseEvent<HTMLButtonElement>) => {
        e;
        if(!firstname || !lastName || !email || !phoneNumber || !message){
            window.alert("Please fill in all details");
            return;
        }
        const text =`New Message from Portfolio form
     Name: ${firstname} ${lastName}
     Email: ${email}
     PhoneNumber: ${phoneNumber}
     Message: ${message}`;
   const phone : string = "2347086575277";
   const url: string = `https://wa.me/${phone}?text=${encodeURIComponent(text)}`;
   window.open(url, "_blank", "noopener noreferrer");
    };


    interface footer{
      fullName: string,
      year: number,
    };
    const appFooter: footer = {
     fullName: "Ogunjobi Olamide",
     year: new Date().getFullYear(),
    };

    return(
        <div>
            <div className="flex flex-col lg:flex-row justify-center items-center gap-4 lg:gap-190">
    <h1 id="ola" className="text-purple-500 font-bold mr-20 text-lg">
    Olamide{tag}
    </h1>
    <nav className="flex text-gray-400 font-light text-md justify-center items-center gap-2">
    <Link className="hover:text-purple-500" href="/">Home</Link>|
    <Link className="hover:text-purple-500" href="/about">About</Link>|
    <Link className="text-purple-500 underline" href="/contact">Contact</Link>|
    <Link className="hover:text-purple-500" href="/projects">Projects</Link>
    </nav>
    </div>

      <div className="text-center text-purple-400 text-3xl sm:text-4xl lg:text-5xl font-bold px-4">
      <TypeAnimation sequence={[
        "If you have a project in mind", 1000,
        "Reach out to me", 1000,
        "Contact Me"
       ]}
       wrapper="h1"
       speed={50}
       repeat={Infinity} />
      </div>
       <br/><br/>
         <section className="flex flex-col lg:flex-row justify-center items-center gap-10 lg:gap-5 px-6">
          <Image
          src="/images/3d ola.jpeg"
          alt="a 3d cartoon(man) beside a phone showing a contact form"
           width={300} height={350} className="object-fill relative lg:bottom-40"/>

        <div className="relative lg:bottom-10 w-full lg:w-[50%]">
        <label className="font-bold text-2xl text-white" htmlFor="firstname">First Name</label><br/>
        <input type="text"
        value={firstname}
        onChange={(e: React.ChangeEvent<HTMLInputElement>) => setFirstName(e.target.value)}
        placeholder={firstnamePh}
        onFocus={() => setFirstNamePh("")}
        onBlur={() => setFirstNamePh("Enter Your Surname")}
        className="w-full lg:w-[50%] h-10 rounded border-white text-white placeholder:pl-2 capitalize bg-slate-950 font-light"/>
        <br/><br/>

       <label className="font-bold text-2xl text-white" htmlFor="lastname">Last Name</label><br/>
       <input type="text"
       value={lastName}
       onChange={(e: React.ChangeEvent<HTMLInputElement>) => setLastName(e.target.value)}
       placeholder={lastnameph}
       onFocus={() => setLastNamePh("")}
       onBlur={() => setLastNamePh("Enter Your Name")}
       className="w-full lg:w-[50%] h-10 rounded border-white text-white placeholder:pl-2 capitalize bg-slate-950 font-light"/>
 
<br/><br/>
      <label className="font-bold text-2xl text-white" htmlFor="email">Email</label><br/>
      <input type="email"
       value={email}
       onChange={(e: React.ChangeEvent<HTMLInputElement>) => setEmail(e.target.value)}
       placeholder={emailPh}
       onFocus={() => setEmailPh("")}
       onBlur={() => setEmailPh("Enter Your Name")}
       className="w-full lg:w-[50%] h-10 rounded border-white text-white capitalize placeholder:pl-2 bg-slate-950 font-light"/>

      <br/><br/>

      <label className="font-bold text-2xl text-white" htmlFor="email">Phone Number</label><br/>
      <input type="phone"
       value={phoneNumber}
       onChange={(e: React.ChangeEvent<HTMLInputElement>) => setPhoneNumber(e.target.value)}
       placeholder={phoneNumberPh}
       onFocus={() => setPhoneNumberPh("")}
       onBlur={() => setPhoneNumberPh("Enter Your PhoneNumber")}
       className="w-full lg:w-[50%] h-10 rounded border-white text-white capitalize placeholder:pl-2 bg-slate-950 font-light"/>
   <br/><br/>
       <textarea
       value={message}
       onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setMessage(e.target.value)}
  placeholder="Enter your message"
  className="w-full lg:w-[50%] h-32 rounded border border-white text-white placeholder:pl-2 bg-slate-950 font-light"
/>      
    <br/><br/>
        <button onClick={sendMessage}
         className="bg-gradient-to-r from-purple-500 via-pink-500 to-red-500 
 rounded text-white font-bold cursor-pointer w-full sm:w-50 h-10 px-4 py-2">Submit</button>
         <br/><br/>
         <footer className="text-gray-400 text-center font-bold text-lg lg:text-3xl">
    &copy;{appFooter.year} {appFooter.fullName}. All rights reserved
  </footer>
        
        </div>
        
        
        
          </section>
        </div>
    )
}


