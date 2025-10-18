document.addEventListener('DOMContentLoaded', () => {
  // استبدال أيقونات feather
  if (window.feather && typeof feather.replace === 'function') {
    feather.replace();
  }

  // زر قائمة الجوال + أنميشن فتح/إغلاق
  const menuBtn = document.getElementById('mobile-menu-button');
  const mobileMenu = document.getElementById('mobile-menu');

  const openMenu = () => {
    if (!mobileMenu) return;
    mobileMenu.classList.remove('hidden');
    mobileMenu.classList.add('open');
    mobileMenu.setAttribute('aria-hidden', 'false');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'true');
    // انسيابية الارتفاع
    mobileMenu.style.maxHeight = mobileMenu.scrollHeight + 'px';
    // أنيميشن روابط متتالية
    mobileMenu.querySelectorAll('a').forEach((a, i) => {
      a.style.opacity = '0';
      a.style.transform = 'translateX(12px)';
      setTimeout(() => {
        a.style.transition = 'opacity .25s ease, transform .25s ease';
        a.style.opacity = '1';
        a.style.transform = 'translateX(0)';
      }, i * 60);
    });
  };

  const closeMenu = () => {
    if (!mobileMenu) return;
    mobileMenu.style.maxHeight = null;
    mobileMenu.classList.add('hidden');
    mobileMenu.classList.remove('open');
    mobileMenu.setAttribute('aria-hidden', 'true');
    if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
  };

  if (menuBtn && mobileMenu) {
    menuBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      if (mobileMenu.classList.contains('hidden')) openMenu();
      else closeMenu();
    });

    // اغلاق عند الضغط على أي رابط داخل القائمة
    mobileMenu.querySelectorAll('a').forEach((link) =>
      link.addEventListener('click', () => {
        closeMenu();
      })
    );

    // اغلاق عند الضغط خارج القائمة
    document.addEventListener('click', (e) => {
      if (
        mobileMenu &&
        !mobileMenu.classList.contains('hidden') &&
        !mobileMenu.contains(e.target) &&
        e.target !== menuBtn
      ) {
        closeMenu();
      }
    });

    // اغلاق بالـ Escape
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  }

  // تبديل الأسعار (شهري / سنوي)
  const pricingToggle = document.getElementById('pricing-toggle');
  if (pricingToggle) {
    const priceEls = document.querySelectorAll('[data-monthly][data-yearly]');
    const updatePrices = () => {
      const yearly = pricingToggle.checked;
      priceEls.forEach((el) => {
        el.textContent = yearly ? el.getAttribute('data-yearly') : el.getAttribute('data-monthly');
      });
    };
    pricingToggle.addEventListener('change', updatePrices);
    updatePrices();
  }

  // تمرير سلس وزرّات CTA
  document.querySelectorAll('a').forEach((a) => {
    const txt = a.textContent.trim();
    if (txt === 'اختر الخطة' || txt === 'ابدأ الآن') {
      a.addEventListener('click', (e) => {
        e.preventDefault();
        const target = document.querySelector('main');
        if (target) target.scrollIntoView({ behavior: 'smooth' });
      });
    }
    // تأثير قصير عند النقر على روابط النافبار
    a.addEventListener('click', () => {
      a.classList.add('clicked');
      setTimeout(() => a.classList.remove('clicked'), 220);
    });
  });
});