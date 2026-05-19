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

    const handleGoogleSignIn = async () => {
  const data = await authClient.signIn.social({
    provider: "google",
  });
  console.log("Google SignIn response:", data);
};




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


<button 
      type="button"
      onClick={handleGoogleSignIn} 
      className="w-full py-3 bg-white border border-slate-200 border-b-4 border-b-slate-300 text-slate-700 text-xs font-black uppercase tracking-wider rounded-xl hover:bg-slate-50 active:translate-y-0.5 active:border-b-0 transition-all flex items-center justify-center gap-2.5 shadow-2xs cursor-pointer select-none"
    >
      <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24">
        <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
        <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
        <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
        <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
      </svg>
      SignUp with Google
    </button>



                    </form>
                </div>
            </div>
        </div>
    );
}