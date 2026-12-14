"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  ArrowDown,
  ArrowUpRight,
  Atom,
  BriefcaseBusiness,
  Check,
  ChevronDown,
  Code2,
  Copy,
  Cpu,
  Database,
  ExternalLink,
  Globe2,
  Layers3,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Send,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";

import { EvaHexField, type EvaHexFieldMode } from "@/components/evangelion/hex-field";
import { EvaThemeProvider, type EvaTheme } from "@/components/evangelion/theme";

type ExperienceKind = "personal" | "commercial";
type Experience = {
  id: string;
  kind: ExperienceKind;
  company: string;
  role: string;
  period: string;
  duration: string;
  intro: string;
  points: string[];
  stack: string[];
  featured?: boolean;
};

const experiences: Experience[] = [
  {
    id: "personal",
    kind: "personal",
    company: "Личные проекты",
    role: "Fullstack-разработчик",
    period: "Февраль 2026 — настоящее время",
    duration: "11 месяцев",
    intro: "Самостоятельно проектирую и развиваю два продукта: Telegram-сервис игровой статистики и модульную систему алгоритмической торговли. Полный цикл — от архитектуры и интеграций до аналитики и интерфейсов.",
    featured: true,
    points: [
      "Проектирую архитектуру, разделяю доменную логику, интеграции, хранение данных и пользовательские сценарии.",
      "Разрабатываю асинхронные сервисы, API-интеграции, обработку событий, мониторинг и web-интерфейсы.",
      "Использую AI-инструменты в исследовании, декомпозиции и реализации задач; проверяю результат на уровне кода и поведения системы.",
    ],
    stack: ["React", "TypeScript", "Rust", "Python", "Tokio", "Axum", "PostgreSQL", "Bybit API", "Telegram API", "Steam API"],
  },
  {
    id: "myoffice",
    kind: "commercial",
    company: "Новые облачные технологии · МойОфис / Mailion",
    role: "Frontend-разработчик",
    period: "Апрель 2021 — декабрь 2025",
    duration: "4 года 9 месяцев",
    intro: "Работал в двух продуктовых направлениях: офисный пакет МойОфис и корпоративный почтовый клиент Mailion. Участвовал в разработке новых функций, рефакторинге, code review и планировании спринтов.",
    featured: true,
    points: [
      "Модуль «Контакты» для МойОфис — разработал с нуля: корпоративные и личные группы, поиск, фильтрация, пагинация, карточки контактов и Drag & Drop.",
      "Интегрировал «Контакты» с Почтой и Календарём: создание письма или события из карточки, автоматическое раскрытие группы при составлении письма. Провёл переход на TypeScript и архитектуру FSD.",
      "Mailion: реализовал отображение стилизованных HTML-писем внешних отправителей с инкапсуляцией в ShadowRoot, загрузкой внешних стилей и санитайзингом контента.",
      "Провёл редизайн списков писем для трёх видов отображения; обновил сниппеты, диалоги, модальные окна быстрых действий и алерты.",
      "Доработал редактор Lexical: цитирование, отображение списков и редактирование стилизованного текста.",
      "В Mailion Legacy на Polymer.js устранял дефекты от minor до blocker в нескольких релизах подряд для ключевых корпоративных заказчиков.",
      "Покрывал компоненты модулей «Контакты» и «Почта» unit-тестами на Jest и e2e-сценариями на Cypress; улучшал покрытие переводами через Weblate.",
    ],
    stack: ["React", "TypeScript", "JavaScript", "Redux", "Zustand", "SCSS", "FSD", "Webpack", "Figma", "Jest", "Cypress", "Polymer.js"],
  },
  {
    id: "roistat",
    kind: "commercial",
    company: "Roistat",
    role: "Frontend-разработчик",
    period: "Февраль 2021 — март 2021",
    duration: "2 месяца",
    intro: "Дорабатывал Vue-компоненты сервиса управления персоналом и задачами.",
    points: [
      "Добавил сортировку задач по срочности, количеству попаданий в предыдущие планы и ручному порядку.",
      "Доработал редактор задач: иконки, информационные попапы, скрытие и раскрытие необязательных полей, анимации прокрутки.",
      "Создал компонент отображения участников рабочих досок с учётом уровней доступа.",
      "Выполнил более 30 дополнительных небольших правок и исправлений ошибок.",
    ],
    stack: ["Vue.js", "JavaScript", "CSS"],
  },
  {
    id: "ozon",
    kind: "commercial",
    company: "Ozon",
    role: "Младший разработчик информационных систем",
    period: "Декабрь 2019 — декабрь 2020",
    duration: "1 год 1 месяц",
    intro: "Разрабатывал внутренние инструменты для мониторинга цен и конкурентной разведки: frontend-панель, Chrome-плагин и Python-парсеры.",
    points: [
      "Разработал и модернизировал 80 парсеров конкурентов — около трети общего количества в репозитории.",
      "Занял 2-е место по объёму вклада в репозиторий среди команды; повышал полноту и точность данных о ценах конкурентов.",
      "Провёл рефакторинг панели администратора на React; создал интерфейс управления ценами и блокировками конкурентов с поиском по ссылкам.",
      "Реализовал ProtectedRoute с системой ролей и проверкой прав доступа.",
      "Полностью рефакторил внутренний Chrome-плагин для ценообразования: миграция на React, оптимизация и вёрстка. Уменьшил размер плагина без потери функциональности.",
      "Участвовал в дежурных сменах поддержки production-системы мониторинга.",
    ],
    stack: ["JavaScript ES6+", "React", "HTML5", "BEM", "CSS3", "Less", "Python 3.8", "SQL", "Git"],
  },
];

const skillGroups = [
  {
    id: "frontend",
    label: "Frontend",
    icon: Code2,
    skills: ["React", "TypeScript", "JavaScript ES6+", "Next.js", "Vue.js", "HTML5", "CSS3", "SCSS", "Less", "Адаптивная вёрстка", "Lexical"],
  },
  {
    id: "architecture",
    label: "Архитектура",
    icon: Layers3,
    skills: ["Feature-Sliced Design", "Redux", "Zustand", "Polymer.js", "ООП", "Алгоритмы и структуры данных", "Code Review"],
  },
  {
    id: "backend",
    label: "Backend и данные",
    icon: Database,
    skills: ["Rust", "Tokio", "Axum", "Python", "Node.js", "PostgreSQL", "SQL", "REST API", "WebSocket", "Docker", "Docker Compose", "Bybit API"],
  },
  {
    id: "tooling",
    label: "Инструменты и процессы",
    icon: Wrench,
    skills: ["Jest", "Cypress", "Webpack", "Git", "Figma", "Jira", "CI/CD", "Weblate", "Agile", "Scrum", "Kanban"],
  },
  {
    id: "ai",
    label: "AI-assisted development",
    icon: Sparkles,
    skills: ["GitHub Copilot", "Claude Code", "Qwen", "Codex", "RAG", "DSPy"],
  },
];

const skillFilters = [
  { id: "all", label: "ALL SYSTEMS" },
  { id: "frontend", label: "FRONTEND" },
  { id: "architecture", label: "ARCHITECTURE" },
  { id: "backend", label: "BACKEND" },
  { id: "tooling", label: "TOOLING" },
  { id: "ai", label: "AI" },
] as const;

function SectionHeading({ code, eyebrow, title, description }: {
  code: string;
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="cv-section-heading">
      <span className="cv-section-code">{code}</span>
      <div className="cv-section-heading-copy">
        <p className="cv-eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p className="cv-section-description">{description}</p>
      </div>
    </div>
  );
}

function ContactTile({ href, label, value, icon: Icon, external = false }: {
  href: string;
  label: string;
  value: string;
  icon: typeof Mail;
  external?: boolean;
}) {
  return (
    <a className="cv-contact-tile" href={href} target={external ? "_blank" : undefined} rel={external ? "noreferrer" : undefined}>
      <span className="cv-contact-icon"><Icon size={17} aria-hidden="true" /></span>
      <span className="cv-contact-copy">
        <span className="cv-micro-label">{label}</span>
        <strong>{value}</strong>
      </span>
      <ArrowUpRight className="cv-contact-arrow" size={15} aria-hidden="true" />
    </a>
  );
}

function ExperienceCard({ item }: { item: Experience }) {
  const isPersonal = item.kind === "personal";
  return (
    <details className={`cv-experience-card ${item.featured ? "is-featured" : ""} ${isPersonal ? "is-personal" : ""}`} open={item.featured}>
      <summary className="cv-experience-summary">
        <span className="cv-timeline-marker" aria-hidden="true">{isPersonal ? <Atom size={15} /> : <BriefcaseBusiness size={15} />}</span>
        <span className="cv-experience-main">
          <span className="cv-experience-company">{item.company}</span>
          <span className="cv-experience-role">{item.role}</span>
        </span>
        <span className="cv-experience-dates">
          <span>{item.period}</span>
          <span className="eu-badge" data-variant={isPersonal ? "blue" : "mint"}>{item.duration}</span>
        </span>
        <ChevronDown className="cv-exp-chevron" size={18} aria-hidden="true" />
      </summary>
      <div className="cv-experience-body">
        <p className="cv-experience-intro">{item.intro}</p>

        {item.id === "personal" ? (
          <div className="cv-project-grid">
            <article className="cv-project-card">
              <div className="cv-project-card-top">
                <span className="cv-project-icon"><MessageCircle size={19} /></span>
                <span className="eu-badge" data-variant="mint">LIVE PRODUCT</span>
              </div>
              <h4>Telegram × Steam</h4>
              <p>Бот уведомляет об игровой активности пользователей в личных и групповых чатах, используя Steam API и Telegram Bot API.</p>
              <ul>
                <li>Dashboard с игровой статистикой, историей событий и аналитикой активности.</li>
                <li>Управление подключёнными чатами и настройками уведомлений.</li>
                <li>Система ролей и прав доступа, статистика игроков и групп.</li>
              </ul>
              <div className="cv-stack-line">React · TypeScript · Zustand · Redux · REST API</div>
            </article>
            <article className="cv-project-card">
              <div className="cv-project-card-top">
                <span className="cv-project-icon"><Terminal size={19} /></span>
                <span className="eu-badge" data-variant="blue">QUANT ENGINE</span>
              </div>
              <h4>Модульная система алгоритмической торговли</h4>
              <p>Собственная система анализа криптовалютных рынков и торговли с интеграцией Bybit API.</p>
              <ul>
                <li>Rust Workspace: рыночные данные, торговые стратегии, риск-менеджмент, исполнение ордеров и учёт.</li>
                <li>Асинхронные сервисы на Tokio и Axum; REST API и WebSocket-сбор котировок, свечей и параметров инструментов.</li>
                <li>Quant Lab на Python: анализ истории, проверка данных, бэктесты и расчёт Net Expectancy с комиссиями.</li>
                <li>PostgreSQL, контроль целостности и восстановление данных, Bybit Demo API, мониторинг позиций и ордеров.</li>
                <li>HTTP health API и локальная read-only веб-панель состояния сервисов и актуальности данных.</li>
              </ul>
              <div className="cv-stack-line">Rust · Tokio · Axum · Python · PostgreSQL · Docker Compose · Bybit API</div>
              <a className="cv-project-link" href="https://github.com/wewilleviloff/QUANT-ENGINE" target="_blank" rel="noreferrer">
                Repository <ExternalLink size={13} />
              </a>
            </article>
          </div>
        ) : (
          <ul className="cv-achievement-list">
            {item.points.map((point) => <li key={point}>{point}</li>)}
          </ul>
        )}

        <div className="cv-tech-footer">
          <span className="cv-micro-label">TECH STACK</span>
          <div className="cv-inline-tags">
            {item.stack.map((skill) => <span className="eu-badge" key={skill}>{skill}</span>)}
          </div>
        </div>
      </div>
    </details>
  );
}

function SkillCard({ group }: { group: (typeof skillGroups)[number] }) {
  const Icon = group.icon;
  return (
    <article className="cv-skill-card">
      <div className="cv-skill-card-title">
        <span className="cv-skill-icon"><Icon size={18} aria-hidden="true" /></span>
        <h3>{group.label}</h3>
        <span className="cv-skill-count">{String(group.skills.length).padStart(2, "0")}</span>
      </div>
      <div className="cv-skill-tags">
        {group.skills.map((skill) => <span className="eu-badge" key={skill}>{skill}</span>)}
      </div>
    </article>
  );
}

function ThemePicker({ theme, onChange }: { theme: EvaTheme; onChange: (theme: EvaTheme) => void }) {
  const themes: { id: EvaTheme; label: string; hint: string }[] = [
    { id: "original", label: "ORIGINAL", hint: "1995" },
    { id: "modern", label: "MODERN", hint: "UI" },
    { id: "mono", label: "MONO", hint: "BW" },
  ];
  return (
    <div className="cv-theme-picker" role="radiogroup" aria-label="Evangelion UI theme">
      <span className="cv-micro-label">INTERFACE MODE</span>
      <div className="eu-seg">
        {themes.map((option) => (
          <button
            className="eu-seg-item"
            key={option.id}
            type="button"
            role="radio"
            aria-checked={theme === option.id}
            data-selected={theme === option.id ? "" : undefined}
            onClick={() => onChange(option.id)}
          >
            {option.label}<small>{option.hint}</small>
          </button>
        ))}
      </div>
    </div>
  );
}

function FieldControl({ mode, onModeChange, intensity, onIntensityChange }: {
  mode: EvaHexFieldMode;
  onModeChange: (mode: EvaHexFieldMode) => void;
  intensity: number;
  onIntensityChange: (value: number) => void;
}) {
  const options: { value: EvaHexFieldMode; label: string }[] = [
    { value: "operation", label: "OPERATION" },
    { value: "breach", label: "BREACH" },
    { value: "spread", label: "SPREAD" },
  ];
  return (
    <div className="cv-field-controls">
      <div className="eu-seg" role="radiogroup" aria-label="Hex Field mode">
        {options.map((option) => (
          <button
            className="eu-seg-item"
            key={option.value}
            type="button"
            role="radio"
            aria-checked={mode === option.value}
            data-selected={mode === option.value ? "" : undefined}
            onClick={() => onModeChange(option.value)}
          >
            {option.label}
          </button>
        ))}
      </div>
      <label className="cv-intensity-control">
        <span className="cv-micro-label">FIELD INTENSITY</span>
        <input
          aria-label="Hex Field intensity"
          type="range"
          min="20"
          max="100"
          step="1"
          value={intensity}
          onChange={(event) => onIntensityChange(Number(event.target.value))}
        />
        <output>{intensity}%</output>
      </label>
    </div>
  );
}

function AppShell() {
  const [theme, setTheme] = useState<EvaTheme>("original");
  const [fieldMode, setFieldMode] = useState<EvaHexFieldMode>("operation");
  const [intensity, setIntensity] = useState(74);
  const [skillFilter, setSkillFilter] = useState<(typeof skillFilters)[number]["id"]>("all");
  const [experienceFilter, setExperienceFilter] = useState<"all" | ExperienceKind>("all");
  const [toast, setToast] = useState("");
  const [copied, setCopied] = useState(false);

  const visibleSkills = useMemo(
    () => skillFilter === "all" ? skillGroups : skillGroups.filter((group) => group.id === skillFilter),
    [skillFilter],
  );
  const visibleExperience = useMemo(
    () => experienceFilter === "all" ? experiences : experiences.filter((item) => item.kind === experienceFilter),
    [experienceFilter],
  );

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText("i@evmenof.ru");
      setCopied(true);
      setToast("EMAIL COPIED TO CLIPBOARD");
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setToast("EMAIL: i@evmenof.ru");
    }
  };

  const dataTheme = theme === "original" ? "amber" : theme;
  return (
    <div className="eva-root">
      <div
        className="eu-shell cv-shell"
        data-theme={dataTheme}
        data-fui={theme === "original" ? undefined : ""}
        data-halation={theme === "mono" ? "off" : "on"}
      >
        <EvaThemeProvider value={theme}>
          <div className="cv-topbar">
            <a href="#overview" className="cv-brand" aria-label="Александр Евменов — в начало">
              <span className="cv-brand-mark">AE<span>.</span></span>
              <span className="cv-brand-text">PERSONNEL FILE <b>·</b> 2026</span>
            </a>
            <nav className="cv-nav" aria-label="Разделы резюме">
              <a href="#overview">OVERVIEW</a>
              <a href="#stack">STACK</a>
              <a href="#experience">EXPERIENCE</a>
              <a href="#profile">PROFILE</a>
            </nav>
            <div className="cv-top-actions">
              <Link href="/pdf/" className="eu-btn" data-variant="primary" aria-label="Открыть PDF-версию резюме">
                <Printer size={15} /> PDF
              </Link>
            </div>
          </div>

          <main className="cv-main">
            <section id="overview" className="cv-hero">
              <div className="cv-hero-copy">
                <div className="cv-hero-overline">
                  <span className="eu-badge" data-variant="mint"><span className="cv-live-dot" /> AVAILABLE FOR WORK</span>
                  <span className="cv-file-id">FILE ID · AE-0611-FE</span>
                </div>
                <p className="cv-eyebrow">FRONTEND ENGINEER / MIDDLE+</p>
                <h1>Александр<br /><span>Евменов</span></h1>
                <p className="cv-specialty">React <i>·</i> TypeScript <i>·</i> Frontend Architecture</p>
                <p className="cv-hero-description">
                  Разрабатываю сложные продуктовые интерфейсы, проектирую архитектуру и довожу функциональность от пользовательского сценария до production. Есть опыт в крупных продуктовых командах и самостоятельной fullstack-разработке.
                </p>

                <div className="cv-hero-metrics">
                  <div className="eu-sync-ro" data-tone="ok">
                    <span className="eu-sync-ro-k">COMMERCIAL EXPERIENCE</span>
                    <span className="eu-sync-ro-v"><b>6<span className="cv-metric-unit">Y</span> 11<span className="cv-metric-unit">M</span></b></span>
                    <span className="eu-sync-ro-sub">Frontend / product development</span>
                  </div>
                  <div className="eu-sync-ro">
                    <span className="eu-sync-ro-k">PRODUCT TEAM</span>
                    <span className="eu-sync-ro-v"><b>4<span className="cv-metric-unit">Y 9M</span></b></span>
                    <span className="eu-sync-ro-sub">МойОфис / Mailion</span>
                  </div>
                  <div className="eu-sync-ro" data-tone="warn">
                    <span className="eu-sync-ro-k">TARGET COMPENSATION</span>
                    <span className="eu-sync-ro-v"><b>280<span className="cv-metric-unit">K ₽</span></b></span>
                    <span className="eu-sync-ro-sub">на руки / month</span>
                  </div>
                </div>
                <div className="cv-hero-cta">
                  <a href="mailto:i@evmenof.ru" className="eu-btn" data-variant="primary"><Mail size={15} /> Написать мне <ArrowUpRight size={14} /></a>
                  <a href="#experience" className="eu-btn"><ArrowDown size={15} /> Смотреть опыт</a>
                </div>
              </div>

              <aside className="cv-field-panel" aria-label="Interactive A.T. Field">
                <div className="cv-panel-chrome">
                  <div>
                    <span className="cv-micro-label">NERV / PERSONNEL DATABASE</span>
                    <strong>AT FIELD MONITOR</strong>
                  </div>
                  <span className="eu-badge" data-variant="blue">SYNC 98.2%</span>
                </div>
                <EvaHexField
                  mode={fieldMode}
                  intensity={intensity}
                  eyebrow="AE / ENGINEERING PROFILE"
                  title="A.T. FIELD"
                  subtitle={fieldMode === "spread" ? "SIGNAL PROPAGATION IN PROGRESS" : fieldMode === "breach" ? "HIGH-ENERGY INTERFERENCE DETECTED" : "PERSONAL DEFENCE SYSTEM ONLINE"}
                  nameplate="人材ファイル · 01"
                  tags={[{ code: "UNIT 01", label: "FRONTEND" }, { code: "UNIT 02", label: "SYSTEMS" }]}
                  alarm={{ line: "PROFILE STATUS", word: "ACTIVE" }}
                  spreadDuration={13}
                  spreadCurve="logistic"
                  spreadLoop
                  interactive
                  ariaLabel="Интерактивная шестигранная сетка Evangelion UI"
                />
                <FieldControl mode={fieldMode} onModeChange={setFieldMode} intensity={intensity} onIntensityChange={setIntensity} />
                <div className="cv-field-foot">
                  <span>LIVE RENDER / CANVAS</span>
                  <span>POINTER REACTIVE <i /></span>
                </div>
              </aside>
            </section>

            <section className="cv-identity-strip" aria-label="Контактная и рабочая информация">
              <div className="cv-identity-item"><MapPin size={16} /><span>Москва, Россия</span></div>
              <div className="cv-identity-item"><BriefcaseBusiness size={16} /><span>Полная занятость</span></div>
              <div className="cv-identity-item"><Globe2 size={16} /><span>Офис · гибрид · удалённо</span></div>
              <div className="cv-identity-item"><Send size={16} /><span>Командировки — да</span></div>
            </section>

            <div className="cv-theme-row">
              <div className="cv-theme-note">
                <span className="cv-live-dot" />
                <span>INTERFACE THEME</span>
              </div>
              <ThemePicker theme={theme} onChange={setTheme} />
            </div>

            <section id="stack" className="cv-section">
              <SectionHeading
                code="01"
                eyebrow="TECHNICAL TOOLKIT"
                title="Технический стек"
                description="Основные инструменты, сгруппированные по зонам ответственности. Переключай фильтр, чтобы быстро посмотреть нужное направление."
              />
              <div className="cv-filter-row">
                <div className="eu-seg" role="radiogroup" aria-label="Фильтр технологий">
                  {skillFilters.map((filter) => (
                    <button
                      type="button"
                      className="eu-seg-item"
                      key={filter.id}
                      role="radio"
                      aria-checked={skillFilter === filter.id}
                      data-selected={skillFilter === filter.id ? "" : undefined}
                      onClick={() => setSkillFilter(filter.id)}
                    >
                      {filter.label}
                    </button>
                  ))}
                </div>
                <span className="cv-filter-count">{visibleSkills.reduce((sum, group) => sum + group.skills.length, 0)} SKILLS LOADED</span>
              </div>
              <div className="cv-skills-grid">
                {visibleSkills.map((group) => <SkillCard key={group.id} group={group} />)}
              </div>
            </section>

            <section id="experience" className="cv-section cv-experience-section">
              <SectionHeading
                code="02"
                eyebrow="PROFESSIONAL EXPERIENCE"
                title="Опыт работы"
                description="От собственных продуктов до крупных корпоративных систем. Раскрой карточку, чтобы увидеть задачи и результаты."
              />
              <div className="cv-experience-toolbar">
                <div className="eu-seg" role="radiogroup" aria-label="Фильтр опыта">
                  <button className="eu-seg-item" type="button" role="radio" aria-checked={experienceFilter === "all"} data-selected={experienceFilter === "all" ? "" : undefined} onClick={() => setExperienceFilter("all")}>ALL EXPERIENCE</button>
                  <button className="eu-seg-item" type="button" role="radio" aria-checked={experienceFilter === "personal"} data-selected={experienceFilter === "personal" ? "" : undefined} onClick={() => setExperienceFilter("personal")}>PERSONAL</button>
                  <button className="eu-seg-item" type="button" role="radio" aria-checked={experienceFilter === "commercial"} data-selected={experienceFilter === "commercial" ? "" : undefined} onClick={() => setExperienceFilter("commercial")}>COMMERCIAL</button>
                </div>
                <span className="cv-filter-count">{visibleExperience.length} RECORDS</span>
              </div>

              <div className="cv-timeline">
                {visibleExperience.map((item) => <ExperienceCard item={item} key={item.id} />)}
              </div>
            </section>

            <section id="profile" className="cv-section cv-profile-section">
              <SectionHeading
                code="03"
                eyebrow="PROFILE / BACKGROUND"
                title="Обо мне"
                description="Фокус — инженерная культура, самостоятельность и качественная реализация сложных сценариев."
              />
              <div className="cv-profile-grid">
                <article className="cv-profile-card cv-about-card">
                  <div className="cv-profile-card-head"><Cpu size={18} /><span className="cv-micro-label">ENGINEERING APPROACH</span></div>
                  <h3>От интерфейса до архитектуры</h3>
                  <p>Middle+ Frontend-разработчик с 6+ годами коммерческого опыта. Специализируюсь на сложных веб-приложениях на React и TypeScript. Работал над продуктами МойОфис, Mailion и Ozon; создавал модули с нуля, проектировал FSD-архитектуру и поддерживал legacy на Polymer.js.</p>
                  <p>Участвую в code review, декомпозиции задач и планировании спринтов. Провожу research новых возможностей, описываю HLD и LLD документацию. Есть опыт с Node.js, Next.js и backend-разработкой.</p>
                  <div className="cv-principles">
                    <span><Check size={14} /> Code review</span>
                    <span><Check size={14} /> Research</span>
                    <span><Check size={14} /> HLD / LLD</span>
                    <span><Check size={14} /> Agile / Scrum / Kanban</span>
                  </div>
                </article>

                <article className="cv-profile-card">
                  <div className="cv-profile-card-head"><Globe2 size={18} /><span className="cv-micro-label">EDUCATION & LANGUAGES</span></div>
                  <h3>Образование и языки</h3>
                  <div className="cv-education">
                    <span className="cv-micro-label">2009 / СРЕДНЕЕ СПЕЦИАЛЬНОЕ</span>
                    <strong>Московский государственный колледж информационных технологий</strong>
                    <p>Вычислительные машины, комплексы, системы и сети. Квалификация — техник.</p>
                  </div>
                  <div className="cv-language-row">
                    <span>Русский</span>
                    <strong>Родной</strong>
                  </div>
                  <div className="cv-language-row">
                    <span>Английский</span>
                    <strong>B2 · Upper-Intermediate</strong>
                  </div>
                </article>

                <article className="cv-profile-card cv-ai-card">
                  <div className="cv-profile-card-head"><Sparkles size={18} /><span className="cv-micro-label">AI TOOLING</span></div>
                  <h3>AI-assisted development</h3>
                  <p>Использую AI-инструменты в исследовании, разработке и работе с контекстом проекта.</p>
                  <div className="cv-inline-tags">
                    {["GitHub Copilot", "Claude Code", "Qwen", "Codex", "RAG", "DSPy"].map((tool) => <span className="eu-badge" key={tool}>{tool}</span>)}
                  </div>
                </article>
              </div>
            </section>

            <section id="contact" className="cv-contact-section">
              <div className="cv-contact-heading">
                <div>
                  <p className="cv-eyebrow">COMMUNICATION CHANNELS</p>
                  <h2>Открыт к предложениям</h2>
                  <p>Предпочитаемый способ связи — email. Также доступен в Telegram.</p>
                </div>
                <button type="button" className="eu-btn" data-variant="primary" onClick={copyEmail}>
                  {copied ? <Check size={15} /> : <Copy size={15} />}
                  {copied ? "COPIED" : "COPY EMAIL"}
                </button>
              </div>
              <div className="cv-contact-grid">
                <ContactTile href="mailto:i@evmenof.ru" label="EMAIL / PREFERRED" value="i@evmenof.ru" icon={Mail} />
                <ContactTile href="https://t.me/AG_Evmenov" label="TELEGRAM" value="@AG_Evmenov" icon={Send} external />
                <ContactTile href="tel:+79917711183" label="PHONE" value="+7 (991) 771-11-83" icon={Phone} />
                <ContactTile href="https://set.ki/account/D5ZvvPA" label="SETKA" value="Professional profile" icon={Globe2} external />
              </div>
            </section>

            <footer className="cv-footer">
              <a href="#overview" className="cv-footer-brand">AE<span>.</span></a>
              <span>Александр Евменов · CV / PORTFOLIO</span>
              <span>UPDATED · 13 DEC 2026</span>
              <a href="#overview" className="cv-back-top">BACK TO TOP <ArrowUpRight size={13} /></a>
            </footer>
          </main>
          {toast && (
            <div className="cv-toast" role="status">
              <span className="cv-live-dot" />{toast}
              <button type="button" aria-label="Закрыть уведомление" onClick={() => setToast("")}>×</button>
            </div>
          )}
        </EvaThemeProvider>
      </div>
    </div>
  );
}

export default function Page() {
  return <AppShell />;
}
