// src/components/SignUp.jsx
import React, { useState } from 'react';

const SignUp = ({ onSubmit, onSwitchmode }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit({ name, email });
  };

  return (
    <div className="bg-white p-6 rounded-lg shadow-md w-80">
      <h2 className="text-xl font-bold mb-4">Sign Up</h2>
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="border px-3 py-2 rounded"
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className="border px-3 py-2 rounded"
        />
        <button type="submit" className="bg-purple-500 text-white py-2 rounded">
          Sign Up
        </button>
      </form>
      <p className="mt-3 text-sm">
        Already have an account?{' '}
        <button onClick={onSwitchmode} className="text-purple-500 underline">
          Login
        </button>
      </p>
    </div>
  );
};

export default SignUp;
