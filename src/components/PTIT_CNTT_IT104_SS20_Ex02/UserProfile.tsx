import React, { useState } from 'react'

export default function UserProfile() {
  const [user, setUser] = useState('');
  const [email, setEmail] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUser(e.target.value);
  };
  const handleChangeEmail = (e: React.ChangeEvent<HTMLInputElement>) => {
    setEmail(e.target.value);
  };

  return (
    <div>
      <form>
        <h3>Thông tin người dùng</h3>
        <input
          type="text"
          placeholder="Nhập tên"
          value={user}
          onChange={handleChange}
        />
        <br /><br />
        <input
          type="email"
          placeholder="Nhập email"
          value={email}
          onChange={handleChangeEmail}
        />
        <br /><br />
        <button type="button">Gửi</button>
      </form>
      <div>
        <p>Tên: {user}</p>
        <p>Email: {email}</p>
      </div>
    </div>
  );
}