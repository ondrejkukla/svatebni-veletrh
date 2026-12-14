const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

// Mobilní menu
const toggle = document.querySelector('.header__toggle');
const menu = document.querySelector('#menu');

const setMenu = (open) => {
  menu.classList.toggle('nav--open', open);
  toggle.setAttribute('aria-expanded', String(open));
};

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

// Program dne: zlatá osa a fotka k bodu, který návštěvník právě čte, vybral nebo má pod myší
const timeline = document.querySelector('.timeline');
const programItems = [...timeline.querySelectorAll('.timeline__item')];
const programPhotos = [...document.querySelectorAll('.program__photo')];
const READING_LINE = 0.62; // výška okna, u které je konec zlaté osy
let scrolledItem = 0;
let selectedItem = 0;
let hoveredItem = null;

const showProgramItem = () => {
  const active = hoveredItem ?? selectedItem;
  programItems.forEach((item, index) => {
    item.classList.toggle('timeline__item--active', index === active);
    item.querySelector('button').setAttribute('aria-pressed', String(index === active));
  });
  // Bod bez vlastní fotky nechá na místě poslední zobrazenou
  if (programPhotos[active]) {
    programPhotos.forEach((photo, index) => photo.classList.toggle('program__photo--active', index === active));
  }
};

const selectProgramItem = (index) => {
  if (selectedItem === index) return;
  selectedItem = index;
  showProgramItem();
};

const updateProgram = () => {
  const line = window.innerHeight * READING_LINE;
  const box = timeline.getBoundingClientRect();
  const progress = Math.min(Math.max((line - box.top) / box.height, 0), 1);
  timeline.style.setProperty('--program-progress', reducedMotion.matches ? '1' : progress.toFixed(3));

  const passed = programItems.filter((item) => item.getBoundingClientRect().top <= line).length;
  const current = Math.max(passed - 1, 0);
  if (current === scrolledItem) return;
  scrolledItem = current;
  // Při ovládání klávesnicí má přednost zaměřený bod
  if (!timeline.querySelector(':focus-visible')) selectProgramItem(current);
};

programItems.forEach((item, index) => {
  const title = item.querySelector('.timeline__title');
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'timeline__button';
  button.append(...title.childNodes);
  title.append(button);

  button.addEventListener('click', () => selectProgramItem(index));
  button.addEventListener('focus', () => {
    if (button.matches(':focus-visible')) selectProgramItem(index);
  });
  item.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'mouse') return;
    hoveredItem = index;
    showProgramItem();
  });
  item.addEventListener('pointerleave', () => {
    if (hoveredItem !== index) return;
    hoveredItem = null;
    showProgramItem();
  });
});
showProgramItem();

// V den akce označit probíhající bod. Čas se bere pražský, ne podle zařízení.
const pragueClock = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Europe/Prague', dateStyle: 'short', timeStyle: 'short' });
const nowLabel = document.createElement('span');
nowLabel.className = 'timeline__now meta';
nowLabel.textContent = 'Právě probíhá';

const updateNow = () => {
  const [date, time] = pragueClock.format(new Date()).split(' ');
  const isOn = date === timeline.dataset.date && time < timeline.dataset.end;
  const running = isOn ? programItems.findLast((item) => item.querySelector('time').dateTime <= time) : undefined;
  if (!running) nowLabel.remove();
  else if (!running.contains(nowLabel)) running.lastElementChild.append(nowLabel);
};

updateNow();
setInterval(updateNow, 30000);

// Úvodní fotka a hlavička při posouvání
const header = document.querySelector('.header');
const headerBar = header.querySelector('.header__bar');
const heroMedia = document.querySelector('.hero__media');
const BLUR_DISTANCE = 0.6; // plné rozostření po odscrollování 60 % výšky fotky
let scrollFrame = 0;

const updateScroll = () => {
  scrollFrame = 0;
  const photo = heroMedia.getBoundingClientRect();
  const progress = Math.min(Math.max(window.scrollY / (photo.height * BLUR_DISTANCE), 0), 1);
  // Otevřené mobilní menu hlavičku prodlouží, proto se pak měří jen její horní řádek
  const edge = menu.classList.contains('nav--open') ? headerBar : header;
  const isPast = photo.bottom <= edge.getBoundingClientRect().bottom;
  heroMedia.style.setProperty('--hero-progress', progress.toFixed(3));
  header.classList.toggle('header--dark', isPast);
  updateProgram();
};

const requestUpdate = () => {
  if (!scrollFrame) scrollFrame = requestAnimationFrame(updateScroll);
};

window.addEventListener('scroll', requestUpdate, { passive: true });
window.addEventListener('resize', requestUpdate);
updateScroll();

// Filtr vystavovatelů: kategorie se čtou z karet v HTML
const ALL = 'Vše';
const filter = document.querySelector('.filter');
const filterStatus = document.querySelector('#filtr-stav');
const vendors = [...document.querySelectorAll('.vendor')];
const categories = [ALL, ...new Set(vendors.map((vendor) => vendor.dataset.category))];

// Karty po změně filtru přejedou ze starého místa na nové, přibylé se objeví
const moveVendors = (change) => {
  if (reducedMotion.matches) {
    change();
    return;
  }
  const before = new Map(vendors.filter((vendor) => !vendor.hidden).map((vendor) => [vendor, vendor.getBoundingClientRect()]));
  vendors.forEach((vendor) => vendor.getAnimations().forEach((animation) => {
    if (animation.id === 'filtr') animation.cancel();
  }));
  change();
  const style = getComputedStyle(document.documentElement);
  const timing = { id: 'filtr', duration: 420, easing: style.getPropertyValue('--ease').trim() };
  vendors.filter((vendor) => !vendor.hidden).forEach((vendor) => {
    const from = before.get(vendor);
    if (!from) {
      vendor.animate([{ opacity: 0, transform: 'scale(0.96)' }, { opacity: 1, transform: 'none' }], timing);
      return;
    }
    const to = vendor.getBoundingClientRect();
    const x = from.left - to.left;
    const y = from.top - to.top;
    if (x || y) vendor.animate([{ transform: `translate(${x}px, ${y}px)` }, { transform: 'none' }], timing);
  });
};

// Představení vystavovatele: myši stačí najet (CSS), dotyk a klávesnice otevírají tlačítkem. Otevřená je nejvýš jedna karta.
const openVendor = (opened) => {
  vendors.forEach((vendor) => {
    vendor.classList.toggle('vendor--open', vendor === opened);
    vendor.querySelector('.vendor__button').setAttribute('aria-expanded', String(vendor === opened));
  });
};

vendors.forEach((vendor, index) => {
  const name = vendor.querySelector('.vendor__name');
  const note = vendor.querySelector('.vendor__note');
  const button = document.createElement('button');
  note.id = `vystavovatel-${index + 1}`;
  button.type = 'button';
  button.className = 'vendor__button';
  button.setAttribute('aria-expanded', 'false');
  button.setAttribute('aria-controls', note.id);
  const label = document.createElement('span');
  label.append(...name.childNodes);
  button.append(label);
  name.append(button);
  button.addEventListener('click', () => openVendor(vendor.classList.contains('vendor--open') ? null : vendor));
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') openVendor(null);
});

categories.forEach((category) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'filter__button';
  const count = document.createElement('span');
  count.className = 'filter__count';
  count.textContent = vendors.filter((vendor) => category === ALL || vendor.dataset.category === category).length;
  button.append(category, ' ', count);
  button.setAttribute('aria-pressed', String(category === ALL));
  button.addEventListener('click', () => {
    filter.querySelectorAll('button').forEach((item) => item.setAttribute('aria-pressed', String(item === button)));
    openVendor(null);
    moveVendors(() => {
      vendors.forEach((vendor) => {
        vendor.hidden = category !== ALL && vendor.dataset.category !== category;
      });
    });
    filterStatus.textContent = `${category}, počet vystavovatelů: ${vendors.filter((vendor) => !vendor.hidden).length}`;
  });
  filter.append(button);
});

// Linky pod nadpisy a monogram na obálce se nakreslí, až přijdou na obrazovku
const coverMark = document.querySelector('.cover__mark');
const drawOnView = [...document.querySelectorAll('.rule'), coverMark];

if (!reducedMotion.matches) {
  // Odkaz <use> nejde animovat po částech, obálka si proto půjčí rozložený monogram z úvodu
  const parts = document.querySelector('.hero__mark');
  coverMark.setAttribute('viewBox', parts.getAttribute('viewBox'));
  coverMark.replaceChildren(...parts.cloneNode(true).childNodes);

  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
      const block = target === coverMark ? 'monogram' : 'rule';
      target.classList.replace(`${block}--waiting`, `${block}--draw`);
      observer.unobserve(target);
    });
  }, { rootMargin: '0px 0px -15% 0px' });

  drawOnView.forEach((element) => {
    element.classList.add(element === coverMark ? 'monogram--waiting' : 'rule--waiting');
    observer.observe(element);
  });
}

// Formulář checklistu
const form = document.querySelector('.form');
const input = form.querySelector('.form__input');
const submit = form.querySelector('button');
const formStatus = form.querySelector('.form__status');
const CONTACT = 'info@svatebniveletrh-ricany.cz';

form.noValidate = true; // vlastní české hlášky místo hlášek prohlížeče

const showStatus = (text, type) => {
  formStatus.textContent = text;
  formStatus.className = `form__status form__status--${type}`;
};

const emailError = (value) => {
  if (!value) return 'Vyplňte prosím e-mail.';
  if (!value.includes('@')) return 'E-mailu chybí zavináč. Zkontrolujte prosím adresu.';
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(value)) return 'Adresa není úplná. Správný tvar je například jana@seznam.cz.';
  return '';
};

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const error = emailError(input.value.trim());
  if (error) {
    input.setAttribute('aria-invalid', 'true');
    showStatus(error, 'error');
    input.focus();
    return;
  }
  input.removeAttribute('aria-invalid');

  // Bez napojené služby neslibovat odeslání
  if (!form.dataset.endpoint) {
    showStatus(`Odesílání zatím připravujeme. O checklist nám prosím napište na ${CONTACT}.`, 'info');
    return;
  }

  submit.disabled = true;
  showStatus('Odesíláme…', 'info');
  try {
    const response = await fetch(form.dataset.endpoint, { method: 'POST', body: new FormData(form) });
    if (!response.ok) throw new Error(String(response.status));
    form.reset();
    showStatus('Hotovo. Checklist vám pošleme e-mailem.', 'success');
  } catch {
    showStatus(`Odeslání se nepovedlo. Zkuste to prosím znovu, nebo napište na ${CONTACT}.`, 'error');
  } finally {
    submit.disabled = false;
  }
});
