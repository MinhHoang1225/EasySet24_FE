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
    error?:string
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
    error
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
                onChange={onChange}
                className={`px-4 py-2 border ${
                error ? "border-red-500" : "border-gray-300"
                } rounded-sm shadow-sm focus:outline-none focus:ring-2 ${
                error ? "focus:ring-red-500" : "focus:ring-blue-500"
                } focus:border-blue-500 w-full`}
            />
            {error && <span className="text-red-500 text-sm">{error}</span>}
        </div> 
    )
}
export default Input