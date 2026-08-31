import { DONATE, ICONS } from '../constants';

// Khối donate góc phải bottom bar: QR bọc khung neon vàng (kiểu QR trên bàn
// trong thamkhao3) + thông tin ngân hàng.
// Bề rộng = chatbox + 1 gutter để cạnh trái thẳng hàng với cạnh trái chatbox.
function DonateCard() {
  return (
    <div className="relative flex w-[calc(var(--fr-chat-w)+var(--fr-gutter))] shrink-0 items-stretch border-l border-white/10 bg-black/65">
      {/* Đường neon trên khối donate */}
      <div className="absolute left-0 right-0 top-0 h-[2px] bg-gradient-to-r from-neon-cyan to-neon-violet shadow-[0_0_10px_rgba(157,0,255,0.6)]" />

      <div className="flex w-full items-center gap-3.5 px-4 py-2.5">
        <div className="relative shrink-0">
          <div className="absolute -inset-[3px] rounded-[10px] bg-[#FFD24A] opacity-80 blur-[4px]" />
          <div className="relative rounded-[8px] border-2 border-[#FFD24A] bg-white p-[3px] shadow-[0_0_16px_rgba(255,210,74,0.55)]">
            <img
              src={DONATE.QR}
              alt={`Donate QR - ${DONATE.BANK} - ${DONATE.ACCOUNT_NAME}`}
              className="h-[66px] w-[66px] object-contain"
            />
          </div>
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-1.5">
            <img
              src={ICONS.DONATE}
              alt=""
              aria-hidden="true"
              className="h-[24px] w-[24px] object-contain drop-shadow-[0_0_8px_rgba(255,77,158,0.6)]"
            />
            <span className="text-[13px] font-black tracking-[0.16em] drop-shadow-[0_0_10px_rgba(255,210,74,0.5)]">
              DONATE
            </span>
            <span className="rounded bg-neon-orange px-1.5 py-[2px] text-[8px] font-black text-black shadow-[0_0_10px_rgba(255,122,0,0.5)]">
              {DONATE.BANK}
            </span>
          </div>
          <div className="mt-1 font-mono text-[10px] leading-tight text-white/65">
            {DONATE.BANK} • {DONATE.ACCOUNT_NAME}
          </div>
          <div className="mt-1.5 flex items-center gap-1.5">
            <div className="rounded bg-white px-1.5 py-[2px] text-[8px] font-black tracking-widest text-black">
              {DONATE.BADGES[0]}
            </div>
            <div className="rounded border border-white/15 px-1.5 py-[2px] font-mono text-[8px] text-white/50">
              {DONATE.BADGES[1]}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default DonateCard;
