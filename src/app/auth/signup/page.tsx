"use client";

import React, { useState } from 'react';
import { authClient } from '@/lib/auth-client';
import { useRouter } from 'next/navigation'; // Use useRouter instead of redirect


const SignupPage = () => {
    const router = useRouter(); // Initialize the router
    const [name, setName] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    async function handleSubmit(e: any) {
        e.preventDefault();
        
        const { data, error } = await authClient.signUp.email({
            name: name,
            email: email,
            password: password,
            callbackURL: "/dashboard",
        },
        {
            onRequest: (ctx) => {
                console.log("making the request...");
            },
            onSuccess: (ctx) => {
                // In Client Components, we use router.push() 
                // to avoid the "NEXT_REDIRECT" error crash.
                router.push("/dashboard");
            },
            onError: (ctx) => {
                console.error("Error signing up:", ctx.error);
            },
        });
        
        console.log("Signup response:", data);
    }

const handleGoogleSignUp = async () => {
      const data = await authClient.signIn.social({
    provider: "google",
  });
  console.log("Google SignUp response:", data);
};



    return (
        <div className="flex min-h-screen items-center justify-center bg-gray-50">
            <div className="w-full max-w-sm p-6 bg-white border border-gray-200 rounded-2xl shadow-sm">
                <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    <input
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Name"
                        className="w-full px-4 py-2 border border-gray-300 rounded-xl outline-none"
                    />
                    <input
                        type="text"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your email"
                        className="w-full px-4 py-2 border border-gray-300 rounded-xl outline-none"
                    />
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="Your password"
                        className="w-full px-4 py-2 border border-gray-300 rounded-xl outline-none"
                    />
                    <button
                        type="submit"
                        className="w-full py-2 bg-black text-white rounded-xl font-medium"
                    >
                        Signup
                    </button>
                    <h1>OR</h1>
                    <button  onClick={handleGoogleSignUp} >SignUp with Google</button>
                </form>
            </div>
        </div>
    );
};

export default SignupPage;