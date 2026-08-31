// Khung "ống neon" bao quanh vùng capture — lấy cảm hứng từ viền neon trong thamkhao3.
function SafeAreaGuide() {
  return (
    <div className="pointer-events-none absolute bottom-[var(--fr-bottombar)] left-[var(--fr-gutter)] right-[var(--fr-stage-right)] top-[var(--fr-stage-top)] z-10">
      {/* Lớp hắt sáng ngoài, thở nhẹ */}
      <div className="neon-tube absolute -inset-[3px] animate-breathe rounded-[20px]" />

      {/* Ống neon chính */}
      <div className="absolute inset-0 rounded-[18px] border-2 border-neon-cyan/70 shadow-[inset_0_0_28px_rgba(0,240,255,0.14)]" />
      {/* Lõi trắng mảnh bên trong cho ra chất bóng đèn */}
      <div className="absolute inset-[3px] rounded-[15px] border border-white/25" />

      {/* 4 góc: bracket dày kiểu khung ngắm */}
      <div className="absolute -left-[2px] -top-[2px] h-12 w-12 rounded-tl-[20px] border-l-[5px] border-t-[5px] border-neon-cyan shadow-[0_0_16px_rgba(0,240,255,0.8)]" />
      <div className="absolute -right-[2px] -top-[2px] h-12 w-12 rounded-tr-[20px] border-r-[5px] border-t-[5px] border-neon-violet shadow-[0_0_16px_rgba(157,0,255,0.8)]" />
      <div className="absolute -bottom-[2px] -left-[2px] h-12 w-12 rounded-bl-[20px] border-b-[5px] border-l-[5px] border-neon-violet shadow-[0_0_16px_rgba(157,0,255,0.8)]" />
      <div className="absolute -bottom-[2px] -right-[2px] h-12 w-12 rounded-br-[20px] border-b-[5px] border-r-[5px] border-neon-orange shadow-[0_0_16px_rgba(255,122,0,0.8)]" />

      {/* Notch giữa cạnh trên: 3 dot trạng thái */}
      <div className="absolute -top-[1px] left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-b-lg border-x border-b border-neon-cyan/40 bg-black/70 px-3 py-1">
        <div className="h-1 w-1 rounded-full bg-neon-cyan shadow-[0_0_6px_#00F0FF]" />
        <div className="h-1 w-1 rounded-full bg-white/25" />
        <div className="h-1 w-1 rounded-full bg-white/25" />
      </div>
    </div>
  );
}

export default SafeAreaGuide;
