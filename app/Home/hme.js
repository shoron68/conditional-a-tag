'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';


export default function Home() {

  const router = useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  // Dummy credentials for testing
  const validEmail = 'test@example.com';
  const validPassword = '123456';

  const handleClick = (e) => {
    e.preventDefault();

    if (email === validEmail && password === validPassword) {
      router.push('/dashboard');
    } else {
      router.push('/register');
    }
  };
  return (
    <>
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100">
      <div className="bg-white p-6 rounded-xl shadow-md w-full max-w-sm">
        <h1 className="text-2xl font-bold mb-4">Login</h1>
        
        <input
          type="email"
          placeholder="Email"
          className="w-full p-2 border rounded mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-2 border rounded mb-4"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {/* Conditional Anchor Tag */}
        <a
          href="#"
          onClick={handleClick}
          className="block w-full text-center bg-blue-500 text-white py-2 rounded hover:bg-blue-600 transition"
        >
          Continue
        </a>
      </div>
    </div>
    
    </>
  );
}
