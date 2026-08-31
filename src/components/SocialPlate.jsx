const ICONS = {
  facebook: (
    <path d="M13.5 21v-7.5h2.5l.4-2.9h-2.9V8.7c0-.84.23-1.41 1.44-1.41h1.54V4.7A20.6 20.6 0 0 0 14.24 4.6c-2.22 0-3.74 1.36-3.74 3.85v2.15H8v2.9h2.5V21h3Z" />
  ),
  instagram: (
    <>
      <path d="M12 7.4a4.6 4.6 0 1 0 0 9.2 4.6 4.6 0 0 0 0-9.2Zm0 7.6a3 3 0 1 1 0-6 3 3 0 0 1 0 6Z" />
      <circle cx="16.9" cy="7.1" r="1.1" />
      <path d="M16.5 3h-9A4.5 4.5 0 0 0 3 7.5v9A4.5 4.5 0 0 0 7.5 21h9a4.5 4.5 0 0 0 4.5-4.5v-9A4.5 4.5 0 0 0 16.5 3Zm2.9 13.5a2.9 2.9 0 0 1-2.9 2.9h-9a2.9 2.9 0 0 1-2.9-2.9v-9a2.9 2.9 0 0 1 2.9-2.9h9a2.9 2.9 0 0 1 2.9 2.9v9Z" />
    </>
  ),
  youtube: (
    <path d="M21.6 7.9a2.5 2.5 0 0 0-1.77-1.78C18.25 5.7 12 5.7 12 5.7s-6.25 0-7.83.42A2.5 2.5 0 0 0 2.4 7.9 26.1 26.1 0 0 0 2 12a26.1 26.1 0 0 0 .4 4.1 2.5 2.5 0 0 0 1.77 1.78c1.58.42 7.83.42 7.83.42s6.25 0 7.83-.42a2.5 2.5 0 0 0 1.77-1.78A26.1 26.1 0 0 0 22 12a26.1 26.1 0 0 0-.4-4.1ZM10 15V9l5.2 3-5.2 3Z" />
  ),
};

/*
 * Plate social: nắp tròn chứa icon + phần chữ vát chéo.
 * Mô phỏng dải handle FB / IG / YT ở đáy overlay trong thamkhao1.
 */
function SocialPlate({ id, label, color }) {
  return (
    <div className="group relative flex items-center">
      <div
        className="relative z-10 flex h-[34px] w-[34px] items-center justify-center rounded-full border border-white/25"
        style={{ backgroundColor: color, boxShadow: `0 0 16px ${color}88` }}
      >
        <svg viewBox="0 0 24 24" fill="white" className="h-[18px] w-[18px]">
          {ICONS[id]}
        </svg>
      </div>

      <div className="-ml-3 flex h-[28px] items-center border-y border-r border-white/10 bg-white/[0.05] pl-5 pr-4 font-mono text-[12px] font-bold tracking-wide text-white/85 [clip-path:polygon(0_0,100%_0,calc(100%-10px)_100%,0_100%)]">
        {label}
      </div>
    </div>
  );
}

export default SocialPlate;
