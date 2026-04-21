export default function Navbar() {
    return (
      <nav className="flex justify-between items-center px-10 py-6 w-full bg-white">
        {/* Left side: Logo */}
        <div className="text-[32px] font-bold text-[#7b1fa2] tracking-tight">
          yahoo!
        </div>
  
        {/* Right side: Links */}
        <div className="flex gap-6 text-[14px] text-[#7b1fa2]">
          <a href="#" className="hover:underline">Help</a>
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Privacy</a>
        </div>
      </nav>
    );
  }