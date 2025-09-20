import React from 'react'

export default function Input({type, name, value, placeholder}) {
  return (
    <div>
        <label>
            <input
                className = ""
                type = {type}
                name = {name}
                value = {value}
                placeholder = {placeholder}
            />
        </label>
      
    </div>
  )
}
