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
    <div className="flex-1 flex flex-col items-center justify-center p-6 bg-transparent">
        <div className="w-full max-w-sm">
            <div className="bg-white border border-[#e2e8e2]/60 p-8 rounded-2xl shadow-sm">
                <div className="mb-8">
                    <h1 className="text-xl font-bold tracking-tight text-[#1c1f1c]">Create Account</h1>
                    <p className="text-sm text-[#848d84] mt-1">Join Billin.in to start managing your business.</p>
                </div>

                <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-[#a3b18a] uppercase tracking-widest ml-1">Full Name</label>
                        <input
                            type="text"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Name"
                            className="w-full px-4 py-2.5 bg-white border border-[#e2e8e2] rounded-xl outline-none focus:border-[#a3b18a] focus:ring-4 focus:ring-[#a3b18a]/10 transition-all duration-200 text-sm"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-[#a3b18a] uppercase tracking-widest ml-1">Email Address</label>
                        <input
                            type="text"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="Your email"
                            className="w-full px-4 py-2.5 bg-white border border-[#e2e8e2] rounded-xl outline-none focus:border-[#a3b18a] focus:ring-4 focus:ring-[#a3b18a]/10 transition-all duration-200 text-sm"
                        />
                    </div>

                    <div className="space-y-1.5">
                        <label className="text-[10px] font-black text-[#a3b18a] uppercase tracking-widest ml-1">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Your password"
                            className="w-full px-4 py-2.5 bg-white border border-[#e2e8e2] rounded-xl outline-none focus:border-[#a3b18a] focus:ring-4 focus:ring-[#a3b18a]/10 transition-all duration-200 text-sm"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full py-3 mt-2 bg-[#2d362d] hover:bg-[#1f261f] text-white text-sm font-bold tracking-wide rounded-xl shadow-md transition-all active:scale-[0.98]"
                    >
                        Sign Up
                    </button>

                    <div className="relative flex items-center py-2">
                        <div className="grow border-t border-[#e2e8e2]"></div>
                        <span className="shrink mx-4 text-[10px] font-black text-[#a3b18a] uppercase tracking-widest">OR</span>
                        <div className="grow border-t border-[#e2e8e2]"></div>
                    </div>

                    <button 
    type="button"
    onClick={handleGoogleSignUp} 
    className="w-full py-3 bg-white border border-[#e2e8e2] text-[#1c1f1c] text-sm font-bold rounded-xl hover:bg-[#fafaf9] transition-all active:scale-[0.98] flex items-center justify-center gap-2"
>
    <svg className="w-4 h-4" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
    </svg>
    SignUp with Google
</button>
                </form>
            </div>
        </div>
    </div>
);
}
export default SignupPage;