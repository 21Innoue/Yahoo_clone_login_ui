import FooterLinks from "./FooterLinks";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen flex flex-col md:flex-row bg-white overflow-hidden">

      {/* Background Gradient */}
      <div className="hidden md:block absolute right-[-120px] top-1/2 -translate-y-1/2 w-[400px] h-[400px] lg:w-[500px] lg:h-[500px] bg-gradient-to-br from-purple-500 to-indigo-600 rounded-full opacity-60 blur-2xl" />

      {/* Left Panel */}
      <div className="hidden md:flex flex-1 bg-white px-8 lg:px-16 py-10 flex-col justify-start border-r border-gray-100">
        
        {/* Logo */}
        <h1 className="text-3xl lg:text-4xl font-bold text-[#7b1fa2] mb-6">
          
        </h1>

        {/* Heading */}
        <h2 className="text-xl lg:text-2xl font-semibold text-gray-800 mb-4 leading-snug max-w-md">
          Yahoo makes it easy to enjoy what matters most in your world.
        </h2>

        {/* Description */}
        <p className="text-base lg:text-lg text-gray-600 leading-relaxed max-w-md">
          Best in class Yahoo Mail, breaking local, national and global news,
          finance, sports, music, movies and more. You get more out of the web,
          you get more out of life.
        </p>
      </div>

      {/* Right Panel */}
      <div className="relative z-10 flex flex-1 flex-col bg-white justify-center items-center px-4 sm:px-6 md:px-8 py-10 md:py-0">
        
        {/* Login Card */}
        {children}

        {/* Footer */}
        <div className="mt-10">
          <FooterLinks text="" />
        </div>
      </div>
    </div>
  );
}