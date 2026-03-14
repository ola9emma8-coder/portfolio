"use client";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
export const metadata = {
    title: "notfound"
}
export default function NotFound(){
    const router = useRouter();
 useEffect(() => {
  setTimeout(() => {
    router.replace("/home");
  }, 3000);
}, []);
  return(
    <div>
        <h1 className="text-center text-6xl font-bold text-purple-500">Oooopps...</h1>
    <div className="flex jusity-center items-center gap-3">
    <p className="text-4xl font-bold text-white">404</p><span className="text-white font-semibold text-2xl">|</span>
    <p className="text-4xl font-bold text-white">Page Not Found</p>
    </div>
    </div>
  )
}