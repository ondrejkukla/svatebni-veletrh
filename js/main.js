// Drobná vylepšení stránky. Bez JavaScriptu web funguje také:
// menu se dá zavřít tlačítkem a formulář použije validaci prohlížeče.

// Menu na mobilu: po kliknutí na odkaz se popover zavře, aby nezakrýval cílovou sekci
const menu = document.querySelector('.menu');

if (menu) {
  menu.addEventListener('click', (udalost) => {
    if (udalost.target.closest('.menu__odkaz') && menu.matches(':popover-open')) {
      menu.hidePopover();
    }
  });
}

// Formulář s checklistem: české chybové hlášky pod polem
const formular = document.querySelector('.formular');

if (formular) {
  const email = formular.querySelector('.pole__vstup');
  const chyba = formular.querySelector('.pole__chyba');
  const stav = formular.querySelector('.formular__stav');

  formular.noValidate = true;

  const zkontrolujEmail = () => {
    const hodnota = email.value.trim();
    let zprava = '';

    if (hodnota === '') {
      zprava = 'Vyplňte prosím e-mail, na který checklist pošleme.';
    } else if (!hodnota.includes('@')) {
      zprava = 'E-mailu chybí zavináč. Zkontrolujte prosím adresu.';
    } else if (email.validity.typeMismatch) {
      zprava = 'Tohle nevypadá jako e-mail. Zkontrolujte prosím adresu, třeba jana@seznam.cz.';
    }

    chyba.textContent = zprava;
    email.setAttribute('aria-invalid', zprava ? 'true' : 'false');
    return zprava === '';
  };

  // Po první chybě kontrolujeme průběžně, aby hláška zmizela hned po opravě
  email.addEventListener('input', () => {
    if (email.getAttribute('aria-invalid') === 'true') {
      zkontrolujEmail();
    }
  });

  formular.addEventListener('submit', (udalost) => {
    stav.textContent = '';

    if (!zkontrolujEmail()) {
      udalost.preventDefault();
      email.focus();
      return;
    }

    // DOPLNIT: po nastavení action na skript webhostingu změňte data-napojeno na "ano"
    if (formular.dataset.napojeno !== 'ano') {
      udalost.preventDefault();
      stav.textContent = 'Formulář zatím není napojený na odesílání. Napište nám prosím na info@svatebniveletrh-ricany.cz.';
    }
  });
}
