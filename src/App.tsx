import { useEffect, useState } from 'react'
import './App.css'

const couplePhoto =
  'https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1400&q=85'
const floralPhoto =
  'https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1100&q=85'

function FloralBranch({ className = '' }: { className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={`floral-branch ${className}`}
      fill="none"
      viewBox="0 0 220 270"
    >
      <path d="M22 248C91 202 57 139 142 91c26-15 38-35 47-69" />
      <path d="M69 202c-28-3-43-18-48-40 24-2 41 8 48 40Zm17-34c-5-27 4-45 24-57 8 22 1 43-24 57Zm31-40c-28 4-47-5-57-25 23-8 43-1 57 25Zm35-28c-2-26 8-44 29-53 6 23-2 42-29 53Zm-70 82c-1-24 7-40 25-49 6 21 0 38-25 49Zm-37 34c-20-9-29-24-28-45 21 4 33 18 28 45Z" />
      <path d="M189 22c3 15 11 22 25 25-14 3-22 11-25 25-3-14-11-22-25-25 14-3 22-10 25-25Z" />
      <circle cx="189" cy="47" r="8" />
    </svg>
  )
}

function App() {
  const [isOpened, setIsOpened] = useState(false)
  const [guestName] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    return params.get('to')?.trim() || 'Tamu Undangan'
  })

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>('.reveal')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.16 },
    )

    revealItems.forEach((item) => observer.observe(item))
    return () => observer.disconnect()
  }, [])

  return (
    <main className={isOpened ? 'invitation is-opened' : 'invitation'}>
      <section className="opening" aria-label="Sampul undangan">
        <div className="opening-copy">
          <div className="seal" aria-hidden="true">
            A<span>&</span>F
          </div>
          <p className="eyebrow">Dengan penuh rasa syukur</p>
          <h1>
            Agnes <span>&</span>
            <br />
            Farhan
          </h1>
          <div className="opening-rule">
            <span />
            <i>✦</i>
            <span />
          </div>
          <p className="opening-caption">Mengundang Bapak/Ibu/Saudara/i</p>
          <p className="guest-name">{guestName}</p>
          <button
            className="open-button"
            onClick={() => setIsOpened(true)}
            type="button"
          >
            <span aria-hidden="true">✉</span>
            Buka Undangan
          </button>
          <p className="opening-note">Mohon doa restu untuk hari istimewa kami</p>
          <FloralBranch className="opening-flower" />
        </div>
        <div className="opening-photo">
          <img src={couplePhoto} alt="Ilustrasi momen pernikahan" />
          <div className="photo-wash" />
          <div className="photo-caption">
            <span>THE WEDDING OF</span>
            <strong>Agnes &amp; Farhan</strong>
          </div>
          <FloralBranch className="photo-flower" />
        </div>
      </section>

      <div className="site-content">
        <header className="site-header">
          <a className="wordmark" href="#home" aria-label="Agnes dan Farhan">
            A<span>&</span>F
          </a>
          <nav aria-label="Navigasi utama">
            <a href="#kisah">Kisah Kami</a>
            <a href="#acara">Detail Acara</a>
            <a href="#penutup">Salam</a>
          </nav>
          <a className="header-date" href="#acara">
            Wedding Invitation <span>↘</span>
          </a>
        </header>

        <section className="hero-section" id="home">
          <div className="hero-copy reveal">
            <p className="eyebrow">Bismillahirrahmanirrahim</p>
            <p className="hero-intro">
              Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud
              menyelenggarakan pernikahan kami:
            </p>
            <h2>
              Agnes <span>&amp;</span> Farhan
            </h2>
            <div className="hero-divider">
              <span />
              <i>❧</i>
              <span />
            </div>
            <p className="hero-quote">
              “Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan
              untukmu pasangan hidup dari jenismu sendiri.”
            </p>
            <p className="quote-source">QS. Ar-Rum: 21</p>
            <a className="text-link" href="#kisah">
              Kenali kisah kami <span>↓</span>
            </a>
          </div>
          <div className="hero-portrait reveal">
            <div className="portrait-frame">
              <img src={couplePhoto} alt="Ilustrasi pasangan pengantin" />
            </div>
            <div className="portrait-stamp" aria-hidden="true">
              <span>EST.</span>
              <strong>A<br />&amp;<br />F</strong>
              <span>TOGETHER</span>
            </div>
            <FloralBranch className="portrait-flower" />
            <p className="portrait-caption">Sebuah awal dari selamanya</p>
          </div>
          <div className="hero-index" aria-hidden="true">
            <span>01</span>
            <i />
            <span>03</span>
          </div>
        </section>

        <section className="story-section section-pad" id="kisah">
          <div className="section-heading reveal">
            <p className="eyebrow">Dua hati, satu perjalanan</p>
            <h2>Kisah Kami</h2>
            <p>
              Setiap pertemuan memiliki ceritanya sendiri. Ini adalah awal
              perjalanan yang kami syukuri.
            </p>
          </div>
          <div className="story-layout">
            <div className="story-image reveal">
              <img
                src={floralPhoto}
                alt="Rangkaian bunga pernikahan"
                loading="lazy"
              />
              <span className="image-number">01 — OUR STORY</span>
            </div>
            <div className="story-copy reveal">
              <span className="story-mark">A + F</span>
              <h3>Berawal dari sebuah pertemuan</h3>
              <p>
                Dari percakapan sederhana, tumbuh rasa yang istimewa. Hari
                demi hari mengajarkan kami tentang arti saling mendukung,
                bertumbuh, dan pulang kepada satu sama lain.
              </p>
              <p>
                Kini, dengan doa keluarga dan orang-orang terkasih, kami siap
                menapaki babak baru sebagai teman hidup.
              </p>
              <FloralBranch className="story-flower" />
            </div>
          </div>
        </section>

        <section className="quote-band">
          <FloralBranch className="quote-flower quote-flower-left" />
          <div className="quote-band-content reveal">
            <span className="eyebrow">Satu janji, seumur hidup</span>
            <p>
              “Semoga Allah menyatukan kalian berdua dalam kebaikan dan
              keberkahan.”
            </p>
            <span className="quote-source">Doa untuk kedua mempelai</span>
          </div>
          <FloralBranch className="quote-flower quote-flower-right" />
        </section>

        <section className="event-section section-pad" id="acara">
          <div className="section-heading reveal">
            <p className="eyebrow">Dengan penuh kebahagiaan</p>
            <h2>Hari Istimewa</h2>
            <p>
              Kami berharap dapat berbagi momen bahagia ini bersama keluarga
              dan sahabat.
            </p>
          </div>
          <div className="event-card reveal">
            <div className="event-photo">
              <img
                src="https://images.unsplash.com/photo-1519225421980-888cb5f60111?auto=format&fit=crop&w=1200&q=85"
                alt="Dekorasi perayaan pernikahan"
                loading="lazy"
              />
            </div>
            <div className="event-details">
              <span className="eyebrow">Save the date</span>
              <h3>Akad &amp; Resepsi</h3>
              <div className="event-detail">
                <span aria-hidden="true">✦</span>
                <div>
                  <strong>Waktu</strong>
                  <p>Informasi tanggal akan segera dibagikan</p>
                </div>
              </div>
              <div className="event-detail">
                <span aria-hidden="true">⌖</span>
                <div>
                  <strong>Tempat</strong>
                  <p>Informasi lokasi akan segera dibagikan</p>
                </div>
              </div>
              <div className="event-note">
                Dengan hangat, kami menantikan kehadiran dan doa restu Anda.
              </div>
            </div>
          </div>
        </section>

        <footer className="closing-section" id="penutup">
          <div className="closing-content reveal">
            <div className="closing-monogram">A<span>&</span>F</div>
            <p className="eyebrow">Terima kasih</p>
            <h2>Merupakan kebahagiaan bagi kami</h2>
            <p>
              atas doa, kasih sayang, dan kehadiran Anda. Semoga setiap langkah
              kita selalu dalam lindungan-Nya.
            </p>
            <div className="closing-rule">✦</div>
            <strong>Agnes &amp; Farhan</strong>
            <span className="closing-blessing">
              Wassalamualaikum Warahmatullahi Wabarakatuh
            </span>
          </div>
          <FloralBranch className="closing-flower closing-flower-left" />
          <FloralBranch className="closing-flower closing-flower-right" />
        </footer>
      </div>
    </main>
  )
}

export default App
