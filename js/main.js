// Photo details used by the lightbox.
const PHOTOS = [
  {
    src: "images/photo-01.jpg",
    chapter: "Prologue • အဖွင့်",
    category: "travel",
    title: "စံပယ်ပန်းဖြူလေးနဲ့ အပြုံး",
    caption: "ရိုးရာဝတ်စုံအပြာနုလေး၊ စံပယ်ပန်းဖြူလေးနဲ့အတူ ဘုရားရှေ့ အမှတ်တရပုံရိပ်"
  },
  {
    src: "images/photo-02.jpg",
    chapter: "Chapter 01 • အကျီချုပ်ခြင်း",
    category: "sewing",
    title: "မုန့်နှစ်ရောင် ပန်းထိုးဝတ်စုံ",
    caption: "လက်လုပ်ကြိုးချည်ကြယ်သီးလေးနဲ့ လိမ္မော်၊ အပြာ ပန်းပွင့်လေးတွေ ပေါင်းစပ်ချုပ်လုပ်ထားတဲ့ သက်သက်ရဲ့ လက်ရာ"
  },
  {
    src: "images/photo-03.jpg",
    chapter: "Chapter 01 • အကျီချုပ်ခြင်း",
    category: "sewing",
    title: "ပန်းရောင် ရိုးရာဆန်းသစ်ဝတ်စုံ",
    caption: "ရင်ဖုံးပေါ်က နူးညံ့တဲ့ ပန်းနုရောင်ကြိုးလိမ်ပန်းကွက်တွေနဲ့ တိုင်းရင်းသားရိုးရာအဆင် တွဲဖက်မှု"
  },
  {
    src: "images/photo-04.jpg",
    chapter: "Chapter 02 • ခရီးသွားခြင်း",
    category: "travel",
    title: "သစ်ပင်ရိပ်အောက်က အေးချမ်းမှု",
    caption: "ခရီးသွားရင်း အရိပ်ကောင်းတဲ့ သစ်ပင်ကြီးအောက်မှာ ခဏနားပြီး ဘဝရဲ့ အလှတရားတွေကို ခံစားခဲ့စဉ်က"
  },
  {
    src: "images/photo-05.jpg",
    chapter: "Chapter 02 • ခရီးသွားခြင်း",
    category: "travel",
    title: "ဝါးတဲလေးထဲက အမှတ်တရ",
    caption: "အသည်းပုံပြတင်းပေါက်လေးရှိတဲ့ ဝါးတဲလေးထဲမှာ ရေနွေးကြမ်းလေးသောက်ရင်း ရိုးရှင်းပျော်ရွှင်ခဲ့တဲ့ နေ့လယ်ခင်း"
  },
  {
    src: "images/photo-06.jpg",
    chapter: "Chapter 03 • သီလရှင်ဝတ်ခြင်း",
    category: "nun",
    title: "သာသနာ့ဘောင်ဆီ ခြေချခဲ့ခြင်း",
    caption: "တစ်လတာ သီလရှင်ဝတ်စဉ်က ရွှေရောင်မုခ်ဦးအောက်မှ အေးချမ်းတည်ငြိမ်တဲ့ အမှတ်တရပုံရိပ်"
  }
];

// Reading progress bar
const progressBar = document.getElementById('progress-bar');
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  const pct = docHeight > 0 ? Math.min(100, Math.max(0, (scrollTop / docHeight) * 100)) : 0;
  progressBar.style.width = pct + '%';
}, { passive: true });

// Scroll Reveal Observer
document.documentElement.classList.add('js-ready');
const revealObs = 'IntersectionObserver' in window ? new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.12 }) : null;
document.querySelectorAll('.reveal').forEach((el) => {
  if (revealObs) revealObs.observe(el);
  else el.classList.add('visible');
});

// Lightbox logic
const lightbox = document.getElementById('lightbox');
const lbImg = document.getElementById('lb-img');
const lbChapter = document.getElementById('lb-chapter');
const lbCaption = document.getElementById('lb-caption');
const lbCounter = document.getElementById('lb-counter');
let currentIdx = 0;
let previousFocus = null;

function openLightbox(idx) {
  const opening = lightbox.classList.contains('hidden');
  if (opening) previousFocus = document.activeElement;
  currentIdx = (idx + PHOTOS.length) % PHOTOS.length;
  const p = PHOTOS[currentIdx];
  lbImg.src = p.src;
  lbImg.alt = p.title;
  lbChapter.textContent = p.chapter;
  lbCaption.textContent = p.caption;
  lbCounter.textContent = `${currentIdx + 1} / ${PHOTOS.length}`;
  lightbox.classList.remove('hidden');
  lightbox.classList.add('flex');
  document.body.style.overflow = 'hidden';
  if (opening) document.getElementById('lb-close').focus();
}

function closeLightbox() {
  lightbox.classList.add('hidden');
  lightbox.classList.remove('flex');
  document.body.style.overflow = '';
  if (previousFocus) previousFocus.focus();
}

document.querySelectorAll('#story-view .photo-card').forEach((card) => {
  card.setAttribute('role', 'button');
  card.tabIndex = 0;
  const index = Number(card.dataset.photoIndex);
  card.setAttribute('aria-label', PHOTOS[index].title);
  card.addEventListener('click', () => openLightbox(index));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openLightbox(index);
    }
  });
});
document.getElementById('open-first-lightbox').addEventListener('click', () => openLightbox(0));
document.getElementById('lb-close').addEventListener('click', closeLightbox);
document.getElementById('lb-prev').addEventListener('click', () => openLightbox(currentIdx - 1));
document.getElementById('lb-next').addEventListener('click', () => openLightbox(currentIdx + 1));
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
window.addEventListener('keydown', (e) => {
  if (lightbox.classList.contains('hidden')) return;
  if (e.key === 'Tab') {
    const buttons = [...lightbox.querySelectorAll('button')];
    const first = buttons[0];
    const last = buttons[buttons.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') openLightbox(currentIdx - 1);
  if (e.key === 'ArrowRight') openLightbox(currentIdx + 1);
});

// Sadhu Counter (persisted safely)
const sadhuBtn = document.getElementById('sadhu-btn');
const sadhuCountEl = document.getElementById('sadhu-count');
const sadhuToast = document.getElementById('sadhu-toast');
let sadhuCount = 12;
try {
  const saved = parseInt(localStorage.getItem('thet_thet_sadhu'), 10);
  if (!isNaN(saved) && saved >= 12) sadhuCount = saved;
} catch (_) {}
sadhuCountEl.textContent = String(sadhuCount);

let toastTimer = null;
sadhuBtn.addEventListener('click', () => {
  sadhuCount += 1;
  sadhuCountEl.textContent = String(sadhuCount);
  try { localStorage.setItem('thet_thet_sadhu', String(sadhuCount)); } catch (_) {}
  sadhuToast.style.opacity = '1';
  if (toastTimer) clearTimeout(toastTimer);
  toastTimer = setTimeout(() => { sadhuToast.style.opacity = '0'; }, 2400);
});
