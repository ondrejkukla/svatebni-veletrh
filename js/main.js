const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const rootStyle = getComputedStyle(document.documentElement);
const EASING = rootStyle.getPropertyValue('--ease').trim();
const DURATION_MEDIUM = parseFloat(rootStyle.getPropertyValue('--duration-medium'));
const DURATION_SLOW = parseFloat(rootStyle.getPropertyValue('--duration-slow'));

// Mobilní menu: rozbalí se a zabalí plynule (animuje se výška)
const toggle = document.querySelector('.header__toggle');
const menu = document.querySelector('#menu');
let menuAnimation = null;

const setMenu = (open) => {
  if (open === (toggle.getAttribute('aria-expanded') === 'true')) return;
  toggle.setAttribute('aria-expanded', String(open));
  const startHeight = menu.classList.contains('nav--open') ? menu.offsetHeight : 0;
  menuAnimation?.cancel();
  menu.classList.add('nav--open');
  if (reducedMotion.matches) {
    menu.classList.toggle('nav--open', open);
    return;
  }
  const endHeight = open ? menu.offsetHeight : 0;
  menu.style.overflow = 'hidden';
  menuAnimation = menu.animate({ height: [`${startHeight}px`, `${endHeight}px`] }, { duration: DURATION_MEDIUM, easing: EASING });
  menuAnimation.onfinish = () => {
    menuAnimation = null;
    menu.style.overflow = '';
    if (!open) menu.classList.remove('nav--open');
  };
};

toggle.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
menu.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});
// Menu překrývá obsah, proto ho zavře i klepnutí mimo hlavičku
document.addEventListener('click', (event) => {
  if (toggle.getAttribute('aria-expanded') === 'true' && !event.target.closest('.header')) setMenu(false);
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});

// Plynulé rolování k odkazům uvnitř stránky. Vlastní animace, protože Firefox
// plynulé posouvání podle svého nastavení vypíná. Cíl se přepočítává každý snímek,
// takže sedí i tehdy, když se mezitím zavírá menu a stránka se posune.
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
let anchorFrame = 0;

const scrollToTarget = (target) => {
  cancelAnimationFrame(anchorFrame);
  const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
  const targetY = () => target.getBoundingClientRect().top + window.scrollY - offset;
  const startY = window.scrollY;
  const duration = Math.min(Math.max(Math.abs(targetY() - startY) * 0.4, DURATION_SLOW), DURATION_SLOW * 2);
  const startTime = performance.now();

  const step = (now) => {
    const progress = Math.min((now - startTime) / duration, 1);
    window.scrollTo({ top: startY + (targetY() - startY) * easeInOut(progress), behavior: 'instant' });
    if (progress < 1) anchorFrame = requestAnimationFrame(step);
  };
  anchorFrame = requestAnimationFrame(step);
};

document.addEventListener('click', (event) => {
  const link = event.target.closest('a[href^="#"]');
  if (!link || reducedMotion.matches || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey) return;
  const target = document.getElementById(decodeURIComponent(link.hash.slice(1)));
  if (!target) return;
  event.preventDefault();
  history.pushState(null, '', link.hash);
  scrollToTarget(target);
  // Fokus jako při běžném skoku na kotvu (např. „Přeskočit na obsah“), bez dalšího posunu
  if (target.tabIndex >= 0 || target.hasAttribute('tabindex')) target.focus({ preventScroll: true });
});
// Kolečko nebo dotyk během animace ji přeruší, aby rolování nebojovalo s uživatelem
['wheel', 'touchstart', 'keydown'].forEach((type) => window.addEventListener(type, () => cancelAnimationFrame(anchorFrame), { passive: true }));

// Program dne: zlatá osa se kreslí podle posunu stránky
const timeline = document.querySelector('.timeline');
const programItems = [...timeline.querySelectorAll('.timeline__item')];
const READING_LINE = 0.62; // výška okna, u které je konec zlaté osy

const updateProgram = () => {
  const line = window.innerHeight * READING_LINE;
  const box = timeline.getBoundingClientRect();
  const progress = Math.min(Math.max((line - box.top) / box.height, 0), 1);
  timeline.style.setProperty('--program-progress', reducedMotion.matches ? '1' : progress.toFixed(3));
};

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

// Lístky do tomboly: počet, celková cena a předvyplněný e-mail s objednávkou
const quantity = document.querySelector('.quantity');
if (quantity) {
  const countInput = quantity.querySelector('.quantity__input');
  const sum = quantity.querySelector('.quantity__sum');
  const order = document.querySelector('.quantity__order');
  const [stepDown, stepUp] = quantity.querySelectorAll('.quantity__step');
  const price = Number(quantity.dataset.price);
  const min = Number(countInput.min);
  const max = Number(countInput.max);
  const orderBase = order.href.split('&')[0];
  const priceFormat = new Intl.NumberFormat('cs-CZ');
  const ticketWord = (n) => (n === 1 ? 'lístek' : n >= 2 && n <= 4 ? 'lístky' : 'lístků');

  const updateQuantity = (value) => {
    const count = Math.min(Math.max(Math.round(Number(value)) || min, min), max);
    countInput.value = String(count);
    const total = `${priceFormat.format(count * price)}\u00a0Kč`;
    sum.textContent = total;
    stepDown.disabled = count <= min;
    stepUp.disabled = count >= max;
    const body = `Dobrý den,\n\nobjednávám ${count} ${ticketWord(count)} do tomboly (celkem ${total}).\n\nJméno:\nTelefon:\n`;
    order.href = `${orderBase}&body=${encodeURIComponent(body)}`;
  };

  [stepDown, stepUp].forEach((button) => {
    button.addEventListener('click', () => updateQuantity(Number(countInput.value) + Number(button.dataset.step)));
  });
  // Při psaní přepočítat průběžně, opravit až po opuštění pole (aby šlo smazat a napsat jiné číslo)
  countInput.addEventListener('input', () => {
    if (countInput.value !== '') updateQuantity(countInput.value);
  });
  countInput.addEventListener('change', () => updateQuantity(countInput.value));
  updateQuantity(countInput.value);
}

// Úvodní fotka a hlavička při posouvání
const header = document.querySelector('.header');
const heroMedia = document.querySelector('.hero__media');
const BLUR_DISTANCE = 0.6; // plné rozostření po odscrollování 60 % výšky fotky
let scrollFrame = 0;

const updateScroll = () => {
  scrollFrame = 0;
  const photo = heroMedia.getBoundingClientRect();
  const progress = Math.min(Math.max(window.scrollY / (photo.height * BLUR_DISTANCE), 0), 1);
  const isPast = photo.bottom <= header.getBoundingClientRect().bottom;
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

// Linky pod nadpisy a myrta na obálce se nakreslí, až přijdou na obrazovku
const coverMark = document.querySelector('.cover__mark');
const drawOnView = [...document.querySelectorAll('.rule'), coverMark];

if (!reducedMotion.matches) {
  // Odkaz <use> nejde animovat po částech, obálka si proto půjčí rozloženou myrtu z úvodu
  const parts = document.querySelector('.hero__mark');
  coverMark.setAttribute('viewBox', parts.getAttribute('viewBox'));
  coverMark.replaceChildren(...parts.cloneNode(true).childNodes);

  const observer = new IntersectionObserver((entries) => {
    entries.filter((entry) => entry.isIntersecting).forEach(({ target }) => {
      const block = target === coverMark ? 'myrta' : 'rule';
      target.classList.replace(`${block}--waiting`, `${block}--draw`);
      observer.unobserve(target);
    });
  }, { rootMargin: '0px 0px -15% 0px' });

  drawOnView.forEach((element) => {
    element.classList.add(element === coverMark ? 'myrta--waiting' : 'rule--waiting');
    observer.observe(element);
  });
}

// Časté dotazy: odpověď se plynule rozbalí i zabalí (animuje se výška celé položky).
// Při omezeném pohybu se otevře a zavře hned, jak to dělá prohlížeč.
document.querySelectorAll('.faq__item').forEach((item) => {
  const question = item.querySelector('.faq__question');
  let animation = null;

  question.addEventListener('click', (event) => {
    if (reducedMotion.matches) return;
    event.preventDefault();

    const closing = item.open && !item.classList.contains('faq__item--closing');
    const startHeight = item.offsetHeight; // i uprostřed rozběhnuté animace
    animation?.cancel();
    item.classList.toggle('faq__item--closing', closing);
    item.open = true;

    const border = item.offsetHeight - item.clientHeight;
    const endHeight = closing ? question.offsetHeight + border : item.offsetHeight;
    item.style.overflow = 'hidden';
    animation = item.animate({ height: [`${startHeight}px`, `${endHeight}px`] }, { duration: DURATION_SLOW, easing: EASING });
    animation.onfinish = () => {
      animation = null;
      item.style.overflow = '';
      if (closing) {
        item.open = false;
        item.classList.remove('faq__item--closing');
      }
    };
  });
});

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
