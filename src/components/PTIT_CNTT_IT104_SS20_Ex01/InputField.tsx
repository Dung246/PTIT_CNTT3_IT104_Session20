import React, { useState } from 'react'

export default function InputField() {
  const [input, setInput] = useState("");

  return (
    <div>
      <h2>Kiểm tra độ dài chuỗi nhập vào</h2>
      <input
        type="text"
        placeholder="Nhập vào đây"
        style={{ width: '400px', height: '30px' }}
        value={input}
        onChange={e => setInput(e.target.value)}
      />
      <br /><br />
      {input.length > 5 && (
        <div style={{
          borderColor: 'red',
          borderRadius: '5px',
          color: 'red',
          backgroundColor: '#ffe6e6',
          padding: '8px'
        }}>
          Chuỗi nhập vào dài hơn 5 kí tự!
        </div>
      )}
    </div>
  )
}