import React, { useState } from "react";
import {
  Menu,
  Search,
  Globe,
  UserCircle2,
  X,
} from "lucide-react";


const NavBar = ()=>{
  const[menu,setMenu]=useState(false);
  return(
    <div className="w-full border-b bg-white">
      <div className="max-w-7xl mx-auto px-6 md:px-8">
         <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-4">
            <button className="lg:hidden" onClick={()=>setMenu(!menu)}>
             {menu?<X size={26}/>:<Menu size={26}/>}
            </button>
            <div className="flex items-center gap-2">
              <h2 className="font-bold text-2xl text-blue-500">Tour.com</h2>
            </div>
          </div>
         <div className=" md:flex flex-1 justify-center px-6">
          <div className="flex items-center gap-2 border rounded-full px-4 py-2 w-full max-w-xl">
            <Search size={18} />
              <input
                type="text"
                placeholder="Search"
                className="outline-none w-full bg-transparent"
              />
          </div>
    
         </div>
             <div className="hidden lg:flex items-center gap-6">
            <button className="border rounded-full px-5 py-2 font-medium hover:bg-gray-100 transition">
              ✨ Plan with AI
            </button>

            <a href="/" className="font-medium">
              Discover
            </a>

            <a href="/" className="font-medium">
              Review
            </a>

            <div className="flex items-center gap-1 font-medium">
              <Globe size={18} />
              INR
            </div>

            <button className="bg-black text-white px-5 py-2 rounded-full font-medium">
              Sign in
            </button>
          </div>

           <div className="lg:hidden">
            <UserCircle2 size={28} />
          </div>
         </div>
      </div>
         <div className="hidden lg:block border-t">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center gap-8 h-12 text-[17px] font-medium">
            <a
              href="/"
              className="border-b-2 border-black pb-2"
            >
              Lucknow
            </a>

            <a href="/">Things to Do</a>
            <a href="/">Hotels</a>
            <a href="/">Restaurants</a>
            <a href="/">Forums</a>
          </div>
        </div>
      </div>
        {menu && (
        <div className="lg:hidden border-t bg-white">
          <div className="flex flex-col p-4 gap-4 font-medium">
            <a href="/">Discover</a>
            <a href="/">Review</a>
            <a href="/">Things to Do</a>
            <a href="/">Hotels</a>
            <a href="/">Restaurants</a>
            <a href="/">Forums</a>

            <button className="border rounded-full px-5 py-2">
              ✨ Plan with AI
            </button>

            <button className="bg-black text-white rounded-full px-5 py-2">
              Sign in
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default NavBar