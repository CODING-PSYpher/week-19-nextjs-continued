"use client";

import axios from "axios";
import { useRef } from "react";

export default function Signin() {
    const usernameRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);





  return (
    <div className="w-screen h-screen flex justify-center items-center ">
      <div className="border p-2">
        <input ref={usernameRef} type="text" placeholder="username" />
        <input ref={passwordRef} type="password" placeholder="password" />
        <button onClick={() => {
            axios.post("http://localhost:3000/api/v1/signin",{
                username: usernameRef.current?.value,
                password: passwordRef.current?.value
            })
        }}>SignIN</button>
      </div>
    </div>
  );
}