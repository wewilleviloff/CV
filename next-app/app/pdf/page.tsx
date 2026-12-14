"use client";

import Link from "next/link";
import { ArrowLeft, Download, ExternalLink, Printer } from "lucide-react";

import "./pdf.css";

const skillGroups = [
  {
    title: "Frontend",
    skills: ["React", "TypeScript", "JavaScript ES6+", "Next.js", "Vue.js", "HTML5", "CSS3", "SCSS", "Less", "Адаптивная вёрстка", "Lexical"],
  },
  {
    title: "Архитектура и состояние",
    skills: ["Feature-Sliced Design", "Redux", "Zustand", "Polymer.js", "ООП", "Алгоритмы и структуры данных", "Code Review"],
  },
  {
    title: "Backend и данные",
    skills: ["Rust", "Tokio", "Axum", "Python", "Node.js", "PostgreSQL", "SQL", "REST API", "WebSocket", "Docker", "Docker Compose", "Bybit API"],
  },
  {
    title: "Инструменты и процессы",
    skills: ["Jest", "Cypress", "Webpack", "Git", "Figma", "Jira", "CI/CD", "Weblate", "Agile", "Scrum", "Kanban"],
  },
  {
    title: "AI-assisted development",
    skills: ["GitHub Copilot", "Claude Code", "Qwen", "Codex", "RAG", "DSPy"],
  },
];

const commercialExperience = [
  {
    company: "Новые облачные технологии · МойОфис / Mailion",
    role: "Frontend-разработчик",
    period: "Апрель 2021 — декабрь 2025",
    duration: "4 года 9 месяцев",
    intro: "Работал в двух продуктовых направлениях: офисный пакет МойОфис и корпоративный почтовый клиент Mailion. Участвовал в разработке новых функций, рефакторинге, code review и планировании спринтов.",
    points: [
      "Модуль «Контакты» для МойОфис разработал с нуля: корпоративные и личные группы, поиск, фильтрация, пагинация, карточки контактов и Drag & Drop.",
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

function SkillGroup({ title, skills }: { title: string; skills: string[] }) {
  return (
    <section className="pdf-skill-group">
      <h3>{title}</h3>
      <div className="pdf-tags">
        {skills.map((skill) => <span className="pdf-tag" key={skill}>{skill}</span>)}
      </div>
    </section>
  );
}

function WorkCard({ item, featured = false }: {
  item: (typeof commercialExperience)[number];
  featured?: boolean;
}) {
  return (
    <article className={`pdf-work-card ${featured ? "pdf-work-card--featured" : ""}`}>
      <div className="pdf-work-heading">
        <div>
          <h3>{item.company}</h3>
          <p className="pdf-work-role">{item.role}</p>
        </div>
        <div className="pdf-work-dates">
          <strong>{item.period}</strong>
          <span>{item.duration}</span>
        </div>
      </div>
      <p className="pdf-work-intro">{item.intro}</p>
      <ul className="pdf-bullets">
        {item.points.map((point) => <li key={point}>{point}</li>)}
      </ul>
      <div className="pdf-stack">
        <span className="pdf-stack-label">STACK</span>
        <span>{item.stack.join(" · ")}</span>
      </div>
    </article>
  );
}

export default function PdfResumePage() {
  return (
    <main className="pdf-app">
      <div className="pdf-toolbar">
        <Link className="pdf-back-link" href="/">
          <ArrowLeft size={15} aria-hidden="true" />
          Вернуться к интерактивному CV
        </Link>
        <span className="pdf-toolbar-note">A4 · 2 страницы · для печати и отправки</span>
        <button className="pdf-print-button" type="button" onClick={() => window.print()}>
          <Printer size={15} aria-hidden="true" />
          Сохранить в PDF
          <Download size={14} aria-hidden="true" />
        </button>
      </div>

      <div className="pdf-pages">
        <article className="pdf-sheet pdf-sheet--first">
          <header className="pdf-header">
            <div className="pdf-overline">
              <span>AE / PROFESSIONAL PROFILE</span>
              <span>CURRICULUM VITAE · 2026</span>
            </div>
            <div className="pdf-header-main">
              <div>
                <h1>Александр <span>Евменов</span></h1>
                <p className="pdf-role">Frontend Engineer <b>·</b> Middle+</p>
                <p className="pdf-specialty">React · TypeScript · Frontend Architecture</p>
              </div>
              <div className="pdf-target">
                <span className="pdf-target-label">TARGET COMPENSATION</span>
                <strong>280 000 ₽</strong>
                <span>на руки / месяц</span>
                <em>OPEN TO WORK</em>
              </div>
            </div>
            <div className="pdf-contact-line">
              <span>Москва, Россия</span>
              <a href="mailto:i@evmenof.ru">i@evmenof.ru</a>
              <a href="tel:+79917711183">+7 (991) 771-11-83</a>
              <a href="https://t.me/AG_Evmenov">Telegram: @AG_Evmenov</a>
            </div>
          </header>

          <section className="pdf-profile">
            <div className="pdf-section-label">
              <span>00</span>
              <h2>ПРОФИЛЬ</h2>
            </div>
            <p>
              Middle+ Frontend-разработчик с 6 годами 11 месяцами коммерческого опыта. Специализируюсь на сложных продуктовых интерфейсах на React и TypeScript: проектирую архитектуру, реализую пользовательские сценарии и довожу функциональность до production. Работал над продуктами МойОфис, Mailion и Ozon; создавал модули с нуля, проектировал FSD-архитектуру и поддерживал legacy на Polymer.js. Есть опыт самостоятельной fullstack-разработки, Node.js и Next.js.
            </p>
            <div className="pdf-facts">
              <span><b>6 лет 11 мес.</b> коммерческий опыт</span>
              <span><b>4 года 9 мес.</b> МойОфис / Mailion</span>
              <span><b>B2</b> английский</span>
              <span><b>Full-time</b> офис · гибрид · удалённо</span>
            </div>
          </section>

          <section className="pdf-skills">
            <div className="pdf-section-label">
              <span>01</span>
              <h2>ТЕХНИЧЕСКИЙ СТЕК</h2>
              <small>Сгруппирован по зонам ответственности</small>
            </div>
            <div className="pdf-skills-grid">
              {skillGroups.map((group) => <SkillGroup key={group.title} {...group} />)}
            </div>
          </section>

          <section className="pdf-projects">
            <div className="pdf-section-label">
              <span>02</span>
              <h2>СОБСТВЕННЫЕ ПРОЕКТЫ</h2>
              <small>Февраль 2026 — настоящее время</small>
            </div>
            <p className="pdf-personal-intro">
              Самостоятельно проектирую и развиваю два продукта: Telegram-сервис игровой статистики и модульную систему алгоритмической торговли. Полный цикл — от архитектуры и интеграций до аналитики и интерфейсов.
            </p>
            <ul className="pdf-personal-points">
              <li>Проектирую архитектуру, разделяю доменную логику, интеграции, хранение данных и пользовательские сценарии.</li>
              <li>Разрабатываю асинхронные сервисы, API-интеграции, обработку событий, мониторинг и web-интерфейсы.</li>
              <li>Использую AI-инструменты в research, декомпозиции и реализации задач; проверяю результат на уровне кода и поведения системы.</li>
            </ul>
            <div className="pdf-project-grid">
              <article className="pdf-project-card">
                <div className="pdf-project-top">
                  <h3>Telegram × Steam</h3>
                  <span>LIVE PRODUCT</span>
                </div>
                <p>Telegram-бот уведомляет об изменении игровой активности и запуске игр в личных и групповых чатах, используя Steam API и Telegram Bot API.</p>
                <ul className="pdf-bullets">
                  <li>Dashboard с игровой статистикой, историей событий и аналитикой активности.</li>
                  <li>Управление подключёнными чатами и настройками уведомлений.</li>
                  <li>Система ролей и прав доступа, статистика игроков и групп.</li>
                </ul>
                <div className="pdf-project-stack">React · TypeScript · Zustand · Redux · REST API · Telegram API · Steam API</div>
              </article>

              <article className="pdf-project-card">
                <div className="pdf-project-top">
                  <h3>QUANT-ENGINE</h3>
                  <a href="https://github.com/wewilleviloff/QUANT-ENGINE" aria-label="Репозиторий QUANT-ENGINE">
                    GITHUB <ExternalLink size={10} aria-hidden="true" />
                  </a>
                </div>
                <p>Модульная система анализа криптовалютных рынков и алгоритмической торговли с интеграцией Bybit API.</p>
                <ul className="pdf-bullets">
                  <li>Rust Workspace: рыночные данные, торговые стратегии, риск-менеджмент, исполнение ордеров и учёт.</li>
                  <li>Асинхронные сервисы на Tokio и Axum; REST API и WebSocket-сбор котировок, свечей и параметров инструментов.</li>
                  <li>Quant Lab на Python: анализ истории, проверка данных, бэктесты и расчёт Net Expectancy с комиссиями.</li>
                  <li>PostgreSQL, контроль целостности и восстановление данных, Bybit Demo API, мониторинг позиций и ордеров.</li>
                  <li>HTTP health API и локальная read-only веб-панель состояния сервисов и актуальности данных.</li>
                </ul>
                <div className="pdf-project-stack">Rust · Tokio · Axum · Python · PostgreSQL · Docker Compose · Bybit API</div>
              </article>
            </div>
          </section>

          <footer className="pdf-page-footer">
            <span>Александр Евменов · Frontend Engineer</span>
            <span>01 / 02</span>
          </footer>
        </article>

        <article className="pdf-sheet pdf-sheet--second">
          <header className="pdf-second-header">
            <div>
              <span className="pdf-overline">AE / PROFESSIONAL EXPERIENCE</span>
              <h2>Коммерческий опыт</h2>
            </div>
            <div className="pdf-second-contact">
              <a href="mailto:i@evmenof.ru">i@evmenof.ru</a>
              <span>+7 (991) 771-11-83</span>
            </div>
          </header>

          <section className="pdf-work-history">
            <div className="pdf-section-label">
              <span>03</span>
              <h2>ОПЫТ РАБОТЫ</h2>
              <small>Хронология · от последнего места работы</small>
            </div>
            <WorkCard item={commercialExperience[0]} featured />
            <div className="pdf-work-secondary">
              <WorkCard item={commercialExperience[1]} />
              <WorkCard item={commercialExperience[2]} />
            </div>
          </section>

          <section className="pdf-background">
            <div className="pdf-section-label">
              <span>04</span>
              <h2>ОБРАЗОВАНИЕ И ПОДХОД</h2>
            </div>
            <div className="pdf-background-grid">
              <div>
                <span className="pdf-meta-label">2009 · СРЕДНЕЕ СПЕЦИАЛЬНОЕ</span>
                <h3>Московский государственный колледж информационных технологий</h3>
                <p>Вычислительные машины, комплексы, системы и сети. Квалификация — техник.</p>
              </div>
              <div>
                <span className="pdf-meta-label">ЯЗЫКИ</span>
                <p><b>Русский</b> — родной</p>
                <p><b>Английский</b> — B2 · Upper-Intermediate</p>
              </div>
              <div>
                <span className="pdf-meta-label">ENGINEERING PRACTICES</span>
                <p>Code review · Research · Декомпозиция задач · Планирование спринтов · HLD / LLD · Agile / Scrum / Kanban</p>
              </div>
              <div>
                <span className="pdf-meta-label">WORK FORMAT</span>
                <p>Полная занятость · офис / гибрид / удалённо · готовность к командировкам</p>
              </div>
            </div>
          </section>

          <footer className="pdf-second-footer">
            <div>
              <strong>Открыт к предложениям</strong>
              <span>Предпочитаемый способ связи — email. Также доступен в Telegram.</span>
            </div>
            <div className="pdf-footer-links">
              <a href="mailto:i@evmenof.ru">EMAIL</a>
              <a href="https://t.me/AG_Evmenov">TELEGRAM</a>
              <a href="https://set.ki/account/D5ZvvPA">SETKA</a>
            </div>
          </footer>

          <div className="pdf-page-footer">
            <span>UPDATED · 14 DEC 2026</span>
            <span>02 / 02</span>
          </div>
        </article>
      </div>
    </main>
  );
}
