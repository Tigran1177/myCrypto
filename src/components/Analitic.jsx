import { useRef, useState } from "react";

export const Analitic = () => {
  const scrollRef = useRef(null);
  const [isDown, setIsDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);

  const handleMouseDown = (e) => {
    setIsDown(true);
    setStartX(e.pageX - scrollRef.current.offsetLeft);
    setScrollLeft(scrollRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsDown(false);
  const handleMouseUp = () => setIsDown(false);

  const handleMouseMove = (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - scrollRef.current.offsetLeft;
    const walk = (x - startX) *2
    scrollRef.current.scrollLeft = scrollLeft - walk;
  };

  return (
    <div
      ref={scrollRef}
      className="flex overflow-x-auto space-x-4 ml-40  w-full max-w-4xl mx-auto mt-20 p-2 cursor-grab select-none"
      onMouseDown={handleMouseDown}
      onMouseLeave={handleMouseLeave}
      onMouseUp={handleMouseUp}
      onMouseMove={handleMouseMove}
    >
      {/* Карточки */}
      <div className="w-60 flex justify-evenly flex-wrap h-32 bg-gray-800 rounded-2xl shrink-0">
        <img width={40} src="/images/icon-bitcoin.svg" alt="" />
        <span className="text-white text-xl">Bitcoin</span>
        <span className="text-white text-base">BTC/USD</span>
        <span className="text-white">93.291.24$</span>
        <span className="text-xs text-red-700">-0.9%</span>
      </div>

      <div className="w-60 flex justify-evenly flex-wrap h-32 bg-gray-800 rounded-2xl shrink-0">
        <img width={40} src="/images/icon-dogecoin.svg" alt="" />
        <span className="text-white text-xl">Dogecoin</span>
        <span className="text-white text-base">DOGE/USD</span>
        <span className="text-white">0.394$</span>
        <span className="text-xs text-red-700">-46.2%</span>
      </div>

      <div className="w-60 flex justify-evenly flex-wrap h-32 bg-gray-800 rounded-2xl shrink-0">
        <img width={40} src="/images/icon-ethereum.svg" alt="" />
        <span className="text-white text-xl">Ethereum</span>
        <span className="text-white text-base">ETH/USD</span>
        <span className="text-white">3.200$</span>
        <span className="text-xs text-red-700">-2.5%</span>
      </div>

      <div className="w-60 flex justify-evenly flex-wrap h-32 bg-gray-800 rounded-2xl shrink-0">
        <img width={40} src="/images/icon-litecoin.svg" alt="" />
        <span className="text-white text-xl">Litecoin</span>
        <span className="text-white text-base">LTC/USD</span>
        <span className="text-white">86.11$</span>
        <span className="text-xs text-red-700">-79.1%</span>
      </div>

      <div className="w-60 flex justify-evenly flex-wrap h-32 bg-gray-800 rounded-2xl shrink-0">
        <img width={40} src="/images/icon-solana.svg" alt="" />
        <span className="text-white text-xl">Solana</span>
        <span className="text-white text-base">SOL/USD</span>
        <span className="text-white">238.70$</span>
        <span className="text-xs text-red-700">-8.2%</span>
      </div>
    </div>
  );
};
