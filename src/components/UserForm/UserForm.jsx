import React, { useState } from 'react';
import './UserForm.css';

const UserForm = () => {
  // Стан для всієї форми в одному об'єкті
  const [formData, setFormData] = useState({
    name: '',
    surname: '',
    groupCode: '',
    email: ''
  });

  // Універсальний обробник для всіх інпутів
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,       // копіюємо існуючі дані
      [name]: value      // оновлюємо тільки те поле, яке змінили
    });
  };

  return (
    <div className="user-form-container">
      <h2>Форма реєстрації</h2>
      <form className="user-form">
        <input 
          type="text" name="name" placeholder="Ім'я" 
          value={formData.name} onChange={handleChange} 
        />
        <input 
          type="text" name="surname" placeholder="Прізвище" 
          value={formData.surname} onChange={handleChange} 
        />
        <input 
          type="text" name="groupCode" placeholder="Код групи" 
          value={formData.groupCode} onChange={handleChange} 
        />
        <input 
          type="email" name="email" placeholder="Електронна пошта" 
          value={formData.email} onChange={handleChange} 
        />
      </form>

      <div className="display-data">
        <h3>Введені дані:</h3>
        <ul>
          <li><strong>Ім'я:</strong> {formData.name}</li>
          <li><strong>Прізвище:</strong> {formData.surname}</li>
          <li><strong>Група:</strong> {formData.groupCode}</li>
          <li><strong>Email:</strong> {formData.email}</li>
        </ul>
      </div>
    </div>
  );
};

export default UserForm;