import InputField from "./InputField";
import Button from "./Button";

export default function LoginCard() {
  return (
    <div className="w-full max-w-sm sm:max-w-md bg-white p-6 sm:p-8 rounded-xl border border-gray-200 shadow-sm">

      {/* Logo */}
      <h1 className="text-center text-2xl sm:text-[28px] font-bold text-[#7b1fa2] mb-2">
        yahoo!
      </h1>

      {/* Title */}
      <h2 className="text-center text-base sm:text-[18px] font-semibold text-gray-800">
        Sign in
      </h2>

      <p className="text-center text-xs sm:text-[13px] text-gray-500 mb-5">
        using your Yahoo account
      </p>

    
      <InputField placeholder="Username, email, or mobile" />

      <Button text="Next" />

     
      <div className="flex justify-between items-center text-xs mt-3 flex-wrap gap-2">
        <label className="flex items-center gap-1 text-gray-600">
          <input type="checkbox" className="scale-90" />
          Stay signed in
        </label>

        <a href="#" className="text-[#7b1fa2] hover:underline">
          Forgot username?
        </a>
      </div>

      <button className="w-full mt-4 py-2.5 rounded-full border border-[#7b1fa2] text-[#7b1fa2] text-sm hover:bg-purple-50 transition">
        Create an account
      </button>

   
      <div className="text-center text-xs text-gray-400 my-4">or</div>

   
      <button className="w-full py-2.5 rounded-full border border-gray-300 text-sm text-gray-700 hover:bg-gray-50 transition">
        Sign in with Google
      </button>
    </div>
  );
}