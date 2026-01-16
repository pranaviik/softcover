"use client";
import Link from "next/link"
import { useState, useEffect } from "react";

export default function Session() {

    const[isRunning, setIsRunning]=useState(false);
    const[time,setTime]=useState(0);

    const getH = (s: number) => ('0'+Math.floor(s/3600)).slice(-2)
    const getM = (s: number) => ('0'+Math.floor(s/60)%60).slice(-2)
    const getS = (s: number) => ('0'+Math.floor(s%60)).slice(-2)

    const formatTime = (s: number) =>`${getH(s)}:${getM(s)}:${getS(s)}`;
    useEffect(() => {
    let interval;
    if (!isRunning) return;
    interval = setInterval(() => {
      setTime(prev => prev + 1);
    }, 1000);

    return () => {
        clearInterval(interval);
    }
  }, [isRunning]);

  function handleStart() {
    setIsRunning(prev => !prev);
  }
    
  return (

    <main className=" flex flex-col justify-center items-center w-screen h-screen">
      <div className=" space-y-10">
        <h1 className=" text-background text-6xl py-10">{formatTime(time)}</h1>
        
        <button onClick={handleStart} className=" min-w-64 bg-background text-muted text-xl rounded-3xl px-18 py-3">{isRunning ? "Pause Session" : "Start Session"}</button>
        <Link href="/"><button className=" min-w-64 bg-background text-muted text-xl rounded-3xl px-18 py-3">End Session</button>
</Link>
      </div>
    </main>
  )
}
