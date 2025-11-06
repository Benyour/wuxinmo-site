(function () {
  const $ = (sel) => document.querySelector(sel);

  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => {
      const isOpen = navLinks.classList.toggle('open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    // Close menu on link click (mobile)
    navLinks.addEventListener('click', (e) => {
      const target = e.target;
      if (target.tagName === 'A' && navLinks.classList.contains('open')) {
        navLinks.classList.remove('open');
        navToggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Smooth scroll for internal links
  document.addEventListener('click', (e) => {
    const target = e.target;
    if (target.tagName === 'A' && target.getAttribute('href')?.startsWith('#')) {
      const id = target.getAttribute('href');
      const el = id ? document.querySelector(id) : null;
      if (el) {
        e.preventDefault();
        const y = el.getBoundingClientRect().top + window.scrollY - 70;
        window.scrollTo({ top: y, behavior: 'smooth' });
      }
    }
  });

  // Theme toggle with persistence
  const root = document.documentElement;
  const themeToggle = $('#themeToggle');
  const THEME_KEY = 'wuxinmo_theme';

  const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
  const savedTheme = localStorage.getItem(THEME_KEY);
  const initialTheme = savedTheme || (prefersDark ? 'dark' : 'light');
  if (initialTheme === 'light') {
    root.setAttribute('data-theme', 'light');
  }

  if (themeToggle) {
    themeToggle.addEventListener('click', () => {
      const isLight = root.getAttribute('data-theme') === 'light';
      if (isLight) {
        root.removeAttribute('data-theme');
        localStorage.setItem(THEME_KEY, 'dark');
      } else {
        root.setAttribute('data-theme', 'light');
        localStorage.setItem(THEME_KEY, 'light');
      }
    });
  }

  // Dynamic year
  const year = $('#year');
  if (year) year.textContent = String(new Date().getFullYear());

  // Copy WeChat ID
  const copyBtn = $('#copyWechat');
  const wechatText = $('#wechatText');
  if (copyBtn && wechatText) {
    copyBtn.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(wechatText.textContent || '');
        copyBtn.textContent = '已复制';
        setTimeout(() => (copyBtn.textContent = '复制微信ID'), 1500);
      } catch (_) {
        // ignore
      }
    });
  }

  // Language toggle (basic)
  const LANG_KEY = 'wuxinmo_lang';
  const langToggle = $('#langToggle');
  const setLang = (lang) => {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    localStorage.setItem(LANG_KEY, document.documentElement.lang);
    // Optional: minimal text swap for key UI labels
    const isEn = document.documentElement.lang === 'en';
    const nav = document.querySelector('.nav-links');
    if (nav) {
      const links = nav.querySelectorAll('a');
      if (links[0]) links[0].textContent = isEn ? 'About' : '关于我们';
      if (links[1]) links[1].textContent = isEn ? 'Services' : '服务';
      if (links[2]) links[2].textContent = isEn ? 'Capabilities' : '能力';
      if (links[3]) links[3].textContent = isEn ? 'Cases' : '案例';
      if (links[4]) links[4].textContent = isEn ? 'Careers' : '加入我们';
      if (links[5]) links[5].textContent = isEn ? 'Contact' : '联系我们';
    }
    const heroH1 = document.querySelector('.hero h1');
    if (heroH1) heroH1.textContent = isEn ? 'Centerless Grinding in Dongguan' : '东莞无心磨零件加工';
    const ctas = document.querySelectorAll('.hero-cta a');
    if (ctas[0]) ctas[0].textContent = isEn ? 'Get Quote' : '获取报价';
    if (ctas[1]) ctas[1].textContent = isEn ? 'See Capabilities' : '了解能力';
  };
  const savedLang = localStorage.getItem(LANG_KEY);
  if (savedLang) setLang(savedLang);
  if (langToggle) {
    langToggle.addEventListener('click', () => {
      const next = document.documentElement.lang === 'en' ? 'zh-CN' : 'en';
      setLang(next);
    });
  }

  // Analytics: GA4 and Baidu Tongji (load only if IDs provided in meta)
  const gaMeta = document.querySelector('meta[name="ga-measurement-id"]');
  const baiduMeta = document.querySelector('meta[name="baidu-site-id"]');
  const gaId = gaMeta && gaMeta.getAttribute('content');
  const baiduId = baiduMeta && baiduMeta.getAttribute('content');
  if (gaId) {
    const s = document.createElement('script');
    s.async = true;
    s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(gaId)}`;
    document.head.appendChild(s);
    window.dataLayer = window.dataLayer || [];
    function gtag(){window.dataLayer.push(arguments);} // eslint-disable-line
    gtag('js', new Date());
    gtag('config', gaId);
  }
  if (baiduId) {
    const s = document.createElement('script');
    s.src = `https://hm.baidu.com/hm.js?${encodeURIComponent(baiduId)}`;
    const first = document.getElementsByTagName('script')[0];
    first.parentNode.insertBefore(s, first);
  }

  // Show success notice after form submission redirect
  const params = new URLSearchParams(window.location.search);
  if (params.get('success') === '1') {
    const container = document.querySelector('#contact .container');
    if (container) {
      const div = document.createElement('div');
      div.className = 'notice';
      div.textContent = '提交成功，我们将尽快与您联系！';
      container.insertBefore(div, container.firstChild);
    }
  }
})();


