"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import Cell from "./components/cell";

const wins=[
  [0,1,2],
  [3,4,5],
  [6,7,8],
  [0,3,6],
  [1,4,7],
  [2,5,8],
  [0,4,8],
  [2,4,6]
]

export default function Home() {
  const [cells,setCells]=useState(["","","","","","","","","",])
  const [go,setGo]=useState("circel")
  const[winningmessage,setWinningmessage]=useState("");
  useEffect(()=>{
    wins.forEach((win)=>{
      const circelwins=win.every((cell)=>cells[cell]==="circel")
      const crosswins=win.every((cell)=>cells[cell]==="cross")
      if(circelwins){
setWinningmessage("circel wins")
        
      }else if(crosswins){
        setWinningmessage("cross wins")
        
      }
    })
  },[cells,winningmessage])

  useEffect(()=>{
    if(cells.every((cell)=>cell !== "") && !winningmessage){
      setWinningmessage("Drow");
    }
  },[cells,winningmessage])

  return (
    
      <div className="container" >
        <div className="gamebord">
         {cells.map((cell,index) =>(

          <Cell id={index} go={go} setGo={setGo} key={index}
           cells={cells} cell={cell} setCells={setCells}
           winningmessage={winningmessage} />
         )
         )
  
  
        }
        </div>
        <div>{winningmessage}</div>
        {!winningmessage && <div>{`its now ${go} turn !`}</div>}
      </div>
      
  
  );
}
