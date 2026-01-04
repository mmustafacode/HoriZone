"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import Link from "next/link"
import { ArrowLeft, Mail, Lock, User, CheckCircle2 } from "lucide-react"

export default function SignupPage() {
  return (
    <div className="min-h-screen grid lg:grid-cols-2">
       {/* Left Side - Visual */}
       <div className="hidden lg:flex flex-col justify-between p-12 relative overflow-hidden bg-black text-white">
          <div className="absolute inset-0 z-0">
             {/* eslint-disable-next-line @next/next/no-img-element */}
             <img 
               src="/images/chalet-main.jpg" 
               alt="Background" 
               className="w-full h-full object-cover opacity-60"
             />
             <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-black/20" />
          </div>

          <div className="relative z-10">
             <div className="flex items-center gap-2 text-xl font-bold">
                <div className="h-8 w-8 rounded-xl bg-white text-black flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="w-5 h-5">
                       <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    </svg>
                </div>
                HoriZone
             </div>
          </div>

          <div className="relative z-10 max-w-lg">
             <ul className="space-y-4 text-lg">
                 <li className="flex items-center gap-3">
                     <CheckCircle2 className="h-6 w-6 text-green-400" />
                     <span>Unlock exclusive member-only deals</span>
                 </li>
                 <li className="flex items-center gap-3">
                     <CheckCircle2 className="h-6 w-6 text-green-400" />
                     <span>Save your favorite stays for later</span>
                 </li>
                 <li className="flex items-center gap-3">
                     <CheckCircle2 className="h-6 w-6 text-green-400" />
                     <span>Get personalized travel recommendations</span>
                 </li>
             </ul>
          </div>
       </div>

       {/* Right Side - Form */}
       <div className="flex items-center justify-center p-8 bg-white relative">
           <Link href="/" className="absolute top-8 left-8 md:top-12 md:left-12 flex items-center text-sm font-medium text-muted-foreground hover:text-black transition-colors">
              <ArrowLeft className="mr-2 h-4 w-4" /> Back to Home
           </Link>
           
           <div className="w-full max-w-md space-y-8 mt-12">
               
               {/* Development Warning */}
               <div className="bg-amber-50 border border-amber-200 text-amber-800 px-4 py-3 rounded-lg text-sm flex items-center gap-2">
                   <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                       <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/>
                       <line x1="12" y1="9" x2="12" y2="13"/>
                       <line x1="12" y1="17" x2="12.01" y2="17"/>
                   </svg>
                   <span><strong>Note:</strong> This project is currently under development.</span>
               </div>

               <div className="text-center">
                   <h1 className="text-3xl font-bold tracking-tight">Create an account</h1>
                   <p className="text-muted-foreground mt-2">Join thousands of travelers today</p>
               </div>

               <div className="space-y-5">
                   <div className="grid grid-cols-2 gap-4">
                       <div className="space-y-2">
                           <label className="text-sm font-medium">First name</label>
                           <Input placeholder="John" className="h-11 bg-gray-50 border-gray-200 focus:bg-white transition-all" />
                       </div>
                       <div className="space-y-2">
                           <label className="text-sm font-medium">Last name</label>
                           <Input placeholder="Doe" className="h-11 bg-gray-50 border-gray-200 focus:bg-white transition-all" />
                       </div>
                   </div>

                   <div className="space-y-2">
                       <label className="text-sm font-medium">Email</label>
                       <div className="relative">
                           <Mail className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                           <Input placeholder="name@example.com" className="pl-10 h-11 bg-gray-50 border-gray-200 focus:bg-white transition-all" />
                       </div>
                   </div>

                   <div className="space-y-2">
                       <label className="text-sm font-medium">Password</label>
                       <div className="relative">
                           <Lock className="absolute left-3 top-3 h-4 w-4 text-muted-foreground" />
                           <Input type="password" placeholder="Create a password" className="pl-10 h-11 bg-gray-50 border-gray-200 focus:bg-white transition-all" />
                       </div>
                   </div>

                   <p className="text-xs text-muted-foreground">
                        By creating an account, you agree to our <a className="underline cursor-pointer">Terms of Service</a> and <a className="underline cursor-pointer">Privacy Policy</a>.
                   </p>

                   <Button className="w-full h-11 text-base font-semibold bg-black hover:bg-gray-800 shadow-lg">
                       Create Account
                   </Button>

                   <div className="relative">
                       <div className="absolute inset-0 flex items-center">
                           <span className="w-full border-t" />
                       </div>
                       <div className="relative flex justify-center text-xs uppercase">
                           <span className="bg-white px-2 text-muted-foreground">Or sign up with</span>
                       </div>
                   </div>

                   <div className="grid grid-cols-2 gap-4">
                       <Button variant="outline" className="h-11 font-medium bg-white hover:bg-gray-50 border-gray-200">
                           <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512"><path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path></svg>
                           Google
                       </Button>
                       <Button variant="outline" className="h-11 font-medium bg-white hover:bg-gray-50 border-gray-200">
                           <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="apple" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512"><path fill="currentColor" d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-163.6C275.9 83 288 56 287.7 29c-30.8 1.4-69 20.3-89.2 46.2-18.6 23.9-33.8 58.7-30.6 86.6 34.6 3.1 72.9-19.1 94.3-56.7z"></path></svg>
                           Apple
                       </Button>
                   </div>
               </div>

               <p className="px-8 text-center text-sm text-muted-foreground">
                   Already have an account?{" "}
                   <Link href="/login" className="underline underline-offset-4 hover:text-primary font-semibold text-black">
                       Log in
                   </Link>
               </p>
           </div>
       </div>
    </div>
  )
}
