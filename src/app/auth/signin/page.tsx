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
        <div className="flex-1 flex flex-col items-center justify-center p-6">
            <div className="w-full max-w-sm">
                <div className="bg-white border border-[#e2e8e2]/60 p-10 rounded-2xl shadow-sm">
                    <div className="mb-8">
                        <h1 className="text-xl font-bold tracking-tight text-[#1c1f1c]">Sign In</h1>
                        <p className="text-sm text-[#848d84] mt-1.5">Welcome back. Enter your details to continue.</p>
                    </div>

                    <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-[#a3b18a] uppercase tracking-widest ml-1">Email Address</label>
                            <input
                                type="text"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="hello@billin.in"
                                className="w-full px-4 py-3 bg-white border border-[#e2e8e2] rounded-xl outline-none focus:border-[#a3b18a] focus:ring-4 focus:ring-[#a3b18a]/10 transition-all duration-200 text-sm"
                            />
                        </div>

                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-[#a3b18a] uppercase tracking-widest ml-1">Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                className="w-full px-4 py-3 bg-white border border-[#e2e8e2] rounded-xl outline-none focus:border-[#a3b18a] focus:ring-4 focus:ring-[#a3b18a]/10 transition-all duration-200 text-sm"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full py-3.5 mt-2 bg-[#2d362d] hover:bg-[#1f261f] text-white text-sm font-bold tracking-wide rounded-xl shadow-md transition-all active:scale-[0.98]"
                        >
                            Continue to App
                        </button>
                    </form>
                </div>
            </div>
        </div>
    );
}