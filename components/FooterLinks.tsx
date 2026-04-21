type Props = {
    text: string;
    variant?: "primary" | "outline";
  };
  
  export default function Button({ text, variant = "primary" }: Props) {
    const base = "w-full py-3 rounded-full mt-3 transition";
  
    const styles =
      variant === "primary"
        ? "bg-gradient-to-r from-purple-600 to-indigo-600 text-white hover:opacity-90"
        : "border border-purple-600 text-purple-600 hover:bg-purple-50";
  
    return <button className={`${base} ${styles}`}>{text}</button>;
  }