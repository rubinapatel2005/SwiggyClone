
export default function Shimmer() {
  const cards = Array.from({ length: 16 });

  return (
    <div className="flex flex-wrap w-[80%] mx-auto mt-20 gap-5">
      {cards.map((_, index) => (
        <div key={index} className="w-[280px] mb-2">
          <div className="w-70 h-45 rounded-xl bg-gray-300"></div>
          <div className="w-[95%] mx-auto mt-3">
            <div className="w-full h-6 bg-gray-300 mt-2"></div>
            <div className="w-full h-6 bg-gray-300 mt-2"></div>
            <div className="w-full h-6 bg-gray-300 mt-2"></div>
          </div>
        </div>
      ))}
    </div>
  );
}
