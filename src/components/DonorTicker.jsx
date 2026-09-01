import { donors } from '../mocks/data';

/* Nhân 3 lần để marquee (-33.333%) lặp liền mạch. */
const TRACK = [...donors, ...donors, ...donors];

/*
 * Huy hiệu hạng: vàng / bạc / đồng là thứ tự người xem đã quen, giữ nguyên ý
 * nghĩa nhưng hạ độ bão hoà cho khớp bảng màu. Vàng kim loại + bóng đổ cứng,
 * không phải vàng chói có quầng sáng.
 */
const RANK = [
  'bg-gold text-ink',
  'bg-bone-300 text-ink',
  'bg-[#B07A4B] text-bone-100',
];

function DonorTicker() {
  return (
    <div className="relative flex flex-1 items-center overflow-hidden">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-cab-900 to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-cab-900 to-transparent" />

      <div className="flex animate-marquee items-center gap-8 whitespace-nowrap pl-5">
        {TRACK.map((donor, index) => {
          const rank = index % donors.length;
          return (
            <div key={index} className="flex items-center gap-2.5">
              <span
                className={`flex h-[18px] w-[18px] items-center justify-center rounded-[3px] font-heavy text-[10px] leading-none shadow-[0_1px_0_rgba(0,0,0,0.55)] ${
                  RANK[rank] ?? 'bg-bone/10 text-bone/45'
                }`}
              >
                {rank + 1}
              </span>
              <span className="ae-label ae-etched text-[15px] leading-none text-bone-200">
                {donor.name}
              </span>
              <span className="ae-meta text-[12px] leading-none text-gold">{donor.amount}</span>
              {/* Dấu ngăn thay cho việc đóng khung từng mục — ít viền, dễ đọc hơn */}
              <span className="ml-1 block h-[3px] w-[3px] rounded-full bg-bone/20" />
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default DonorTicker;
