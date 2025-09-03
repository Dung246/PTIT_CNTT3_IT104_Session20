import React,{useEffect, useRef, useState} from 'react'

export default function FocusInput() {
    const [isOpen,setIsOpen]=useState(false)
    const input=useRef<HTMLInputElement | null>(null)
    useEffect(()=>{
        if(isOpen && input.current){
            input.current.focus()
        }
    },[isOpen])
  return (
    <div>
      <h3>Ứng dụng React với Modal và Focus Input</h3>
      <button onClick={()=>setIsOpen(true)}>Mở Modal</button>
      {isOpen &&(
        <div>
            <h3>Đăng nhập</h3>
            <input type="text" ref={input} placeholder='Nhập tên người dùng' />
            <br />
            <button onClick={()=>setIsOpen(false)}>Đóng</button>
        </div>
      )
      }
    </div>
  )
}
