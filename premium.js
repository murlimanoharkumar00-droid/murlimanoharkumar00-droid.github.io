// Premium layer for the portfolio. Plain JS, no libraries.
// Effects adapted from Aceternity UI and 21st.dev patterns. Respects prefers-reduced-motion.
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const fine = matchMedia('(pointer: fine)').matches;
  const BEAMS = ["M-380 -189C-380 -189 -312 216 152 343C616 470 684 875 684 875", "M-366 -205C-366 -205 -298 200 166 327C630 454 698 859 698 859", "M-352 -221C-352 -221 -284 184 180 311C644 438 712 843 712 843", "M-338 -237C-338 -237 -270 168 194 295C658 422 726 827 726 827", "M-324 -253C-324 -253 -256 152 208 279C672 406 740 811 740 811", "M-310 -269C-310 -269 -242 136 222 263C686 390 754 795 754 795", "M-296 -285C-296 -285 -228 120 236 247C700 374 768 779 768 779", "M-282 -301C-282 -301 -214 104 250 231C714 358 782 763 782 763", "M-268 -317C-268 -317 -200 88 264 215C728 342 796 747 796 747", "M-254 -333C-254 -333 -186 72 278 199C742 326 810 731 810 731", "M-240 -349C-240 -349 -172 56 292 183C756 310 824 715 824 715", "M-226 -365C-226 -365 -158 40 306 167C770 294 838 699 838 699", "M-212 -381C-212 -381 -144 24 320 151C784 278 852 683 852 683", "M-198 -397C-198 -397 -130 8 334 135C798 262 866 667 866 667", "M-184 -413C-184 -413 -116 -8 348 119C812 246 880 651 880 651", "M-170 -429C-170 -429 -102 -24 362 103C826 230 894 635 894 635", "M-156 -445C-156 -445 -88 -40 376 87C840 214 908 619 908 619", "M-142 -461C-142 -461 -74 -56 390 71C854 198 922 603 922 603", "M-128 -477C-128 -477 -60 -72 404 55C868 182 936 587 936 587", "M-114 -493C-114 -493 -46 -88 418 39C882 166 950 571 950 571", "M-100 -509C-100 -509 -32 -104 432 23C896 150 964 555 964 555", "M-86 -525C-86 -525 -18 -120 446 7C910 134 978 539 978 539", "M-72 -541C-72 -541 -4 -136 460 -9C924 118 992 523 992 523", "M-58 -557C-58 -557 10 -152 474 -25C938 102 1006 507 1006 507", "M-44 -573C-44 -573 24 -168 488 -41C952 86 1020 491 1020 491"];

  // Scroll progress bar
  const bar = document.createElement('div'); bar.className = 'scroll-progress'; document.body.prepend(bar);

  // Floating navbar: becomes a glass pill after the hero, hides on scroll down, returns on scroll up
  const header = document.querySelector('header');
  // header is fixed; reserve its natural height so the page never jumps when it turns into the pill
  const setHH = () => { const f = header.classList.contains('is-floating'); header.classList.remove('is-floating');
    document.documentElement.style.setProperty('--hh', header.offsetHeight + 'px'); if (f) header.classList.add('is-floating'); };
  setHH(); addEventListener('resize', setHH);
  const onScroll = () => {
    const y = scrollY, max = document.documentElement.scrollHeight - innerHeight;
    bar.style.setProperty('--p', max > 0 ? (y / max).toFixed(4) : 0);
    header.classList.toggle('is-floating', y > 120);
  };
  addEventListener('scroll', onScroll, {passive: true}); onScroll();

  // Hero background: grid, lamp glow, Aceternity background beams, cursor spotlight
  const hero = document.querySelector('.hero');
  if (hero) {
    const fx = document.createElement('div'); fx.className = 'hero-fx'; fx.setAttribute('aria-hidden', 'true');
    const svgNS = 'http://www.w3.org/2000/svg';
    let svg = `<svg class="hero-beams" viewBox="0 0 696 316" preserveAspectRatio="xMidYMid slice"><defs>
      <radialGradient id="beamBase" cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(352 34) rotate(90) scale(555 1560)">
      <stop offset=".07" stop-color="#d4f462" stop-opacity=".35"/><stop offset=".3" stop-color="#d4f462" stop-opacity=".08"/><stop offset="1" stop-color="#d4f462" stop-opacity="0"/></radialGradient></defs>
      <path class="base" d="${BEAMS.join('')}"/>`;
    BEAMS.forEach((d, i) => {
      if (i % 3) return;
      svg += `<path class="beam" d="${d}" style="--d:${(7 + Math.random() * 7).toFixed(1)}s;--delay:${(Math.random() * 8).toFixed(1)}s"/>`;
    });
    svg += '</svg>';
    fx.innerHTML = '<div class="hero-grid"></div><div class="hero-lamp"></div>' + svg + '<div class="hero-spot"></div>';
    hero.prepend(fx);
    if ('IntersectionObserver' in window) new IntersectionObserver(([e]) => hero.classList.toggle('fx-paused', !e.isIntersecting)).observe(hero);
    if (fine && !reduce) {
      const spot = fx.querySelector('.hero-spot');
      hero.addEventListener('pointermove', e => {
        const r = hero.getBoundingClientRect();
        spot.style.setProperty('--sx', ((e.clientX - r.left) / r.width * 100) + '%');
        spot.style.setProperty('--sy', ((e.clientY - r.top) / r.height * 100) + '%');
      });
    }
  }

  // Name: text-generate effect (letters blur in one by one); screen readers get the plain name
  const h1 = document.querySelector('h1');
  if (h1 && !reduce) {
    h1.setAttribute('aria-label', h1.textContent.replace(/\s+/g, ' ').trim());
    let i = 0;
    const walk = node => [...node.childNodes].forEach(n => {
      if (n.nodeType === 3) {
        const frag = document.createDocumentFragment();
        n.textContent.split(/(\s+)/).forEach(word => {
          if (!word) return;
          if (!word.trim()) { frag.append(word); return; }
          const w = document.createElement('span'); w.className = 'tg-word'; w.setAttribute('aria-hidden', 'true');
          [...word].forEach(ch => {
            const s = document.createElement('span'); s.className = 'tg-char'; s.textContent = ch;
            s.style.setProperty('--i', i++); w.append(s);
          });
          frag.append(w);
        });
        n.replaceWith(frag);
      } else if (n.nodeType === 1 && n.tagName !== 'BR') walk(n);
    });
    walk(h1);
  }

  // Marquee band of skills under the hero (infinite moving cards)
  if (hero) {
    const words = ['Video editing', 'Videography', 'Photography', 'Animation', 'Graphic design', 'AI video', 'AI images', 'Sound design', 'Motion design'];
    const band = document.createElement('div'); band.className = 'marquee'; band.setAttribute('aria-hidden', 'true');
    const one = words.map(w => `<span>${w}</span><i>✦</i>`).join('');
    band.innerHTML = `<div class="marquee-track">${one}${one}</div>`;
    hero.after(band);
  }

  // Section headings: words generate in when scrolled into view
  document.querySelectorAll('.section-heading h2, .about h2, .contact h2').forEach(h => {
    if (reduce) return;
    let i = 0;
    [...h.childNodes].forEach(n => {
      if (n.nodeType !== 3) {
        if (n.nodeType === 1 && n.tagName !== 'BR') {
          const prev = n.previousSibling;  // keep a trailing full stop glued to its word
          if (n.classList.contains('period') && prev && prev.nodeType === 1 && prev.classList.contains('word')) { prev.append(n); return; }
          n.classList.add('word'); n.style.setProperty('--i', i++);
        }
        return;
      }
      const frag = document.createDocumentFragment();
      n.textContent.split(/(\s+)/).forEach(w => {
        if (!w) return;
        if (!w.trim()) { frag.append(w); return; }
        const s = document.createElement('span'); s.className = 'word'; s.textContent = w; s.style.setProperty('--i', i++); frag.append(s);
      });
      n.replaceWith(frag);
    });
    h.classList.add('words');
  });

  // Scroll reveal for blocks and cards (staggered in rows)
  const targets = [...document.querySelectorAll('.section-heading, .project, .job, .about-copy > *, .contact-heading, .contact-bottom, .words')];
  if (!reduce && 'IntersectionObserver' in window) {
    document.querySelectorAll('.projects .project').forEach((p, i) => p.style.setProperty('--rd', (i % 2) * 0.12 + 's'));
    targets.forEach(t => { if (!t.classList.contains('words')) t.classList.add('reveal'); });
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), {rootMargin: '0px 0px 10% 0px', threshold: 0.01});
    targets.forEach(t => io.observe(t));
  }

  // Card spotlight: glow follows the pointer around each project card
  if (fine) document.querySelectorAll('.project').forEach(card => {
    card.addEventListener('pointermove', e => {
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      card.style.setProperty('--my', (e.clientY - r.top) + 'px');
    });
  });

  // 3D card tilt on the design cover
  if (fine && !reduce) document.querySelectorAll('.design-cover').forEach(c => {
    c.addEventListener('pointermove', e => {
      const r = c.getBoundingClientRect(), x = (e.clientX - r.left) / r.width - .5, y = (e.clientY - r.top) / r.height - .5;
      c.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg) translateZ(0)`;
    });
    c.addEventListener('pointerleave', () => { c.style.transform = ''; });
  });

  // Magnetic contact arrow
  const arrow = document.querySelector('.contact-arrow');
  if (arrow && fine && !reduce) {
    const zone = arrow.parentElement;
    zone.addEventListener('pointermove', e => {
      const r = arrow.getBoundingClientRect(), dx = e.clientX - (r.left + r.width / 2), dy = e.clientY - (r.top + r.height / 2);
      const d = Math.hypot(dx, dy);
      arrow.style.transform = d < 220 ? `translate(${dx * .28}px, ${dy * .28}px)` : '';
    });
    zone.addEventListener('pointerleave', () => { arrow.style.transform = ''; });
  }
})();
