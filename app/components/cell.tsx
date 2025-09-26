import { Dispatch, SetStateAction } from "react";

type CellProps ={
    id:number;
go:string;
setGo:Dispatch<SetStateAction<string>>;
cells:string[];
setCells:Dispatch<SetStateAction<string[]>>;
cell:string;
winningmessage:string;
}


const Cell= ({go,setGo,id,cells,setCells,cell,winningmessage }:CellProps)=>{

    const handelclick= ()=>{
        if(winningmessage){
            return;
        }
        const nottaken=!cells[id]
        if(nottaken){
            if(go==="circel"){
            handelCellchange("circel")
             setGo("cross")}
        else if(go==="cross"){
            handelCellchange("cross") 
            setGo('circel')}
        }
        
    }
    const handelCellchange=(celltochange:string)=>{
        let copyCells=[...cells]
        copyCells[id]=celltochange
        setCells(copyCells)

    }
    return <div className="square" onClick={handelclick}>
        <div className={cell}>{cell ?(cell==="circel"?"o":"x"):""}</div>
    </div>

}

export default Cell;