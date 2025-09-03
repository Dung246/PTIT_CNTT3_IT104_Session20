import React, { useReducer } from 'react';
const initialState = {
  name: '',
  email: ''
};
const reducer = (state : any, action) => {
  switch (action.type) {
    case 'UPDATE':
      return {
        ...state,
        [action.field]: action.value
      };
    default:
      return state;
  }
};

  const Ex08 = () => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const handleChange = (e:any) => {
    dispatch({
      type: 'UPDATE',
      field: e.target.name,
      value: e.target.value
    });
  };

  return (
    <div style={{
      maxWidth: '400px',
      margin: '50px auto',
      padding: '30px',
      borderRadius: '12px',
      boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
      fontFamily: 'Arial'
    }}>
      <h2 style={{ textAlign: 'center', color: '#333' }}>User Information Form</h2>

      <div style={{ marginBottom: '15px' }}>
        <label>Tên:</label><br />
        <input
          type="text"
          name="name"
          value={state.name}
          onChange={handleChange}
          placeholder="Nhập tên..."
          style={{ width: '100%', padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
      </div>

      <div style={{ marginBottom: '15px' }}>
        <label>Email:</label><br />
        <input
          type="email"
          name="email"
          value={state.email}
          onChange={handleChange}
          placeholder="Nhập email..."
          style={{ width: '100%', padding: '8px', borderRadius: '5px', border: '1px solid #ccc' }}
        />
      </div>

      <div style={{
        backgroundColor: '#f8f9fa',
        padding: '15px',
        borderRadius: '8px',
        border: '2px solid #d1e7dd',
        color: '#0f5132'
      }}>
        <h4>Thông tin người dùng:</h4>
        <p><strong>Tên:</strong> {state.name || '(Chưa nhập)'}</p>
        <p><strong>Email:</strong> {state.email || '(Chưa nhập)'}</p>
      </div>
    </div>
  );
};

export default Ex08;
