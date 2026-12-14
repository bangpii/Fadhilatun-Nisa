import { useCallback, useEffect, useRef, useState } from "react";

type Memory = {
  image: string;
  alt: string;
  title: string;
  meta: string;
  story: string;
};

const HER_NAME = "Fadhilatun Nisa";
const DATE = "14 Desember 2026";
const YEAR = "2026";
const PRINTS_SETTLE_MS = 1700; // longest print transition: 0.61s delay + 1s duration

const memories: Memory[] = [
  {
    image: "/1.jpeg",
    alt: "Kenangan pertama kami",
    title: "Aku Sok Imute",
    meta: "Racik Kopi",
    story:
      "Bukan foto pertama kita, tetapi mungkin inilah salah satu awal dari banyak cerita indah yang kita punya. Hari ketika kita pertama kali pergi ke kafe, tertawa bersama, bermain bersama, dan menikmati waktu hanya berdua. Hari ketika aku mulai memberanikan diri mengajakmu keluar, meskipun sebenarnya ada rasa gugup yang nggak bisa disembunyikan. Dan lucunya, di antara semua keberanian itu, ada satu hal yang paling kuingat: akhirnya aku berani menggenggam tanganmu, wkwkwk. Sederhana, ya? Tapi siapa sangka, dari hal-hal kecil seperti itu justru tercipta kenangan yang begitu berarti. Kalau boleh jujur, aku ingin mengulang banyak momen seperti hari itu, dengan tempat yang berbeda, cerita yang berbeda, tetapi tetap dengan orang yang sama, yaitu kamu. Selamat ulang tahun, sayang. Semoga masih ada begitu banyak cerita, tawa, dan genggaman tangan yang bisa kita abadikan bersama. ❤️",
  },
  {
    image: "/2.jpeg",
    alt: "Kenangan di hari kelulusan",
    title: "Selesai Sidang",
    meta: "Politeknik Negeri Medan",
    story:
      "Hari itu, satu perjalanan panjang akhirnya sampai di garis akhirnya. Aku menyelesaikan pendidikanku, mengenakan toga, dan merayakan sebuah pencapaian yang selama ini kuperjuangkan. Namun, di antara segala kebahagiaan hari itu, ada satu kejutan darimu yang diam-diam menjadi bagian paling istimewa dalam ingatanku. Aku tidak hanya bahagia karena berhasil sampai di titik ini, tetapi juga karena kamu hadir, ikut tersenyum, dan merayakan semuanya bersamaku. Malam itu, rasanya waktu berjalan begitu lambat, seolah dunia sengaja memberi ruang untuk kita berdua. Untuk sesaat, aku ingin menyimpan malam itu lebih lama, sebab rasanya begitu hangat, seolah-olah malam itu hanya ada aku dan kamu. Jika suatu hari aku diminta mengingat kembali hari wisudaku, aku tahu, bukan hanya toga dan gelar yang akan kuingat, tetapi juga kamu dan kejutan kecil yang membuat hari itu begitu sempurna. Selamat ulang tahun, sayang. Semoga aku juga bisa menjadi bagian dari hari-hari indah yang kelak akan kamu kenang. ❤️",
  },
  {
    image: "/3.jpeg",
    alt: "Kenangan berjalan di hutan dan sungai",
    title: "Sungai",
    meta: "Sikabung Kabung",
    story:
      "Ini adalah pertama kalinya kita melakukan perjalanan bersama untuk menikmati keindahan alam. Sepanjang perjalanan, alam seolah menyambut kita dengan segala keindahannya, pepohonan yang rindang, udara yang sejuk, pemandangan yang memanjakan mata, hingga aliran sungai yang begitu jernih. Ada lelah di setiap langkah, ada tawa di sepanjang perjalanan, dan ada banyak cerita kecil yang tercipta tanpa kita rencanakan. Rasanya menyenangkan bisa menikmati semua itu bersamamu. Hingga akhirnya, kita kembali pulang dengan selamat, membawa cerita dan kenangan baru yang akan selalu kusimpan. Mungkin perjalanan ini bukan yang terakhir, karena masih banyak tempat indah yang ingin aku kunjungi bersamamu. Selamat ulang tahun, sayang. Semoga perjalanan kita juga selalu dipenuhi keindahan, ke mana pun langkah kita membawa. ❤️",
  },
  {
    image: "/4.jpeg",
    alt: "Kenangan kami di air terjun",
    title: "Air Terjun",
    meta: "Air terjun Lau Berte",
    story:
      "Ini adalah momen kedua ketika aku dan kamu kembali menghabiskan waktu bersama untuk menikmati keindahan alam. Kali ini, air terjun menjadi saksi cerita kita. Duduk berdua, menikmati suara derasnya air, merasakan sejuknya udara, dan mengabadikan momen sederhana yang ternyata begitu berarti. Mungkin setelah ini masih akan ada banyak perjalanan dan cerita indah lainnya yang kita lalui bersama. Sayangnya, nggak semuanya bisa aku masukkan ke dalam buku kecil ini karena keterbatasan waktu, aowkaowk. Tapi percayalah, bukan berarti momen lainnya nggak berarti. Aku hanya ingin menyimpan beberapa potongan cerita yang bisa menjadi pengingat bahwa kita pernah sebahagia itu menikmati dunia bersama. Dan untuk foto terakhir di buku kecil ini, aku ingin menutupnya dengan kenangan di tempat ini. Semoga ini bukan akhir dari cerita kita, melainkan awal dari lebih banyak perjalanan yang belum sempat kita tuliskan. Selamat ulang tahun, sayang. Terima kasih sudah menjadi bagian dari cerita indahku. ❤️",
  },
];

const ArrowIcon = ({ direction }: { direction: "left" | "right" }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path
      d={direction === "left" ? "m15 18-6-6 6-6" : "m9 6 6 6-6 6"}
      fill="none"
      stroke="currentColor"
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth="1.6"
    />
  </svg>
);

function RoseGoldClip() {
  return (
    <div className="binder-clip" aria-hidden="true">
      <svg viewBox="0 0 120 70">
        <defs>
          <linearGradient id="roseMetal" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#7c3d4b" />
            <stop offset=".22" stopColor="#f3d1c1" />
            <stop offset=".44" stopColor="#ad6171" />
            <stop offset=".66" stopColor="#ffd9c9" />
            <stop offset="1" stopColor="#6f3443" />
          </linearGradient>
          <linearGradient id="roseBody" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor="#7c394b" />
            <stop offset=".45" stopColor="#c67986" />
            <stop offset=".65" stopColor="#8e4657" />
            <stop offset="1" stopColor="#dca2a0" />
          </linearGradient>
        </defs>
        <path
          d="M80 16C61 20 46 28 31 24a9 9 0 1 0 0 18c15-4 30 4 49 8"
          fill="none"
          stroke="url(#roseMetal)"
          strokeLinecap="round"
          strokeWidth="3"
        />
        <path d="M75 6h31a6 6 0 0 1 6 6v46a6 6 0 0 1-6 6H75z" fill="url(#roseBody)" />
        <path d="M75 7v56" stroke="#f3c2b8" strokeOpacity=".75" />
        <path d="M91 7h9v56h-9z" fill="#fff" opacity=".16" />
      </svg>
    </div>
  );
}

const LOVE_NOTE = {
  title: "Selamat ulang tahun, sayang.",
  body: "Ini kisah-kisah kecil tentang kita—momen sederhana yang selalu ingin aku simpan. Terima kasih sudah menjadi rumah, tawa, dan bagian paling indah dalam ceritaku.",
};

/* The two notes on the background, left and right of the open book. */
const SIDE_NOTES = {
  left: {
    title: "Tentang buku ini",
    body: "Buku kecil ini merupakan sedikit history tentang perjalanan kita selama kurang lebih tujuh bulan saling mengenal dan menjalani kedekatan ini. Tentu saja, nggak semua cerita, momen, dan kenangan bisa aku masukkan ke dalamnya, karena terlalu banyak hal yang sudah kita lewati bersama. Aku hanya merangkum beberapa bagian yang menurutku berarti dan ingin kusimpan sebagai kenangan. Semoga melalui buku kecil ini, kamu bisa kembali mengingat perjalanan kita, melihat betapa banyak cerita yang sudah tercipta, dan menyadari bahwa setiap momen sederhana bersama kamu selalu punya tempat tersendiri di hatiku. Selamat Ulang Tahun Sayang ❤️",
  },
  right: {
    title: "Maaf, Sengggg.",
    body: "Maaf ya, seng, kalau selama ini sikap dan kesibukanku sering membuatmu merasa seolah-olah aku sudah nggak menyayangimu. Aku ingin kamu tahu bahwa aku sibuk bukan karena perempuan lain atau karena ada seseorang yang lebih menarik perhatianku, tetapi karena ada tanggung jawab dan hal-hal yang sedang aku perjuangkan. Aku sadar, terkadang caraku membagi waktu dan menunjukkan rasa sayang belum cukup membuatmu merasa dicintai. Aku nggak pernah ingin membuatmu merasa diabaikan, tidak diprioritaskan, atau harus mempertanyakan seberapa besar rasa sayangku kepadamu. Aku masih belajar untuk lebih peka, lebih sabar, dan lebih baik dalam memahami perasaanmu. Terima kasih sudah tetap bertahan, memahami, dan memberikan kesempatan untukku terus memperbaiki diri. Aku sayang kamu, seng, dan aku ingin kamu bisa merasakan itu bukan hanya dari kata-kataku, tetapi juga dari sikap dan usahaku.",
  },
};

const TapHint = () => (
  <small className="tap-hint">
    <i aria-hidden="true" />
    Ketuk foto untuk membaca ceritanya
  </small>
);

/* On the blank page inside the folder (large screens). */
function LoveNote({ open }: { open: boolean }) {
  return (
    <div className={`love-note${open ? " is-visible" : ""}`}>
      <p>
        <span>{LOVE_NOTE.title}</span>
        {LOVE_NOTE.body}
      </p>
      <TapHint />
    </div>
  );
}

/* On the background, left and right of the open book (large screens). */
function SideNote({ open, side }: { open: boolean; side: "left" | "right" }) {
  const note = SIDE_NOTES[side];
  return (
    <aside className={`side-note side-note--${side}${open ? " is-visible" : ""}`} aria-hidden={!open}>
      <span>{note.title}</span>
      <p>{note.body}</p>
    </aside>
  );
}

/* Phones and tablets: there is no room beside the book, so the three notes take turns under it. */
function NotePager({ open }: { open: boolean }) {
  const pages = [LOVE_NOTE, SIDE_NOTES.left, SIDE_NOTES.right];
  const [index, setIndex] = useState(0);
  const touched = useRef(false);

  useEffect(() => {
    if (!open) {
      setIndex(0);
      touched.current = false;
      return;
    }
    const timer = window.setInterval(() => {
      if (!touched.current) setIndex((value) => (value + 1) % pages.length);
    }, 9000);
    return () => window.clearInterval(timer);
  }, [open, pages.length]);

  const page = pages[index];
  return (
    <div className={`note-pager${open ? " is-visible" : ""}`} aria-hidden={!open}>
      <div className="note-page" key={index} aria-live="polite">
        <span>{page.title}</span>
        <p>{page.body}</p>
      </div>
      <div className="note-dots">
        {pages.map((item, dot) => (
          <button
            key={item.title}
            type="button"
            className={dot === index ? "is-active" : ""}
            aria-label={`Pesan ${dot + 1}: ${item.title}`}
            aria-current={dot === index}
            tabIndex={open ? 0 : -1}
            onClick={() => {
              touched.current = true;
              setIndex(dot);
            }}
          />
        ))}
      </div>
      <TapHint />
    </div>
  );
}

function StoryView({
  index,
  onClose,
  onChange,
}: {
  index: number;
  onClose: () => void;
  onChange: (index: number) => void;
}) {
  const touchStart = useRef(0);
  const scrollRef = useRef<HTMLDivElement>(null);
  const [more, setMore] = useState(false);
  const memory = memories[index];

  /* Show "Baca sampai habis ya sayang" only while there is still text below. */
  const checkScroll = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const overflow = el.scrollHeight - el.clientHeight > 6;
    setMore(overflow && el.scrollTop + el.clientHeight < el.scrollHeight - 10);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTop = 0;
    checkScroll();
    const observer = new ResizeObserver(checkScroll);
    observer.observe(el);
    if (el.firstElementChild) observer.observe(el.firstElementChild);
    return () => observer.disconnect();
  }, [index, checkScroll]);

  useEffect(() => {
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "ArrowLeft") onChange((index + 3) % 4);
      if (event.key === "ArrowRight") onChange((index + 1) % 4);
    };
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [index, onChange, onClose]);

  return (
    <div
      className="story-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="story-title"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onTouchStart={(event) => {
        touchStart.current = event.touches[0].clientX;
      }}
      onTouchEnd={(event) => {
        const distance = event.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(distance) > 55) onChange((index + (distance < 0 ? 1 : 3)) % 4);
      }}
    >
      <div className="story-sparkles" aria-hidden="true">
        <i />
        <i />
        <i />
      </div>
      <button className="story-close" type="button" onClick={onClose} aria-label="Tutup cerita">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="m7 7 10 10M17 7 7 17" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="1.5" />
        </svg>
      </button>
      <button
        className="story-arrow story-arrow--left"
        type="button"
        onClick={() => onChange((index + 3) % 4)}
        aria-label="Kenangan sebelumnya"
      >
        <ArrowIcon direction="left" />
      </button>
      <div className="story-layout" key={index}>
        <div className="story-photo-wrap">
          <img src={memory.image} alt={memory.alt} />
          <span>{String(index + 1).padStart(2, "0")} / 04</span>
        </div>
        <article className="story-card">
          <p className="eyebrow">Memory {String(index + 1).padStart(2, "0")}</p>
          <h2 id="story-title">{memory.title}</h2>
          <p className="story-meta">{memory.meta}</p>
          <div className={`story-scroll${more ? " has-more" : ""}`} ref={scrollRef} onScroll={checkScroll} tabIndex={0}>
            <div>
              <p className="story-copy">{memory.story}</p>
              {index === 3 && (
                <p className="closing-note">
                  Selamat ulang tahun, {HER_NAME}. Terima kasih sudah jadi bagian paling indah di ceritaku. I love you.
                </p>
              )}
            </div>
          </div>
          <div className={`story-readmore${more ? " is-visible" : ""}`} aria-hidden="true">
            <span>Baca sampai habis ya sayang</span>
            <svg viewBox="0 0 24 24">
              <path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.6" />
            </svg>
          </div>
        </article>
      </div>
      <button
        className="story-arrow story-arrow--right"
        type="button"
        onClick={() => onChange((index + 1) % 4)}
        aria-label="Kenangan berikutnya"
      >
        <ArrowIcon direction="right" />
      </button>
    </div>
  );
}

/* Lagu latar: fade in saat buku dibuka, fade out saat ditutup.
   Pakai GainNode karena iPhone mengabaikan audio.volume. */
function useBackgroundMusic(open: boolean) {
  const player = useRef<{ audio: HTMLAudioElement; context: AudioContext; gain: GainNode } | null>(null);

  useEffect(() => {
    if (!open && !player.current) return;

    if (!player.current) {
      const audio = new Audio("/lagu.mp3");
      audio.loop = true;
      const context = new AudioContext();
      const gain = context.createGain();
      gain.gain.value = 0;
      context.createMediaElementSource(audio).connect(gain).connect(context.destination);
      player.current = { audio, context, gain };
    }

    const { audio, context, gain } = player.current;
    const duration = open ? 4 : 1.5; // detik
    const now = context.currentTime;
    const volume = gain.gain.value;
    gain.gain.cancelScheduledValues(now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.linearRampToValueAtTime(open ? 1 : 0, now + duration);

    if (open) {
      void context.resume();
      audio.play().catch((error) => console.warn("Lagu gagal diputar:", error));
      return;
    }

    const timer = window.setTimeout(() => audio.pause(), duration * 1000);
    return () => window.clearTimeout(timer);
  }, [open]);
}

export default function App() {
  const [open, setOpen] = useState(false);
  const [activeMemory, setActiveMemory] = useState<number | null>(null);
  const stageRef = useRef<HTMLElement>(null);
  const folderRef = useRef<HTMLDivElement>(null);

  useBackgroundMusic(open);

  /* The photos fly out one by one (last one ends ~1.6s after opening). They only react to hover/tap once settled. */
  const [ready, setReady] = useState(false);
  useEffect(() => {
    if (!open) {
      setReady(false);
      return;
    }
    const timer = window.setTimeout(() => setReady(true), PRINTS_SETTLE_MS);
    return () => window.clearTimeout(timer);
  }, [open]);

  const closeStory = useCallback(() => setActiveMemory(null), []);
  const changeStory = useCallback((index: number) => setActiveMemory(index), []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && activeMemory === null) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [activeMemory, open]);

  const handlePointerMove = (event: React.PointerEvent<HTMLElement>) => {
    if (event.pointerType !== "mouse" || !folderRef.current) return;
    const bounds = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width - 0.5;
    const y = (event.clientY - bounds.top) / bounds.height - 0.5;
    folderRef.current.style.setProperty("--tilt-x", `${(-y * 8).toFixed(2)}deg`);
    folderRef.current.style.setProperty("--tilt-y", `${(x * 10).toFixed(2)}deg`);
    folderRef.current.style.setProperty("--light-x", `${(50 + x * 70).toFixed(1)}%`);
    folderRef.current.style.setProperty("--light-y", `${(44 + y * 60).toFixed(1)}%`);
  };

  const resetTilt = () => {
    if (!folderRef.current) return;
    folderRef.current.style.setProperty("--tilt-x", "0deg");
    folderRef.current.style.setProperty("--tilt-y", "0deg");
    folderRef.current.style.setProperty("--light-x", "52%");
    folderRef.current.style.setProperty("--light-y", "36%");
  };

  return (
    <main
      ref={stageRef}
      className="memory-stage"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
    >
      <div className="ambient-glow" aria-hidden="true" />
      <div className="dust" aria-hidden="true">
        {Array.from({ length: 12 }, (_, index) => (
          <i key={index} />
        ))}
      </div>
      <p className="top-note">
        For {HER_NAME} <span>·</span> {DATE}
      </p>
      <div className={`top-title${open ? " is-visible" : ""}`} aria-hidden={!open}>
        <i />
        <b />
        <span>Little Chapter</span>
        <b />
        <i />
      </div>

      <section className="folder-zone" aria-label="Folder kenangan ulang tahun">
        <div
          ref={folderRef}
          className={`folder-scene${open ? " is-open" : ""}${ready ? " is-ready" : ""}`}
          onClick={() => {
            if (!open) setOpen(true);
          }}
        >
          <div className="folder-shadow" aria-hidden="true" />
          <div className="folder-back" aria-hidden="true">
            <div className="inner-refraction" />
          </div>

          <div className="paper-stack" aria-hidden="true">
            <i />
            <i />
            <i />
          </div>

          <div className="prints">
            {memories.map((memory, index) => (
              <button
                className={`memory-print memory-print--${index + 1}`}
                type="button"
                key={memory.image}
                onClick={(event) => {
                  event.stopPropagation();
                  if (open) setActiveMemory(index);
                }}
                aria-label={`Buka Memory ${String(index + 1).padStart(2, "0")}: ${memory.title}`}
                tabIndex={open ? 0 : -1}
              >
                <span className="photo-frame">
                  <img src={memory.image} alt={memory.alt} draggable={false} />
                </span>
                <span className="print-caption">
                  <span>
                    <strong>{memory.title}</strong>
                    <small>{memory.meta}</small>
                  </span>
                  <em>0{index + 1}</em>
                </span>
              </button>
            ))}
          </div>

          <button
            className="folder-cover"
            type="button"
            aria-expanded={open}
            aria-label={open ? "Close folder" : "Open our memories"}
            onClick={(event) => {
              event.stopPropagation();
              setOpen((current) => !current);
            }}
          >
            <span className="glass-depth" aria-hidden="true" />
            <span className="pearl-sheen" aria-hidden="true" />
            <span className="cover-copy">
              <span className="cover-heading">Happy Birthday</span>
              <span className="cover-name">{HER_NAME}</span>
              <span className="cover-line">A little folder of us · {YEAR}</span>
            </span>
            <span className="cover-footer">
              <span>Made with love</span>
              <span className="wordmark">Us</span>
            </span>
            <span className="paperclip" aria-hidden="true" />
          </button>
          <LoveNote open={open} />
          <div className="folder-spine" aria-hidden="true" />
          <RoseGoldClip />
        </div>
      </section>

      <SideNote open={open} side="left" />
      <SideNote open={open} side="right" />
      <NotePager open={open} />

      <button className="folder-hint" type="button" onClick={() => setOpen((current) => !current)} aria-expanded={open}>
        <span aria-hidden="true" />
        {open ? "Close folder" : "Open our memories"}
      </button>

      {activeMemory !== null && (
        <StoryView index={activeMemory} onClose={closeStory} onChange={changeStory} />
      )}
    </main>
  );
}