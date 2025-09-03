import React,{useState,useEffect} from 'react'

export default function PageTitle() {
    const [name,setName]=useState("");
    useEffect(() => {
        document.title = `${name}`;
    }, [name])
  return (      
    <div>
      <form action="">
        <h2>Chào mừnng bạn đến với trang của chúng tôi </h2>
        <input 
          type="text" 
          placeholder='Nhập tên của bạn' 
          value={name}
          onChange={e =>setName(e.target.value)} />
        <h3>Tiêu đề trang sẽ thay đổi khi bạn nhập vào trường trên</h3>
      </form>
    </div>
  )
}
