"use client";

import React, { useEffect, useState } from 'react';
import { authClient } from '@/lib/auth-client';
// import { redirect } from 'next/navigation';


export default function SigninPage() {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // const {
    //     data: session,
    //     isPending, //loading state
    //     error, //error object
    //     refetch //refetch the session
    // } = authClient.useSession()

    // useEffect(() => {
    //     if (session) {
    //         redirect('/dashboard');
    //     }
    // }, [session])



    async function handleSubmit(e: any) {
        e.preventDefault();
        // handle sign in logic
        const { data, error } = await authClient.signIn.email({

            email,
            password,
            callbackURL: "/dashboard",
            rememberMe: true,
        }, {
            //callbacks
        });
        console.log('Sign in response:', data);
        console.log('Sign in error:', error);


    }

    return (
      <div className="flex min-h-screen items-center justify-center bg-[#fafaf9] p-6">
    <div className="w-full max-w-110 relative">
        {/* Subtle glow for a fresh, attractive feel */}
        <div className="absolute -top-20 -left-20 w-72 h-72 bg-[#e9ede2] rounded-full blur-[100px] opacity-70" />
        
        <div className="relative bg-white border border-[#e2e8e2]/60 p-10 rounded-[2.5rem] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.05)]">
            <div className="mb-10">
                <h1 className="text-3xl font-extrabold tracking-tight text-[#1c1f1c]">Sign In</h1>
                <p className="text-[#848d84] font-medium mt-2">Welcome back. Please enter your details.</p>
            </div>

            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <div className="space-y-2">
                    <label className="text-[11px] font-black text-[#4b524b] uppercase tracking-[0.15em] ml-1">Email Address</label>
                    <input
                        type="text"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="hello@billin.in"
                        className="w-full px-5 py-4 bg-[#fcfcfb] border border-[#eaea e7] rounded-2xl outline-none focus:border-[#a3b18a] focus:ring-4 focus:ring-[#a3b18a]/10 transition-all duration-200 placeholder:text-slate-300"
                    />
                </div>

                <div className="space-y-2">
                    <label className="text-[11px] font-black text-[#4b524b] uppercase tracking-[0.15em] ml-1">Password</label>
                    <input
                        type="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="w-full px-5 py-4 bg-[#fcfcfb] border border-[#eaea e7] rounded-2xl outline-none focus:border-[#a3b18a] focus:ring-4 focus:ring-[#a3b18a]/10 transition-all duration-200 placeholder:text-slate-300"
                    />
                </div>

                <button
                    type="submit"
                    className="w-full py-4 mt-2 bg-[#2d362d] hover:bg-[#1f261f] text-[#f4f5f4] rounded-2xl font-bold tracking-wide shadow-lg shadow-[#2d362d]/10 transition-all hover:shadow-xl active:scale-[0.98]"
                >
                    Continue to App
                </button>
            </form>
        </div>
    </div>
</div>
    );
}