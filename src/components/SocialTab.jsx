const MARKS = {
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
 * Handle social: nắp tròn màu thương hiệu + thẻ tên kim loại tối.
 *
 * Màu thương hiệu là ngoại lệ duy nhất được phép nằm ngoài bảng màu — nhưng chỉ
 * trên đúng cái nắp 32px, không lan ra chữ hay viền. Đừng bọc quầng
 * `boxShadow: 0 0 16px color` quanh nắp — ba đốm xanh/hồng/đỏ phát sáng cạnh
 * nhau sẽ chọi thẳng vào nhau ở đáy frame.
 */
function SocialTab({ id, label, color }) {
  return (
    <div className="relative flex items-center">
      <div
        className="relative z-10 flex h-[32px] w-[32px] items-center justify-center rounded-full border-2 border-bone-200/80 shadow-[0_2px_0_rgba(5,12,13,0.6),0_5px_10px_rgba(0,0,0,0.45)]"
        style={{ backgroundColor: color }}
      >
        <svg viewBox="0 0 24 24" fill="#FBF7EE" className="h-[17px] w-[17px]">
          {MARKS[id]}
        </svg>
      </div>

      <div className="ae-plate-dark -ml-[13px] flex h-[25px] items-center rounded-r-[5px] pl-[19px] pr-3">
        <span className="ae-label ae-etched text-[13px] leading-none text-bone-300">{label}</span>
      </div>
    </div>
  );
}

export default SocialTab;
