/*
 * Vùng live: để ĐEN THUẦN vì video sẽ được chèn vào đây sau.
 * Chỉ giữ một placeholder rất mờ để lúc preview không thấy một mảng trống.
 */
function StageBackdrop() {
  return (
    <div className="absolute bottom-[var(--fr-bottombar)] left-[var(--fr-gutter)] right-[var(--fr-stage-right)] top-[var(--fr-stage-top)] overflow-hidden rounded-[18px] bg-black">
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3 opacity-[0.16]">
          <svg viewBox="0 0 24 24" fill="none" className="h-11 w-11 text-white">
            <rect
              x="2.5"
              y="4.5"
              width="19"
              height="15"
              rx="3"
              stroke="currentColor"
              strokeWidth="1.4"
            />
            <path d="M10 9.2v5.6l5-2.8-5-2.8Z" fill="currentColor" />
          </svg>
          <span className="font-mono text-[11px] tracking-[0.4em] text-white">GAME SCREEN</span>
        </div>
      </div>
    </div>
  );
}

export default StageBackdrop;
