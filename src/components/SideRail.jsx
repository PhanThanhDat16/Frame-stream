import NamePlate from './NamePlate';
import ChatWell from './ChatWell';
import { Rivet } from './Hardware';
import { CHANNEL } from '../constants';

/*
 * Cột phải — dùng LẠI đúng khối bezel của khung hình, không phát minh kiểu viền
 * mới. Hai hốc cùng vật liệu, cùng bề dày, cùng bán kính thì mắt đọc ra một cỗ
 * máy; mỗi hốc một kiểu thì đọc ra một mớ widget xếp cạnh nhau.
 *
 * Ảnh nghệ thuật được hạ bão hoà và phủ một lớp petrol blend `color` để nằm
 * cùng dải màu với frame. Để ảnh nguyên bản thì nó lộ ra như miếng dán vào.
 */
function SideRail() {
  return (
    <div className="absolute bottom-[var(--ae-deck)] right-[var(--ae-gutter)] top-[var(--ae-stage-top)] z-20 w-[var(--ae-rail-w)]">
      <div className="ae-bezel ae-grain absolute inset-0 overflow-hidden rounded-[var(--ae-r-out)]" />

      <div
        className="pointer-events-none absolute rounded-[calc(var(--ae-r-in)+2px)] border border-black/70 shadow-[0_1px_0_rgba(212,232,236,0.09)]"
        style={{ inset: 'calc(var(--ae-bezel) - 2px)' }}
      />

      <div
        className="absolute overflow-hidden rounded-[var(--ae-r-in)] bg-cab-950"
        style={{ inset: 'var(--ae-bezel)' }}
      >
        <img
          src={CHANNEL.ART}
          alt=""
          aria-hidden="true"
          className="ae-art absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="ae-art-tint pointer-events-none absolute inset-0" />

        {/* Phủ tối dần xuống dưới để chữ luôn đọc được bất kể ảnh nào */}
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(8,16,15,0.78)_0%,rgba(8,16,15,0.60)_14%,rgba(8,16,15,0.72)_30%,rgba(8,16,15,0.90)_56%,rgba(8,16,15,0.97)_100%)]" />
        <div className="ae-grain pointer-events-none absolute inset-0" />

        <div className="relative flex h-full flex-col">
          <NamePlate />
          <ChatWell />
        </div>

        <div className="ae-recess pointer-events-none absolute inset-0 rounded-[var(--ae-r-in)]" />
      </div>

      <Rivet size={6} className="absolute left-[26px]" style={{ top: 'calc(var(--ae-bezel)/2 - 3px)' }} />
      <Rivet size={6} className="absolute right-[26px]" style={{ top: 'calc(var(--ae-bezel)/2 - 3px)' }} />
      <Rivet size={6} className="absolute left-[26px]" style={{ bottom: 'calc(var(--ae-bezel)/2 - 3px)' }} />
      <Rivet size={6} className="absolute right-[26px]" style={{ bottom: 'calc(var(--ae-bezel)/2 - 3px)' }} />
    </div>
  );
}

export default SideRail;
