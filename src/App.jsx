import { useEffect, useState } from 'react';

const skillGroups = [
  {
    label: 'Frontend',
    note: 'Основной стек',
    skills: ['React', 'TypeScript', 'JavaScript ES6+', 'Next.js', 'Vue.js', 'HTML5', 'CSS3', 'SCSS', 'Less', 'Lexical'],
    featured: true,
  },
  {
    label: 'Архитектура и состояние',
    note: 'Структура приложений',
    skills: ['Feature-Sliced Design', 'Redux', 'Zustand', 'Polymer.js'],
  },
  {
    label: 'Тестирование и инструменты',
    note: 'Качество и delivery',
    skills: ['Jest', 'Cypress', 'Webpack', 'Git', 'Figma', 'Weblate'],
  },
  {
    label: 'Дополнительно',
    note: 'Смежная экспертиза',
    skills: ['Node.js', 'Python 3.8', 'SQL', 'REST API', 'Docker', 'CI/CD'],
  },
];

const approach = [
  'Code review и командная разработка',
  'Декомпозиция задач и планирование спринтов',
  'Research новых фичей',
  'HLD / LLD документация',
  'Agile · Scrum · Kanban',
];

function Icon({ name, size = 18 }) {
  const common = {
    width: size,
    height: size,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.8,
    strokeLinecap: 'round',
    strokeLinejoin: 'round',
    'aria-hidden': true,
  };
  const paths = {
    sun: <><circle cx="12" cy="12" r="4" /><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" /></>,
    moon: <path d="M20.7 13.2A8.7 8.7 0 0 1 10.8 3.3 8.8 8.8 0 1 0 20.7 13.2Z" />,
    arrow: <><path d="M7 17 17 7M7 7h10v10" /></>,
    mail: <><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></>,
    send: <><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></>,
    phone: <path d="M5 3h3l2 5-2 2a16 16 0 0 0 6 6l2-2 5 2v3a2 2 0 0 1-2 2C10 21 3 14 3 5a2 2 0 0 1 2-2Z" />,
    pin: <><path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="2.5" /></>,
    download: <><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8Z" /><path d="M14 2v6h6" /><path d="M12 11v6m-3-3 3 3 3-3" /></>,
    check: <path d="m5 12 4 4L19 6" />,
    code: <><path d="m8 8-4 4 4 4m8-8 4 4-4 4m-3-11-2 14" /></>,
    clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
    graduation: <><path d="m2 10 10-5 10 5-10 5Z" /><path d="M6 12v5c4 3 8 3 12 0v-5M22 10v6" /></>,
    globe: <><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a15 15 0 0 1 0 18M12 3a15 15 0 0 0 0 18" /></>,
    spark: <><path d="m12 3 1.6 6.4L20 11l-6.4 1.6L12 19l-1.6-6.4L4 11l6.4-1.6L12 3Z" /><path d="m19 16 .7 2.3L22 19l-2.3.7L19 22l-.7-2.3L16 19l2.3-.7L19 16Z" /></>,
  };
  return <svg {...common}>{paths[name] || paths.code}</svg>;
}

function ThemeToggle({ theme, onToggle }) {
  const nextTheme = theme === 'dark' ? 'светлую' : 'тёмную';
  return (
    <button className="theme-toggle" type="button" onClick={onToggle} aria-label={`Включить ${nextTheme} тему`} title={`Включить ${nextTheme} тему`}>
      <Icon name={theme === 'dark' ? 'sun' : 'moon'} size={17} />
      <span>{theme === 'dark' ? 'Светлая тема' : 'Тёмная тема'}</span>
    </button>
  );
}

function SectionHeading({ eyebrow, title, aside }) {
  return (
    <div className="section-heading">
      <div>
        <div className="eyebrow">{eyebrow}</div>
        <h2>{title}</h2>
      </div>
      {aside && <div className="section-aside">{aside}</div>}
    </div>
  );
}

function TagList({ items, accent = false }) {
  return <div className="tag-list">{items.map((item) => <span className={`tag${accent ? ' tag-accent' : ''}`} key={item}>{item}</span>)}</div>;
}

function Project({ title, subtitle, items, label }) {
  return (
    <article className="project-card">
      <div className="project-topline">
        <span className="project-label">{label}</span>
        <span className="project-mark"><Icon name="arrow" size={14} /></span>
      </div>
      <h4>{title}</h4>
      <p className="project-subtitle">{subtitle}</p>
      <ul className="feature-list">
        {items.map((item) => <li key={item}><span className="list-check"><Icon name="check" size={13} /></span><span>{item}</span></li>)}
      </ul>
    </article>
  );
}

function ExperienceCard({ company, role, period, duration, description, children, compact = false }) {
  return (
    <article className={`experience-card${compact ? ' experience-compact' : ''}`}>
      <div className="experience-marker"><span /></div>
      <div className="experience-content">
        <div className="experience-header">
          <div>
            <h3>{company}</h3>
            <div className="experience-role">{role}</div>
          </div>
          <div className="experience-period">
            <span>{period}</span>
            {duration && <small>{duration}</small>}
          </div>
        </div>
        {description && <p className="experience-description">{description}</p>}
        {children}
      </div>
    </article>
  );
}

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      const saved = localStorage.getItem('cv-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    } catch {
      // Local storage can be unavailable in restricted browser contexts.
    }
    return window.matchMedia?.('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
  });

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem('cv-theme', theme);
    } catch {
      // Theme still works for the current session without local storage.
    }
  }, [theme]);

  useEffect(() => {
    let pendingTargetId = null;
    let settleTimer = null;
    let highlightTimer = null;
    let highlightedElement = null;

    const flashTarget = () => {
      if (!pendingTargetId) return;
      window.clearTimeout(settleTimer);

      const target = document.getElementById(pendingTargetId);
      pendingTargetId = null;
      if (!target?.classList.contains('anchor-target')) return;

      if (highlightedElement) highlightedElement.classList.remove('anchor-highlight');
      window.clearTimeout(highlightTimer);
      target.classList.remove('anchor-highlight');
      void target.offsetWidth;
      target.classList.add('anchor-highlight');
      highlightedElement = target;
      highlightTimer = window.setTimeout(() => {
        target.classList.remove('anchor-highlight');
        if (highlightedElement === target) highlightedElement = null;
      }, 1200);
    };

    const scheduleHighlight = () => {
      if (!pendingTargetId) return;
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(flashTarget, 180);
    };

    const handleAnchorClick = (event) => {
      const anchor = event.target instanceof Element
        ? event.target.closest('a[href^="#"]')
        : null;
      const rawId = anchor?.getAttribute('href')?.slice(1);
      if (!rawId) return;

      try {
        pendingTargetId = decodeURIComponent(rawId);
      } catch {
        pendingTargetId = rawId;
      }
      scheduleHighlight();
    };

    const handleHashChange = () => {
      const rawId = window.location.hash.slice(1);
      if (!rawId) return;
      try {
        pendingTargetId = decodeURIComponent(rawId);
      } catch {
        pendingTargetId = rawId;
      }
      scheduleHighlight();
    };

    document.addEventListener('click', handleAnchorClick);
    window.addEventListener('scroll', scheduleHighlight, { passive: true });
    window.addEventListener('scrollend', flashTarget);
    window.addEventListener('hashchange', handleHashChange);

    if (window.location.hash) {
      handleHashChange();
    }

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.removeEventListener('scroll', scheduleHighlight);
      window.removeEventListener('scrollend', flashTarget);
      window.removeEventListener('hashchange', handleHashChange);
      window.clearTimeout(settleTimer);
      window.clearTimeout(highlightTimer);
      if (highlightedElement) highlightedElement.classList.remove('anchor-highlight');
    };
  }, []);

  const toggleTheme = () => setTheme((current) => current === 'dark' ? 'light' : 'dark');
  const printPage = () => window.print();

  return (
    <div className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#top" aria-label="Наверх">
          <span className="brand-mark">AE<span>.</span></span>
          <span className="brand-label">PORTFOLIO <i>/</i> 2026</span>
        </a>
        <nav className="top-nav" aria-label="Основная навигация">
          <a href="#experience">Опыт</a>
          <a href="#stack">Стек</a>
          <a href="#about">Обо мне</a>
          <a href="#contact">Контакты</a>
        </nav>
        <div className="top-actions">
          <button className="print-button" type="button" onClick={printPage} title="Сохранить страницу в PDF" aria-label="Сохранить резюме в PDF">
            <Icon name="download" size={16} /><span>PDF</span>
          </button>
          <ThemeToggle theme={theme} onToggle={toggleTheme} />
        </div>
      </header>

      <main id="top">
        <section className="hero section-wrap">
          <div className="hero-copy">
            <div className="availability"><span className="availability-dot" /> FRONTEND ENGINEER <span className="availability-divider">/</span> MIDDLE+ · SENIOR</div>
            <h1>Александр<br /><span>Евменов</span></h1>
            <p className="hero-lead">Разрабатываю сложные веб-интерфейсы на <strong>React</strong> и <strong>TypeScript</strong> — от архитектуры и новых модулей до развития зрелых продуктовых систем.</p>
            <div className="hero-actions">
              <a className="button-primary" href="mailto:i@evmenof.ru">Обсудить сотрудничество <Icon name="arrow" size={16} /></a>
              <a className="button-secondary" href="#experience">Смотреть опыт <span>↓</span></a>
            </div>
            <div className="hero-meta">
              <span><Icon name="pin" size={15} /> Москва</span>
              <span><Icon name="globe" size={15} /> Удалённо · гибрид · офис</span>
            </div>
          </div>

          <aside className="hero-panel">
            <div className="panel-head"><span>PROFILE SNAPSHOT</span><span className="panel-live"><i /> ACTIVE</span></div>
            <div className="avatar-block">
              <div className="avatar-monogram">AE<span>.</span></div>
              <div className="avatar-copy"><strong>Frontend Developer</strong><span>React ecosystem</span></div>
            </div>
            <div className="panel-divider" />
            <div className="companies-block">
              <div className="companies-heading"><span>COMPANIES</span><small>ПРОФЕССИОНАЛЬНЫЙ ОПЫТ</small></div>
              <div className="companies-list">
                <span className="company-chip company-ozon">OZON</span>
                <span className="company-chip company-myoffice">MyOffice</span>
                <span className="company-chip company-roistat">Roistat</span>
              </div>
            </div>
            <div className="panel-foot"><span>FOCUS</span><TagList items={['React', 'TypeScript', 'FSD']} accent /></div>
            <div className="panel-corner">01 / 04</div>
          </aside>
        </section>

        <section className="intro-strip section-wrap">
          <div className="intro-label"><Icon name="spark" size={16} /> КОРОТКО ОБО МНЕ</div>
          <p>6+ лет в коммерческой разработке. Работал над продуктами <strong>МойОфис, Mailion и Ozon</strong>. Создаю функциональность с нуля, проектирую архитектуру, улучшаю legacy и помогаю команде доводить решения до production.</p>
        </section>

        <section className="content-layout section-wrap">
          <div className="main-column anchor-target" id="experience">
            <SectionHeading eyebrow="01 / PROFESSIONAL EXPERIENCE" title="Опыт работы" aside="2019 — 2025" />

            <div className="timeline">
              <ExperienceCard
                company="Новые облачные технологии · МойОфис"
                role="Frontend-разработчик"
                period="Апр 2021 — Дек 2025"
                duration="4 года 9 месяцев"
                description="Работал в двух продуктовых направлениях — МойОфис и Mailion, корпоративном почтовом клиенте. Разработка новых возможностей, рефакторинг, code review и планирование спринтов."
              >
                <div className="stack-line"><span>STACK</span> React · TypeScript · Redux · Zustand · SCSS · FSD · Webpack · Polymer.js</div>
                <div className="projects-grid">
                  <Project
                    label="BUILT FROM SCRATCH"
                    title="МойОфис — модуль «Контакты»"
                    subtitle="React · Redux · TypeScript · FSD"
                    items={[
                      'Реализовал корпоративные и личные группы контактов, список с пагинацией, фильтрацией и поиском.',
                      'Создал карточки контактов с редактированием и добавлением записей; добавил Drag & Drop для групп.',
                      'Связал Контакты с Почтой и Календарём: создание письма или события прямо из карточки.',
                      'Провёл рефакторинг на TypeScript и архитектуру Feature-Sliced Design.',
                    ]}
                  />
                  <Project
                    label="PRODUCT DEVELOPMENT"
                    title="Mailion — корпоративная почта"
                    subtitle="React · TypeScript · Zustand · Lexical"
                    items={[
                      'Реализовал отображение HTML-писем внешних отправителей: ShadowRoot, загрузка внешних стилей и санитайзинг контента.',
                      'Обновил списки писем для трёх режимов отображения, сниппеты, диалоги и быстрые действия.',
                      'Доработал редактор Lexical: цитирование, списки и редактирование стилизованного текста.',
                      'Улучшал качество локализации и исправлял ошибки через Weblate.',
                    ]}
                  />
                  <Project
                    label="FEATURE ENHANCEMENTS"
                    title="МойОфис — модуль «Почта»"
                    subtitle="React · TypeScript"
                    items={[
                      'Добавил создание контакта непосредственно из письма.',
                      'Реализовал создание нового письма в отдельном окне.',
                      'Подключил поддержку внешних и внутренних почтовых ящиков.',
                    ]}
                  />
                  <Project
                    label="LEGACY SUPPORT"
                    title="Mailion Legacy"
                    subtitle="Polymer.js"
                    items={[
                      'Поддерживал и стабилизировал legacy-клиент.',
                      'Приоритетно устранял дефекты от minor до blocker в нескольких релизах подряд для ключевых корпоративных заказчиков.',
                    ]}
                  />
                </div>
              </ExperienceCard>

              <ExperienceCard
                company="Roistat"
                role="Frontend-разработчик"
                period="Фев 2021 — Мар 2021"
                duration="2 месяца"
                description="Доработка Vue-компонентов сервиса управления персоналом и задачами."
                compact
              >
                <ul className="simple-list">
                  <li>Добавил сортировки задач по срочности, истории попадания в планы и ручному порядку.</li>
                  <li>Улучшил редактор задач: попапы, иконки, необязательные поля и анимации прокрутки.</li>
                  <li>Создал компонент отображения участников рабочих досок по уровням доступа.</li>
                  <li><strong>30+ дополнительных</strong> небольших улучшений и исправлений.</li>
                </ul>
                <div className="stack-line"><span>STACK</span> Vue.js · JavaScript · CSS</div>
              </ExperienceCard>

              <ExperienceCard
                company="OZON"
                role="Младший разработчик информационных систем"
                period="Дек 2019 — Дек 2020"
                duration="1 год 1 месяц"
                description="Команда внутренних инструментов — системы мониторинга цен и конкурентной разведки. Работал как с frontend-интерфейсами, так и с Python-парсерами."
                compact
              >
                <div className="ozon-highlights">
                  <div className="ozon-highlight"><strong>80</strong><span>парсеров конкурентов разработал и модернизировал — около трети репозитория.</span></div>
                  <div className="ozon-highlight"><strong>№ 2</strong><span>по объёму вклада в репозиторий среди команды.</span></div>
                </div>
                <ul className="simple-list">
                  <li>Провёл рефакторинг панели администратора на React; добавил управление ценами и блокировками конкурентов.</li>
                  <li>Реализовал ProtectedRoute с ролями и проверкой прав доступа.</li>
                  <li>Перенёс внутренний Chrome-плагин на React, оптимизировал размер без потери функциональности.</li>
                  <li>Улучшил полноту и точность данных; участвовал в дежурствах поддержки production-системы.</li>
                </ul>
                <div className="stack-line"><span>STACK</span> React · JavaScript ES6+ · Python 3.8 · SQL · HTML5 · Less · Git</div>
              </ExperienceCard>
            </div>
          </div>

          <aside className="side-column">
            <section className="side-card skills-card anchor-target" id="stack">
              <SectionHeading eyebrow="02 / TOOLKIT" title="Технический стек" />
              <div className="skill-groups">
                {skillGroups.map((group) => (
                  <div className="skill-group" key={group.label}>
                    <div className="skill-group-heading"><strong>{group.label}</strong><small>{group.note}</small></div>
                    <TagList items={group.skills} accent={group.featured} />
                  </div>
                ))}
              </div>
            </section>

            <section className="side-card about-card anchor-target" id="about">
              <SectionHeading eyebrow="03 / WORK STYLE" title="Как работаю" />
              <p className="side-intro">Включаюсь не только в реализацию, но и в проработку решения: от исследования задачи до архитектуры и документации.</p>
              <ul className="approach-list">{approach.map((item) => <li key={item}><span><Icon name="check" size={13} /></span>{item}</li>)}</ul>
              <div className="ai-tools">
                <div className="ai-tools-head"><Icon name="spark" size={15} /> AI TOOLING</div>
                <p>GitHub Copilot · Claude Code · Qwen · Codex</p>
                <small>RAG / DSPy</small>
              </div>
            </section>

            <section className="side-card education-card">
              <SectionHeading eyebrow="04 / BACKGROUND" title="Образование" />
              <div className="education-item">
                <div className="education-icon"><Icon name="graduation" size={19} /></div>
                <div><strong>МГКИТ</strong><span>Московский государственный колледж информационных технологий</span><small>2009 · Среднее специальное</small><p>Вычислительные машины, комплексы, системы и сети. Квалификация — техник.</p></div>
              </div>
              <div className="language-row"><Icon name="globe" size={16} /><span>Русский</span><strong>Родной</strong></div>
              <div className="language-row"><Icon name="globe" size={16} /><span>Английский</span><strong>B2 · Upper-Intermediate</strong></div>
            </section>
          </aside>
        </section>

        <section className="contact-section section-wrap anchor-target" id="contact">
          <div className="contact-main">
            <div className="eyebrow">05 / GET IN TOUCH</div>
            <h2>Давайте обсудим<br /><span>вашу следующую задачу.</span></h2>
            <p>Открыт к предложениям по frontend-разработке сложных веб-продуктов.</p>
          </div>
          <div className="contact-links">
            <a className="contact-link" href="mailto:i@evmenof.ru"><span className="contact-icon"><Icon name="mail" /></span><span><small>EMAIL</small><strong>i@evmenof.ru</strong></span><Icon name="arrow" size={16} /></a>
            <a className="contact-link" href="https://t.me/AG_Evmenov" target="_blank" rel="noreferrer"><span className="contact-icon"><Icon name="send" /></span><span><small>TELEGRAM</small><strong>@AG_Evmenov</strong></span><Icon name="arrow" size={16} /></a>
            <a className="contact-link" href="tel:+79775042225"><span className="contact-icon"><Icon name="phone" /></span><span><small>PHONE</small><strong>+7 977 504-22-25</strong></span><Icon name="arrow" size={16} /></a>
          </div>
        </section>
      </main>

      <footer className="footer section-wrap">
        <div className="footer-brand"><span className="brand-mark">AE<span>.</span></span><span>Александр Евменов · Frontend Engineer</span></div>
        <div className="footer-note">CV / PORTFOLIO <span>·</span> ОБНОВЛЕНО 01.12.2026</div>
        <a href="#top" className="back-top">НАВЕРХ ↑</a>
      </footer>
    </div>
  );
}
