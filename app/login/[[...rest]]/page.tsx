'use client';

import { SignIn } from '@clerk/nextjs';

export default function LoginPage() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0B0F14] relative overflow-hidden">
      {/* Decorative background elements */}
      <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-[#6366F1]/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-[#6366F1]/10 rounded-full blur-[120px]" />

      <div className="max-w-md w-full px-4 relative z-10">
        <div className="text-center mb-10">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-gradient-to-br from-[#6366F1] to-[#818CF8] shadow-lg shadow-[#6366F1]/20 mb-6">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
          </div>
          <h2 className="text-4xl font-bold text-white tracking-tight">
            Workflow Builder
          </h2>
          <p className="mt-3 text-gray-400 font-medium">
            The next generation of automation.
          </p>
        </div>

        <div className="bg-[#1a1f2e]/50 backdrop-blur-xl border border-[#2d3548] p-1 rounded-3xl shadow-2xl">
          <SignIn
            appearance={{
              elements: {
                rootBox: "w-full",
                card: "bg-transparent shadow-none border-none",
                headerTitle: "text-white",
                headerSubtitle: "text-gray-400",
                formButtonPrimary: "bg-[#6366F1] hover:bg-[#5558E3] transition-all",
                footerActionLink: "text-[#6366F1] hover:text-[#818CF8]",
                identityPreviewText: "text-gray-200",
                identityPreviewEditButtonIcon: "text-gray-400",
                formFieldLabel: "text-gray-300",
                formFieldInput: "bg-[#0B0F14] border-[#2d3548] text-white focus:border-[#6366F1]",
                dividerLine: "bg-[#2d3548]",
                dividerText: "text-gray-500",
                socialButtonsBlockButton: "bg-[#0B0F14] border-[#2d3548] text-white hover:bg-[#1f2937]",
                socialButtonsBlockButtonText: "text-white font-medium",
              }
            }}
            routing="path"
            path="/login"
            signUpUrl="/sign-up"
            afterSignInUrl="/builder"
          />
        </div>

        <p className="mt-8 text-center text-xs text-gray-500 uppercase tracking-widest">
          Build faster • Scale further • Automate everything
        </p>
      </div>
    </div>
  );
}
