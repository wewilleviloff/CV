import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  Code2,
  Database,
  FileCode2,
  Globe2,
  Layers3,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
  Terminal,
} from "lucide-react"

import { SiteControls } from "@/components/site-controls"
import { Badge } from "@/components/ui/badge"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"

type LogoKind = "myoffice" | "roistat" | "ozon"

function CompanyLogo({
  kind,
  compact = false,
}: {
  kind: LogoKind
  compact?: boolean
}) {
  if (kind === "myoffice") {
    return (
      <div className={`company-logo company-logo-myoffice ${compact ? "company-logo-compact" : ""}`}>
        <svg viewBox="0 0 48 48" role="img" aria-label="Логотип МойОфис">
          <defs>
            <linearGradient id="myoffice-gradient" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#22C5E8" />
              <stop offset=".54" stopColor="#16B6B5" />
              <stop offset="1" stopColor="#FF766A" />
            </linearGradient>
          </defs>
          <rect width="48" height="48" rx="12" fill="url(#myoffice-gradient)" />
          <circle cx="31" cy="17" r="7" fill="#FFD84D" />
          <path
            d="M9 29.5c0-4.1 3.2-7.4 7.2-7.4 1.5-4 5.3-6.7 9.6-6.7 5.1 0 9.2 4 9.4 9.1 3.1.3 5.5 2.9 5.5 6 0 3.4-2.8 6.2-6.2 6.2H16c-3.9 0-7-3.2-7-7.2Z"
            fill="white"
          />
        </svg>
        <span>МойОфис</span>
      </div>
    )
  }

  if (kind === "roistat") {
    return (
      <div className={`company-logo company-logo-roistat ${compact ? "company-logo-compact" : ""}`}>
        <span>R</span>
        <span className="roistat-o">o</span>
        <span>istat</span>
      </div>
    )
  }

  return (
    <div className={`company-logo company-logo-ozon ${compact ? "company-logo-compact" : ""}`}>
      <span>Ozon</span>
    </div>
  )
}

function ContactLink({
  href,
  label,
  value,
  icon: Icon,
}: {
  href: string
  label: string
  value: string
  icon: typeof Mail
}) {
  return (
    <a className="contact-link" href={href}>
      <span className="contact-icon">
        <Icon aria-hidden="true" />
      </span>
      <span className="contact-copy">
        <span className="contact-label">{label}</span>
        <span className="contact-value">{value}</span>
      </span>
      <ArrowUpRight className="contact-arrow" aria-hidden="true" />
    </a>
  )
}

function SectionIntro({
  index,
  eyebrow,
  title,
  description,
}: {
  index: string
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="section-intro">
      <div className="section-index">{index}</div>
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        {description && <p className="section-description">{description}</p>}
      </div>
    </div>
  )
}

function Highlight({
  tag,
  title,
  children,
  icon: Icon = Check,
}: {
  tag: string
  title: string
  children: React.ReactNode
  icon?: typeof Check
}) {
  return (
    <div className="highlight-item">
      <div className="highlight-marker">
        <Icon aria-hidden="true" />
      </div>
      <div className="highlight-copy">
        <div className="highlight-heading">
          <h4>{title}</h4>
          <Badge variant="outline">{tag}</Badge>
        </div>
        <p>{children}</p>
      </div>
    </div>
  )
}

function MoreDetails({
  title,
  children,
}: {
  title: string
  children: React.ReactNode
}) {
  return (
    <details className="more-details">
      <summary>
        <span>{title}</span>
        <ArrowDown className="details-arrow" aria-hidden="true" />
      </summary>
      <div className="details-content">{children}</div>
    </details>
  )
}

const skillGroups = [
  {
    icon: Code2,
    label: "Frontend",
    skills: ["React", "TypeScript", "JavaScript ES6+", "Next.js", "Vue.js", "HTML5", "CSS3", "SCSS", "Less", "Lexical"],
  },
  {
    icon: Layers3,
    label: "Архитектура и состояние",
    skills: ["Feature-Sliced Design", "Redux", "Zustand", "Polymer.js"],
  },
  {
    icon: Terminal,
    label: "Тестирование и инструменты",
    skills: ["Jest", "Cypress", "Webpack", "Git", "Figma", "Weblate"],
  },
  {
    icon: Database,
    label: "Backend и данные",
    skills: ["Node.js", "Python 3.8", "SQL", "REST API", "Docker", "CI/CD"],
  },
]

export default function Page() {
  return (
    <main id="top" className="site-shell">
      <header className="site-header">
        <a href="#top" className="site-brand" aria-label="Александр Евменов — наверх">
          <span className="brand-monogram">AE<span>.</span></span>
          <span className="brand-caption">CV / PORTFOLIO</span>
        </a>

        <nav className="main-nav" aria-label="Основная навигация">
          <a href="#experience">Опыт</a>
          <a href="#stack">Стек</a>
          <a href="#background">Обо мне</a>
        </nav>

        <SiteControls />
      </header>

      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-topline">
          <Badge variant="outline" className="role-badge">
            FRONTEND ENGINEER <span>·</span> MIDDLE+ / SENIOR
          </Badge>
          <span className="hero-location"><MapPin aria-hidden="true" /> Москва · открыт к удалённой работе</span>
        </div>

        <div className="hero-main">
          <div className="hero-copy">
            <h1 id="hero-title">Александр<br /><span>Евменов</span></h1>
            <p className="hero-specialty">React · TypeScript · Frontend Architecture</p>
            <p className="hero-description">
              Создаю сложные веб-приложения и продуктовые интерфейсы.
              Разрабатываю модули с нуля, выстраиваю архитектуру и развиваю
              зрелые системы — от пользовательского сценария до production.
            </p>
          </div>

          <div className="hero-facts" aria-label="Ключевые факты">
            <div className="hero-fact">
              <strong>6<span>+</span></strong>
              <span>лет коммерческого<br />опыта</span>
            </div>
            <Separator orientation="horizontal" />
            <div className="hero-fact">
              <strong>80</strong>
              <span>Python-парсеров<br />для Ozon</span>
            </div>
            <Separator orientation="horizontal" />
            <div className="hero-fact">
              <strong>3</strong>
              <span>продуктовые<br />команды</span>
            </div>
          </div>
        </div>

        <div className="hero-contacts" aria-label="Контакты">
          <ContactLink
            href="mailto:i@evmenof.ru"
            label="EMAIL"
            value="i@evmenof.ru"
            icon={Mail}
          />
          <ContactLink
            href="https://t.me/AG_Evmenov"
            label="TELEGRAM"
            value="@AG_Evmenov"
            icon={Send}
          />
          <ContactLink
            href="tel:+79775042225"
            label="PHONE"
            value="+7 977 504-22-25"
            icon={Phone}
          />
        </div>

        <div className="hero-footnote">
          <span>МОСКВА</span>
          <span className="footnote-dot" />
          <span>ОФИС · ГИБРИД · УДАЛЁННО</span>
          <span className="footnote-spacer" />
          <a href="#experience">Смотреть опыт <ArrowDown aria-hidden="true" /></a>
        </div>
      </section>

      <section className="companies-section" aria-label="Компании">
        <p className="companies-kicker">КОМАНДЫ И ПРОДУКТЫ</p>
        <div className="companies-logos">
          <div className="company-logo-cell"><CompanyLogo kind="ozon" /></div>
          <div className="company-logo-cell"><CompanyLogo kind="myoffice" /></div>
          <div className="company-logo-cell"><CompanyLogo kind="roistat" /></div>
        </div>
      </section>

      <Separator />

      <section id="experience" className="experience-section anchor-target">
        <SectionIntro
          index="01"
          eyebrow="PROFESSIONAL EXPERIENCE"
          title="Опыт работы"
          description="Самые содержательные проекты — сначала. Остальные задачи можно раскрыть по необходимости."
        />

        <div className="experience-list">
          <Card className="experience-card experience-card-featured">
            <CardHeader className="experience-card-header">
              <div className="company-heading">
                <CompanyLogo kind="myoffice" compact />
                <div className="company-heading-copy">
                  <CardTitle>Новые облачные технологии</CardTitle>
                  <CardDescription>Frontend-разработчик · МойОфис / Mailion</CardDescription>
                </div>
              </div>
              <div className="experience-meta">
                <Badge variant="secondary">4 года 9 месяцев</Badge>
                <span>Апр 2021 — Дек 2025</span>
              </div>
            </CardHeader>
            <CardContent className="experience-card-content">
              <p className="company-summary">
                Работал в двух продуктовых направлениях — офисном пакете
                МойОфис и корпоративном почтовом клиенте Mailion. Разработка
                новых возможностей, рефакторинг, code review и планирование спринтов.
              </p>

              <div className="highlights-grid">
                <Highlight tag="С НУЛЯ" title="Модуль «Контакты»" icon={FileCode2}>
                  Создал модуль с группами контактов, поиском, фильтрацией,
                  пагинацией, карточками записей и Drag & Drop. Интегрировал
                  его с Почтой и Календарём, затем перевёл на TypeScript и FSD.
                </Highlight>
                <Highlight tag="СЛОЖНАЯ ИНТЕГРАЦИЯ" title="Mailion — HTML-письма" icon={Code2}>
                  Реализовал безопасное отображение стилизованных HTML-писем
                  внешних отправителей: изоляция в ShadowRoot, загрузка внешних
                  стилей и санитайзинг содержимого.
                </Highlight>
              </div>

              <MoreDetails title="Ещё задачи в МойОфис и Mailion">
                <ul>
                  <li>Редизайн списков писем для трёх режимов отображения; обновление сниппетов, диалогов, быстрых действий и алертов.</li>
                  <li>Доработка редактора Lexical: цитирование, списки и редактирование стилизованного текста.</li>
                  <li>В модуле «Почта» добавил создание контакта из письма, открытие нового письма в отдельном окне и поддержку внешних и внутренних ящиков.</li>
                  <li>В Mailion Legacy на Polymer.js устранял дефекты от minor до blocker в нескольких релизах подряд для ключевых корпоративных заказчиков.</li>
                  <li>Исправлял ошибки и улучшал покрытие переводами через Weblate.</li>
                </ul>
              </MoreDetails>

              <div className="tech-row">
                <span>STACK</span>
                <p>React · TypeScript · JavaScript · Redux · Zustand · SCSS · FSD · Webpack · Polymer.js</p>
              </div>
            </CardContent>
          </Card>

          <Card className="experience-card">
            <CardHeader className="experience-card-header">
              <div className="company-heading">
                <CompanyLogo kind="roistat" compact />
                <div className="company-heading-copy">
                  <CardTitle>Roistat</CardTitle>
                  <CardDescription>Frontend-разработчик · сервис управления задачами</CardDescription>
                </div>
              </div>
              <div className="experience-meta">
                <Badge variant="secondary">2 месяца</Badge>
                <span>Фев 2021 — Мар 2021</span>
              </div>
            </CardHeader>
            <CardContent className="experience-card-content">
              <p className="company-summary">
                Дорабатывал Vue-компоненты сервиса управления персоналом и
                задачами: улучшал сортировку, редактор задач и интерфейсы
                рабочих досок. Выполнил более 30 дополнительных правок и багфиксов.
              </p>
              <MoreDetails title="Что именно сделал">
                <ul>
                  <li>Добавил сортировки задач по срочности, количеству попаданий в прошлые планы и ручному порядку.</li>
                  <li>Доработал редактор задач: иконки, информационные попапы, скрытие и раскрытие необязательных полей, анимации прокрутки.</li>
                  <li>Создал компонент отображения участников рабочих досок по уровням доступа.</li>
                </ul>
              </MoreDetails>
              <div className="tech-row">
                <span>STACK</span>
                <p>Vue.js · JavaScript · CSS</p>
              </div>
            </CardContent>
          </Card>

          <Card className="experience-card">
            <CardHeader className="experience-card-header">
              <div className="company-heading">
                <CompanyLogo kind="ozon" compact />
                <div className="company-heading-copy">
                  <CardTitle>Ozon</CardTitle>
                  <CardDescription>Младший разработчик информационных систем</CardDescription>
                </div>
              </div>
              <div className="experience-meta">
                <Badge variant="secondary">1 год 1 месяц</Badge>
                <span>Дек 2019 — Дек 2020</span>
              </div>
            </CardHeader>
            <CardContent className="experience-card-content">
              <p className="company-summary">
                Разрабатывал внутренние инструменты для мониторинга цен и
                конкурентной разведки — frontend-панель, Chrome-плагин и
                Python-парсеры.
              </p>
              <div className="ozon-metrics">
                <div><strong>80</strong><span>парсеров конкурентов разработал и модернизировал — около трети репозитория</span></div>
                <Separator orientation="vertical" />
                <div><strong>№ 2</strong><span>по объёму вклада в репозиторий среди команды</span></div>
              </div>
              <MoreDetails title="Frontend и backend задачи">
                <ul>
                  <li>Провёл рефакторинг панели администратора на React; создал интерфейс управления ценами и блокировками конкурентов с поиском по ссылкам.</li>
                  <li>Реализовал ProtectedRoute с системой ролей и проверкой прав доступа.</li>
                  <li>Полностью рефакторил внутренний Chrome-плагин для ценообразования: миграция на React, оптимизация и вёрстка.</li>
                  <li>Существенно уменьшил размер плагина без потери функциональности и повысил информативность UI.</li>
                  <li>Повысил полноту и точность данных парсеров, участвовал в дежурных сменах поддержки production-системы.</li>
                </ul>
              </MoreDetails>
              <div className="tech-row">
                <span>STACK</span>
                <p>React · JavaScript ES6+ · Python 3.8 · SQL · HTML5 · Less · Git</p>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <Separator />

      <section id="stack" className="stack-section anchor-target">
        <SectionIntro
          index="02"
          eyebrow="TECHNICAL TOOLKIT"
          title="Технический стек"
          description="Собрал основные технологии по направлениям — без длинного облака тегов."
        />

        <div className="skill-grid">
          {skillGroups.map(({ icon: Icon, label, skills }) => (
            <Card key={label} className="skill-card">
              <CardHeader className="skill-card-header">
                <div className="skill-icon"><Icon aria-hidden="true" /></div>
                <CardTitle>{label}</CardTitle>
              </CardHeader>
              <CardContent className="skill-card-content">
                <div className="skill-tags">
                  {skills.map((skill) => (
                    <Badge key={skill} variant="outline">{skill}</Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="ai-card">
          <CardContent className="ai-card-content">
            <div className="ai-card-title">
              <Sparkles aria-hidden="true" />
              <strong>AI-assisted development</strong>
            </div>
            <p>GitHub Copilot · Claude Code · Qwen · Codex · RAG (DSPy)</p>
          </CardContent>
        </Card>
      </section>

      <Separator />

      <section id="background" className="background-section anchor-target">
        <SectionIntro
          index="03"
          eyebrow="ABOUT & BACKGROUND"
          title="Дополнительно"
        />

        <div className="background-grid">
          <Card className="background-card">
            <CardHeader>
              <CardTitle>Как работаю</CardTitle>
              <CardDescription>Включаюсь не только в реализацию, но и в проработку решения.</CardDescription>
            </CardHeader>
            <CardContent>
              <ul className="background-list">
                <li><Check aria-hidden="true" /> Code review и командная разработка</li>
                <li><Check aria-hidden="true" /> Декомпозиция задач и планирование спринтов</li>
                <li><Check aria-hidden="true" /> Research новых фичей</li>
                <li><Check aria-hidden="true" /> HLD / LLD документация</li>
                <li><Check aria-hidden="true" /> Agile · Scrum · Kanban</li>
              </ul>
            </CardContent>
          </Card>

          <Card className="background-card">
            <CardHeader>
              <CardTitle>Образование и языки</CardTitle>
              <CardDescription>Московский государственный колледж информационных технологий.</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="education-line">
                <strong>МГКИТ</strong>
                <span>2009 · Среднее специальное</span>
                <p>Вычислительные машины, комплексы, системы и сети. Квалификация — техник.</p>
              </div>
              <Separator />
              <div className="language-list">
                <div><Globe2 aria-hidden="true" /><span>Русский</span><strong>Родной</strong></div>
                <div><Globe2 aria-hidden="true" /><span>Английский</span><strong>B2 · Upper-Intermediate</strong></div>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      <footer className="site-footer">
        <a href="#top" className="footer-brand">AE<span>.</span></a>
        <p>Александр Евменов · Frontend Engineer</p>
        <a href="#top" className="footer-top">НАВЕРХ <ArrowRight aria-hidden="true" /></a>
      </footer>
    </main>
  )
}
