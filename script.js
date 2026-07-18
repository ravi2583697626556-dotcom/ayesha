// Loading screen and Audio autoplay logic
document.addEventListener("DOMContentLoaded", () => {
  const loadingScreen = document.getElementById("loadingScreen");
  const bgMusic = document.getElementById("bgMusic");

  loadingScreen.addEventListener("click", () => {
    // Hide loading screen
    loadingScreen.style.opacity = '0';
    setTimeout(() => {
      loadingScreen.style.visibility = 'hidden';
    }, 800);
    
    // Play the audio
    if (bgMusic) {
      bgMusic.play().catch(error => console.log("Audio playback failed", error));
    }
  });
});

const pages = ['p1','p2','p3','p4'];
const dots  = document.querySelectorAll('.dot');
const pgNum = document.getElementById('pgNum');

function goPage(i) {
  document.getElementById(pages[i]).scrollIntoView({ behavior: 'smooth' });
}

const obs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      const i = pages.indexOf(e.target.id);
      dots.forEach((d, j) => d.classList.toggle('active', j === i));
      pgNum.textContent = (i + 1) + ' / ' + pages.length;
    }
  });
}, { threshold: 0.55 });
pages.forEach(id => obs.observe(document.getElementById(id)));

/* Keyboard navigation */
document.addEventListener('keydown', e => {
  const cur = pages.findIndex(id =>
    document.getElementById(id).getBoundingClientRect().top > -window.innerHeight / 2 &&
    document.getElementById(id).getBoundingClientRect().top < window.innerHeight / 2
  );
  if ((e.key === 'ArrowDown' || e.key === 'PageDown') && cur < pages.length - 1) goPage(cur + 1);
  if ((e.key === 'ArrowUp'   || e.key === 'PageUp')   && cur > 0)                goPage(cur - 1);
});

/* ── Generate Page 1 stars ── */
const p1 = document.getElementById('p1');
for (let i = 0; i < 85; i++) {
  const s = document.createElement('div');
  s.className = 'star-dot';
  const sz = Math.random() * 3 + 1;
  s.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random()*100}%;top:${Math.random()*100}%;--d:${(Math.random()*3+2).toFixed(1)}s;--dl:${(Math.random()*3).toFixed(1)}s`;
  p1.appendChild(s);
}
/* Confetti on p1 */
const cols = ['#ff2d78','#ffe234','#9b5de5','#00c9a7','#ff9a3c','#ffffff','#4fc3f7'];
for (let i = 0; i < 32; i++) {
  const c = document.createElement('div');
  c.className = 'confetti-bit';
  const isCircle = Math.random() > .5;
  const w = Math.random()*8+6, h = Math.random()*8+6;
  c.style.cssText = `left:${Math.random()*100}%;background:${cols[i%cols.length]};width:${w}px;height:${h}px;border-radius:${isCircle?'50%':'2px'};--d:${(Math.random()*3+4.5).toFixed(1)}s;--dl:${(Math.random()*5).toFixed(1)}s;--sx:${((Math.random()-.5)*110).toFixed(0)}px`;
  p1.appendChild(c);
}
/* Emoji floaters */
const ems = ['🎉','🌟','💖','🎊','✨','💫','🎈','🥳'];
ems.forEach((em, i) => {
  const d = document.createElement('div');
  d.className = 'em-float'; d.textContent = em;
  d.style.cssText = `left:${8+i*11}%;top:${Math.random()*55+12}%;font-size:${Math.random()*1+1.6}rem;--d:${(Math.random()*2+2.4).toFixed(1)}s;--dl:${(i*.38).toFixed(1)}s`;
  p1.appendChild(d);
});

/* ── Generate Page 3 floating hearts ── */
const p3 = document.getElementById('p3');
const hems = ['💖','💕','💗','❤️','💝','💞','🩷'];
for (let i = 0; i < 14; i++) {
  const h = document.createElement('div');
  h.className = 'hrt-fl'; h.textContent = hems[i % hems.length];
  const fs = (Math.random()*.9+1.1).toFixed(1);
  h.style.cssText = `left:${Math.random()*90}%;top:${52+Math.random()*38}%;font-size:${fs}rem;--fs:${fs}rem;--d:${(Math.random()*2+2).toFixed(1)}s;--dl:${(Math.random()*3).toFixed(1)}s`;
  p3.appendChild(h);
}

/* ── Generate Page 4 firework sparks ── */
const p4 = document.getElementById('p4');
const fems = ['⭐','✨','🌟','💥','🎆','🎇'];
for (let i = 0; i < 18; i++) {
  const fw = document.createElement('div');
  fw.className = 'fw-spark'; fw.textContent = fems[i % fems.length];
  fw.style.cssText = `left:${Math.random()*92}%;top:${Math.random()*88}%;font-size:${(Math.random()*1.4+.9).toFixed(1)}rem;--d:${(Math.random()*1.4+1.4).toFixed(1)}s;--dl:${(Math.random()*2.5).toFixed(1)}s`;
  p4.appendChild(fw);
}
