type Props = {
  placeholder: string;
};

export default function InputField({ placeholder }: Props) {
  return (
    <input
      type="text"
      placeholder={placeholder}
      className="w-full px-1 py-3 text-sm text-black relative z-20 border-b border-gray-300 focus:outline-none focus:border-[#7b1fa2]"
    />
  );  
}