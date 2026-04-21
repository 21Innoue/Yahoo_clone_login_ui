type Props = {
  text: string;
};

export default function Button({ text }: Props) {
  return (
    <button className="w-full mt-4 py-2.5 rounded-full text-white text-sm font-medium bg-gradient-to-r from-purple-600 to-indigo-600 hover:opacity-90 transition">
      {text}
    </button>
  );
}