import React, {FC} from "react";
import "./RefetchStyle.css"

interface RefreshProps {
    onClick:() => void;
    label:string;
}
const Refetch:FC<RefreshProps>=({onClick,label})=>{
    return (
        <div>
            <button className={"btn-style"} onClick={onClick}>{label}</button>
        </div>
    )
}

export default Refetch;