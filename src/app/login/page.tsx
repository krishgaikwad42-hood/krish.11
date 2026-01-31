import { OTPLoginForm } from "@/components/auth/otp-login-form"


export default function LoginPage() {
  return (
    <div className="min-h-screen bg-white flex">
      {/* Left Side - Hero / Branding */}
      <div className="hidden lg:flex w-1/2 bg-blue-900 relative items-center justify-center overflow-hidden">
         {/* Background Pattern Overlay */}
         <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/binding-dark.png')]"></div>
         
         {/* Decorative Gradient */}
         <div className="absolute inset-0 bg-gradient-to-br from-orange-600/20 via-blue-900 to-green-600/20"></div>

         <div className="relative z-10 text-center text-white px-10">
             {/* Emblem Placeholder - Using a generic government-style icon or the user provided one if available. 
                 Since I don't have a local file, I'll use a widely available Wikimedia URL for the Emblem of India 
                 OR a placeholder if that's not safe. Let's use a nice reliable placeholder for now or a text representation. 
                 Actually, I'll use a verified URL from a CDN if possible, but let's stick to a local asset or external if user allows.
                 The user asked for "three loin head". 
             */}
             <div className="mb-8 relative w-48 h-48 mx-auto flex items-center justify-center">
                 {/* Using standard img tag to ensure it loads immediately without requiring server restart for Next.js config changes */}
                 {/* eslint-disable-next-line @next/next/no-img-element */}
                 <img 
                    src="https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Emblem_of_India.svg/1024px-Emblem_of_India.svg.png" 
                    alt="Satyamev Jayate" 
                    className="w-full h-full object-contain drop-shadow-2xl"
                 />
             </div>
             
             <h1 className="text-4xl font-bold font-serif tracking-wide mb-2">Vasai Virar City</h1>
             <h2 className="text-2xl font-light uppercase tracking-widest text-orange-200">Municipal Corporation</h2>
             
             <div className="w-16 h-1 bg-gradient-to-r from-orange-500 via-white to-green-500 mx-auto my-6 rounded-full"></div>
             
             <p className="text-blue-100 max-w-md mx-auto text-lg italic">
                "Service to the Nation through Civic Excellence"
             </p>
         </div>
      </div>

      {/* Right Side - Login Form */}
      <div className="w-full lg:w-1/2 flex items-center justify-center p-6 md:p-12 relative">
         <div className="w-full max-w-md space-y-8">
            <div className="text-center lg:text-left">
                <p className="text-orange-600 font-bold uppercase tracking-wider text-sm mb-2">Citizen Portal Access</p>
                <h2 className="text-3xl md:text-4xl font-bold text-slate-900">
                  Welcome Back
                </h2>
                <p className="mt-2 text-slate-600">
                   Secure login with OTP verification
                </p>
            </div>

            <OTPLoginForm />
            
            {/* Footer / Copyright */}
            <div className="text-center text-xs text-slate-400 mt-12">
                &copy; {new Date().getFullYear()} VVCMC. All rights reserved. <br/>
                Govt of Maharashtra
            </div>
         </div>
      </div>
    </div>
  )
}
