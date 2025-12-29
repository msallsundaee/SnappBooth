export default function Countdown({ value }: { value: number }) {
  return (
    <div className="fixed inset-0 bg-black/80 flex items-center justify-center text-white text-6xl font-bold">
      {value}
    </div>
  );
}
