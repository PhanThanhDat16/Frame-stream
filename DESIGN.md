# Design — "Arcade Ember"

Quy tắc thiết kế của overlay. Đọc file này trước khi thêm màu, thêm hiệu ứng
sáng, hoặc thêm một khối mới vào frame.

Frame mô phỏng một cái **thùng máy arcade sơn thật**: có bề dày, có đinh tán,
có hạt bụi trên mặt sơn, và ánh sáng đến từ một hướng. Nó không phải một bảng
điều khiển tự phát sáng.

---

## Bốn luật

**1. Nguồn sáng luôn từ trên xuống.**
Mọi cạnh vát: sáng ở trên (`inset 0 1px 0 rgba(212,232,236,.1x)`), tối ở dưới
(`inset 0 -1px 0 rgba(0,0,0,.5x)`). Hốc lõm thì ngược lại — tối ở trên, sáng
mảnh ở dưới. Không có ngoại lệ. Đây là thứ làm cả bản dựng dính vào nhau thành
một khối thay vì rã ra thành các widget rời.

**2. Chỉ một thứ được phát sáng: đèn ON AIR.**
Muốn nhấn mạnh cái gì khác thì dùng **nền sáng chữ tối** (`.ae-plate`), đừng
thêm `box-shadow` màu. Khi mọi thứ cùng phát sáng thì không còn gì nổi bật hơn
gì, mắt không biết nhìn vào đâu, và toàn khung bẹt ra.

**3. Màu nhấn là ngân sách, không phải bảng chọn.**
Cam `ember` hiện dùng đúng 6 chỗ: chip 18+, vạch dưới thanh donate, vạch trên
thanh deck, tab GAME ON, đèn ON AIR, khối logo + badge ngân hàng. Muốn thêm chỗ
thứ 7 thì phải bỏ một chỗ cũ. Vàng `gold` chỉ dành cho tiền và hạng donate.

**4. Bắt vít thì thẳng, dán thì lệch.**
Biển men, bezel, thanh ngang — thẳng tuyệt đối. Mã QR, bong bóng thoại, đồ treo
— nghiêng 1.5–5°. Đây là chỗ duy nhất được phép "sai", và nó là thứ chống lại
cảm giác do máy xếp.

---

## Tám thứ tuyệt đối tránh

Đây là bộ mặc định mà mọi công cụ sinh giao diện đều nhả ra khi nghe "dark
gaming UI". Dính bất kỳ dòng nào là frame lộ ngay.

| Tránh | Vì sao | Làm thay |
|---|---|---|
| Nền `#000` + quầng radial cyan/tím ở góc | Preset mặc định, ai cũng nhận ra | Mặt tủ petrol `#0E1B1E`, một nguồn sáng lạnh, một vệt ấm mờ, tối dần 4 góc, phủ hạt nhiễu |
| Kẻ gradient nhiều màu (`cyan→tím→cam`) | Ba màu chuyển tiếp trong một đường 2px là thứ gần như không ai chọn | Vạch **đặc** một màu |
| Nhiều màu neon bão hoà dùng ngang nhau | Không màu nào chủ đạo → không có thứ bậc | Nền analogous + men bone + **một** màu nhấn |
| `border-white/10 + bg-white/[0.04] + backdrop-blur` cho mọi khối | Một công thức lặp lại cho mọi thành phần | 4 vật liệu có quy tắc (xem dưới) |
| Viền mảnh + 4 góc bracket mỗi góc một màu | Khung không có bề dày; trang trí không có lý do vật lý | Bezel dày 15px, vát cạnh, đinh tán, chữ khắc dọc |
| Quầng sáng dưới mọi icon / sticker | Vật thể tự phát sáng ≠ vật thể thật | Bóng đổ ấm (`.ae-drop`) |
| `tracking-[0.22em]` trên mọi nhãn | Thói quen của máy | Condensed hoa, giãn chặt `0.05em` |
| Icon PNG 3D neon ở cỡ dưới 20px | Nhoè thành đốm màu, và vẻ "3D bóng loáng chung chung" tự nó đã là dấu hiệu | `<Glyph>` vẽ nét 1.4px |

---

## Bảng màu

```
cab-950  #0A1214   nền trang, đáy hốc
cab-900  #0E1B1E   mặt tủ
cab-800  #16292E   bezel
cab-700  #1E3A40   cạnh vát sáng

bone     #F4EFE4   men sứ — nền của nhãn quan trọng
bone-300 #DED6C6   chữ chính trên nền tối
bone/45  —         chữ phụ

ember    #E4572E   MÀU NHẤN DUY NHẤT
gold     #E8B84B   tiền, hạng donate
sage     #7FB19B   chấm báo online
```

## Bốn vật liệu

| Class | Là gì | Dùng ở đâu |
|---|---|---|
| `.ae-panel` / `.ae-bezel` | Kim loại nổi, vát sáng ở trên | Thanh donate, thanh deck, khung bao |
| `.ae-recess` | Hốc lõm, tối ở trên | Lòng khung hình, ô chat |
| `.ae-plate` | Men sứ sáng, chữ tối | Nhãn quan trọng nhất |
| `.ae-plate-ember` / `.ae-plate-dark` | Men cam / kim loại sơn tối | Cảnh báo, mốc nhấn / nhãn phụ |

Cộng thêm ba lớp bề mặt phủ lên: `.ae-grain` (hạt nhiễu phim), `.ae-brushed`
(vân chải kim loại), `.ae-halftone` (lưới tram in).

## Chữ

```
Archivo Black      wordmark, số hạng          font-heavy
Barlow Condensed   nhãn kiểu broadcast, hoa   .ae-label
IBM Plex Mono      số tiền, meta, số hiệu     .ae-meta
```

---

## File

```
src/index.css              biến layout --ae-* + 4 vật liệu + hạt nhiễu
tailwind.config.js         bảng màu, font, animation
src/constants/index.js     nội dung kênh (tên, social, donate, chữ trên nhãn)
src/components/
  StreamFrame.jsx          canvas 1920×1080 + mặt tủ + thứ tự lớp
  Hardware.jsx             đinh tán, biển men, ký hiệu vẽ nét, chỉ vát
  ScreenWell.jsx           hốc khung hình chính
  StagePlate.jsx           tab GAME ON
  OnAirLamp.jsx            đèn ON AIR
  Trinkets.jsx             đồ treo quanh khung
  NoticeStrip.jsx          dải 18+
  DonorBar.jsx             thanh TOP DONATE
  DonorTicker.jsx          marquee donate
  SideRail.jsx             cột phải
  NamePlate.jsx            nameplate BYN
  ChatWell.jsx             hốc chat
  DeckBar.jsx              thanh dưới
  SocialTab.jsx            handle FB / IG / YT
  DonateBlock.jsx          khối QR donate
  Mascot.jsx               nhân vật + bong bóng thoại
```

## Hình học

Mọi kích thước vùng nằm ở `:root` trong `src/index.css` (`--ae-*`). Đổi một
biến thì stage, cột chat, thanh deck tự ăn theo — đừng hard-code px vào
component.

Ràng buộc phải giữ:
- `--ae-stage-right = --ae-rail-w + --ae-gutter * 2`
- Bề rộng khối donate = `--ae-rail-w + --ae-gutter` (để thẳng cạnh với cột chat)

Ô chat để rỗng có chủ ý — widget chat thật (Streamlabs / Nightbot) là một
Browser Source riêng đè lên trong OBS.
