import React, {ChangeEvent, FC} from 'react';

interface InputProps{
    label?:string;
    value:string;
    onChange:(e:ChangeEvent<HTMLInputElement>) => void;
    className?:string;
    type?:string;
}

const InputF:FC<InputProps>=({className,value,label,onChange,type})=> {
    return (
        <div style={{marginTop:"10px"}}>
            <label style={{fontSize:"large",marginTop:"15px",display:"block"}}>{label}</label>
            <input type={type} className={className} value={value} onChange={onChange}/>
        </div>
    );
}

export default InputF;