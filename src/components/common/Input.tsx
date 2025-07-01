import React from "react"

// config ts
type InputProps = {
    label?: string
    type?:string
    id?:string
    name?:string
    placeholder?:string
    value?:string
    className?:string
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void
}

// input
const Input: React.FC<InputProps> = ({
    label,
    type = "text",
    id,
    name,
    placeholder,
    value,
    className = "",
    onChange,
}) =>{
    return(
        <div className="">
            <label 
                className={className} 
                htmlFor={id}>
                    {label}
            </label>
            <input 
                id={id} 
                name={name} 
                value={value} 
                placeholder={placeholder} 
                className="px-10 w-full py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"/>
        </div> 
    )
}
export default Input