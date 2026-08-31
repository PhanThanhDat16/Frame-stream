import { donors } from '../mocks/data';

// Danh sách được nhân 3 lần để marquee (-33.333%) lặp liền mạch, không bị nhảy.
const TRACK = [...donors, ...donors, ...donors];

// Huy hiệu hạng cho 3 người donate nhiều nhất.
const RANK_STYLES = [
  'bg-[#FFD24A] text-black shadow-[0_0_10px_rgba(255,210,74,0.6)]',
  'bg-[#D6E4EE] text-black',
  'bg-[#E0955B] text-black',
];

function DonorTicker() {
  return (
    <div className="relative flex flex-1 items-center overflow-hidden">
      {/* Fade hai đầu để chữ trôi vào/ra mềm hơn */}
      <div className="absolute bottom-0 left-0 top-0 z-10 w-8 bg-gradient-to-r from-black/85 to-transparent" />
      <div className="absolute bottom-0 right-0 top-0 z-10 w-24 bg-gradient-to-l from-black/85 to-transparent" />

      <div className="flex animate-marquee items-center gap-7 whitespace-nowrap pl-4">
        {TRACK.map((donor, index) => {
          const rank = index % donors.length;
          return (
            <div key={index} className="flex items-center gap-2 font-mono text-[12px]">
              <span
                className={`flex h-[17px] w-[17px] items-center justify-center rounded text-[9px] font-black ${
                  RANK_STYLES[rank] ?? 'bg-white/10 text-white/50'
                }`}
              >
                {rank + 1}
              </span>
              <span className="font-bold text-white/90">{donor.name}</span>
              <span className="rounded border border-neon-cyan/25 bg-neon-cyan/10 px-1.5 py-0.5 text-[10px] font-bold text-neon-cyan">
                {donor.amount}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default DonorTicker;
