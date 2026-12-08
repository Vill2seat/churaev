import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  BriefcaseBusiness,
  CalendarDays,
  Check,
  ChevronDown,
  Download,
  Github,
  Globe2,
  Mail,
  MapPin,
  Menu,
  Phone,
  Send,
  Sparkles,
  Target,
  Users,
  Workflow,
  X,
} from 'lucide-react';

type Experience = {
  period: string;
  role: string;
  company: string;
  context: string;
  bullets: string[];
};

type SkillGroup = {
  number: string;
  title: string;
  description: string;
  items: string[];
  icon: typeof Workflow;
};

const navigation = [
  { label: 'Обо мне', href: '#about' },
  { label: 'Опыт', href: '#experience' },
  { label: 'Проект', href: '#project' },
  { label: 'Навыки', href: '#skills' },
  { label: 'Контакты', href: '#contact' },
];

const experiences: Experience[] = [
  {
    period: 'янв 2022 — сейчас',
    role: 'Руководитель проекта',
    company: 'БАРС Груп',
    context: 'Информационные технологии · системная интеграция · интернет',
    bullets: [
      'Руководил полным циклом ИТ-проектов по автоматизации бизнес-процессов и системной интеграции, завершая 100% проектов в срок.',
      'Повысил рентабельность ключевого проекта за счет оптимизации распределения задач и управления спринтами в Jira.',
      'Устранил технический долг за 2 года: сформировал реестр задач, распределил их по спринтам на год и обеспечил контроль выполнения.',
      'Внедрил сервис учета застрахованных лиц для 1500 пользователей за 6 месяцев и внутреннюю систему ЭДО.',
      'Координировал кросс-функциональные команды до 15 человек, обеспечивая 100% выполнение SLA.',
    ],
  },
  {
    period: 'июл 2020 — янв 2022',
    role: 'Менеджер проекта',
    company: 'ООО Системы документооборота',
    context: 'Информационные технологии · системная интеграция · интернет',
    bullets: [
      'Управлял портфелем из 4+ проектов федерального уровня по внедрению систем ЭДО, завершив 100% проектов в срок.',
      'Использовал стандарты Agile для повышения надежности релизов.',
      'Обновил базу знаний и инструкции, сократившие время обучения новых пользователей.',
      'Координировал аналитиков, разработчиков и тестировщиков при обновлениях систем.',
      'Формировал технические задания и согласовывал требования с заказчиками.',
    ],
  },
  {
    period: 'авг 2019 — май 2020',
    role: 'Оператор технической поддержки',
    company: 'ICL Services',
    context: 'Информационные технологии · системная интеграция · интернет',
    bullets: [
      'Обрабатывал до 50 заявок ежедневно и около 5 массовых ошибок в месяц при 100% соблюдении SLA.',
      'Проводил анализ корневых причин, снижая повторные инциденты.',
      'Вел базу знаний и обучил 3 новых сотрудников.',
    ],
  },
];

const skillGroups: SkillGroup[] = [
  {
    number: '01',
    title: 'Delivery',
    description: 'От первой встречи до передачи результата в эксплуатацию.',
    items: ['Agile / Scrum / Kanban', 'Waterfall', 'Полный цикл: pre-sale — продакшн', 'Управление изменениями'],
    icon: Workflow,
  },
  {
    number: '02',
    title: 'Operations',
    description: 'Порядок в задачах, сроках, рисках и коммуникации.',
    items: ['Бюджетирование', 'Управление рисками', 'Оптимизация процессов', 'Аналитическое мышление'],
    icon: Target,
  },
  {
    number: '03',
    title: 'Tools & people',
    description: 'Синхронизирую команды и делаю прогресс видимым.',
    items: ['Jira / Confluence', 'Redmine / Service Desk', 'MS Office', 'Лидерство и командная работа'],
    icon: Users,
  },
];

const metrics = [
  { value: '100%', label: 'проектов завершено в срок', detail: 'в текущей роли', tone: 'lime' },
  { value: '1 500', label: 'пользователей системы учета', detail: 'внедрение за 6 месяцев', tone: 'blue' },
  { value: '15', label: 'человек в команде', detail: 'кросс-функциональная координация', tone: 'orange' },
  { value: '50', label: 'заявок в день', detail: 'опыт в технической поддержке', tone: 'mint' },
];

const cvPath = `${import.meta.env.BASE_URL}Evgenij_Curaev_CV_Project_Manager_hirify.pdf`;
const photoPath = `${import.meta.env.BASE_URL}f-studio-29-optimized.jpg`;

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openExperience, setOpenExperience] = useState(0);
  const [activeSection, setActiveSection] = useState('about');

  useEffect(() => {
    const revealItems = document.querySelectorAll<HTMLElement>('.reveal');

    if (typeof IntersectionObserver === 'undefined') {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return;
    }

    const revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );

    revealItems.forEach((item) => revealObserver.observe(item));

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { rootMargin: '-25% 0px -65% 0px' },
    );

    ['about', 'experience', 'project', 'skills', 'contact'].forEach((id) => {
      const section = document.getElementById(id);
      if (section) sectionObserver.observe(section);
    });

    return () => {
      revealObserver.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="site-shell">
      <header className="site-header">
        <a className="brand" href="#top" onClick={closeMenu} aria-label="На главную">
          <span className="brand-mark">ЕЧ</span>
          <span className="brand-copy">
            <strong>Евгений Чураев</strong>
            <small>Project Manager</small>
          </span>
        </a>

        <nav className={`main-nav ${menuOpen ? 'is-open' : ''}`} aria-label="Основная навигация">
          {navigation.map((item) => (
            <a
              key={item.href}
              className={activeSection === item.href.slice(1) ? 'active' : ''}
              href={item.href}
              onClick={closeMenu}
            >
              {item.label}
            </a>
          ))}
          <a className="nav-download" href={cvPath} download>
            CV <Download size={15} strokeWidth={2.2} />
          </a>
        </nav>

        <button
          className="menu-toggle"
          type="button"
          onClick={() => setMenuOpen((value) => !value)}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </header>

      <main>
        <section className="hero page-section" id="top">
          <div className="hero-grid">
            <div className="hero-copy reveal">
              <p className="eyebrow"><span className="eyebrow-line" /> IT PROJECT MANAGEMENT</p>
              <h1>Проекты,<br /><em>которые</em> движутся<br />вперёд.</h1>
              <p className="hero-description">
                Управляю полным циклом ИТ-проектов: от формулировки цели и работы с командой до измеримого результата.
              </p>
              <div className="hero-actions">
                <a className="button button-primary" href="#experience">
                  Смотреть опыт <ArrowDownRight size={18} />
                </a>
                <a className="button button-ghost" href={cvPath} download>
                  Скачать CV <Download size={17} />
                </a>
              </div>
              <div className="hero-contact-row">
                <a href="mailto:makentoshgh@gmail.com"><Mail size={16} /> makentoshgh@gmail.com</a>
                <a href="https://t.me/honky_tonc" target="_blank" rel="noreferrer"><Send size={16} /> Telegram</a>
              </div>
            </div>

            <div className="hero-visual reveal reveal-delay-1">
              <div className="hero-orbit orbit-one" />
              <div className="hero-orbit orbit-two" />
              <div className="portrait-frame">
                <img src={photoPath} alt="Евгений Чураев в студии" onError={(event) => { event.currentTarget.style.display = 'none'; }} />
                <div className="portrait-caption">
                  <span>01</span>
                  <span>Казань · Россия</span>
                </div>
              </div>
              <div className="hero-stamp"><Sparkles size={15} /> HUMAN + SYSTEMS</div>
              <div className="hero-note">
                <span className="note-dot" />
                <strong>7 лет</strong>
                <small>в IT и системной интеграции</small>
              </div>
            </div>
          </div>
          <div className="hero-footer reveal reveal-delay-2">
            <span>SCROLL TO EXPLORE</span>
            <span className="scroll-line" />
            <span>01 / 05</span>
          </div>
        </section>

        <section className="about page-section section-light" id="about">
          <div className="section-heading reveal">
            <p className="eyebrow"><span className="eyebrow-line" /> ABOUT ME</p>
            <span className="section-index">01</span>
          </div>
          <div className="about-grid">
            <h2 className="reveal">Системность,<br /><span>за которой</span><br />виден человек.</h2>
            <div className="about-content reveal reveal-delay-1">
              <p className="about-lead">
                Я превращаю сложные ИТ-задачи в понятный маршрут: с ясными целями, прозрачным прогрессом и результатом, который можно передать в работу.
              </p>
              <p>
                В моём опыте — автоматизация бизнес-процессов, системная интеграция, электронный документооборот и управление командами. Мне важно удерживать баланс между стратегией, деталями и людьми, которые создают продукт.
              </p>
              <div className="about-meta">
                <div><MapPin size={18} /><span>Казань, Россия</span></div>
                <div><BriefcaseBusiness size={18} /><span>Project Manager</span></div>
              </div>
            </div>
          </div>
          <div className="value-row reveal reveal-delay-2">
            <div className="value-card"><span>01</span><strong>Ясность</strong><p>Цели и зоны ответственности понятны всей команде.</p></div>
            <div className="value-card"><span>02</span><strong>Ритм</strong><p>Спринты, контроль и регулярная связь двигают проект.</p></div>
            <div className="value-card"><span>03</span><strong>Доверие</strong><p>Открытая коммуникация помогает принимать решения вовремя.</p></div>
          </div>
        </section>

        <section className="metrics-section page-section" aria-label="Ключевые результаты">
          <div className="metrics-grid">
            {metrics.map((metric, index) => (
              <article className={`metric-card metric-${metric.tone} reveal reveal-delay-${(index % 3) + 1}`} key={metric.value}>
                <span className="metric-number">{metric.value}</span>
                <strong>{metric.label}</strong>
                <small>{metric.detail}</small>
              </article>
            ))}
          </div>
        </section>

        <section className="experience page-section" id="experience">
          <div className="section-heading reveal">
            <p className="eyebrow"><span className="eyebrow-line" /> EXPERIENCE</p>
            <span className="section-index">02</span>
          </div>
          <div className="section-intro reveal">
            <h2>Карьерный путь<br /><span>через результат.</span></h2>
            <p>От технической поддержки до управления ИТ-проектами и кросс-функциональными командами.</p>
          </div>
          <div className="timeline">
            {experiences.map((experience, index) => {
              const isOpen = openExperience === index;
              return (
                <article className={`experience-card reveal ${isOpen ? 'is-open' : ''}`} key={experience.company}>
                  <button className="experience-trigger" type="button" onClick={() => setOpenExperience(isOpen ? -1 : index)} aria-expanded={isOpen}>
                    <span className="timeline-marker">0{index + 1}</span>
                    <span className="experience-heading">
                      <span className="experience-period"><CalendarDays size={15} /> {experience.period}</span>
                      <strong>{experience.role}</strong>
                      <span className="experience-company">{experience.company}</span>
                    </span>
                    <span className="experience-toggle"><ChevronDown size={21} /></span>
                  </button>
                  <div className="experience-details">
                    <p className="experience-context">{experience.context}</p>
                    <ul>
                      {experience.bullets.map((bullet) => <li key={bullet}><Check size={16} /> <span>{bullet}</span></li>)}
                    </ul>
                  </div>
                </article>
              );
            })}
          </div>
        </section>

        <section className="project page-section section-accent" id="project">
          <div className="section-heading section-heading-dark reveal">
            <p className="eyebrow"><span className="eyebrow-line" /> FEATURED PROJECT</p>
            <span className="section-index">03</span>
          </div>
          <div className="project-layout">
            <div className="project-title reveal">
              <span className="project-kicker">май 2024 — дек 2024</span>
              <h2>Электронный<br /><em>документооборот</em></h2>
              <a className="project-link" href="https://vill2seat.github.io/project1/" target="_blank" rel="noreferrer">
                Открыть кейс <ArrowUpRight size={18} />
              </a>
            </div>
            <div className="project-content reveal reveal-delay-1">
              <p className="project-lead">Реализация системы электронного документооборота на существующей платформе и внедрение заказчику.</p>
              <div className="project-facts">
                <div><span>Роль</span><strong>Организация работ</strong></div>
                <div><span>Фокус</span><strong>Scope · MVP · интеграция</strong></div>
                <div><span>Результат</span><strong>Передача в эксплуатацию</strong></div>
              </div>
            </div>
          </div>
          <div className="project-steps reveal reveal-delay-2">
            <div className="project-step"><span>01</span><strong>Старт</strong><small>Цель, идентификация, устав проекта, управление изменениями</small></div>
            <div className="project-step"><span>02</span><strong>Планирование</strong><small>Содержание проекта и выбор жизненного цикла</small></div>
            <div className="project-step"><span>03</span><strong>Поставка</strong><small>MVP, проектирование и интеграция</small></div>
            <div className="project-step"><span>04</span><strong>Завершение</strong><small>KPI, Cycle time и передача в эксплуатацию</small></div>
          </div>
        </section>

        <section className="skills page-section section-light" id="skills">
          <div className="section-heading reveal">
            <p className="eyebrow"><span className="eyebrow-line" /> SKILLS & EXPERTISE</p>
            <span className="section-index">04</span>
          </div>
          <div className="section-intro skills-intro reveal">
            <h2>Инструменты —<br /><span>часть системы.</span></h2>
            <p>Сочетаю практики управления, рабочие инструменты и внимание к команде, чтобы проект оставался управляемым на каждом этапе.</p>
          </div>
          <div className="skills-grid">
            {skillGroups.map((group, index) => {
              const Icon = group.icon;
              return (
                <article className={`skill-card reveal reveal-delay-${index + 1}`} key={group.title}>
                  <div className="skill-card-top"><span>{group.number}</span><Icon size={22} /></div>
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                  <ul>{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
                </article>
              );
            })}
          </div>
          <div className="education-card reveal">
            <div className="education-icon"><Globe2 size={24} /></div>
            <div><span className="eyebrow">EDUCATION</span><h3>Инженерно-технологический</h3><p>Елабужский институт Казанского (Приволжского) федерального университета</p></div>
            <span className="education-year">Высшее образование</span>
          </div>
        </section>

        <section className="contact page-section" id="contact">
          <div className="contact-glow" />
          <div className="section-heading reveal">
            <p className="eyebrow"><span className="eyebrow-line" /> CONTACT</p>
            <span className="section-index">05</span>
          </div>
          <div className="contact-layout">
            <div className="contact-copy reveal">
              <h2>Давайте соберём<br /><em>следующий</em> проект.</h2>
              <p>Открыт к профессиональному общению о проектах, системной интеграции и задачах, где важны люди, структура и движение к результату.</p>
              <a className="button button-primary" href="mailto:makentoshgh@gmail.com">Написать мне <ArrowUpRight size={18} /></a>
            </div>
            <div className="contact-links reveal reveal-delay-1">
              <a href="mailto:makentoshgh@gmail.com"><span><Mail size={20} /></span><div><small>Email</small><strong>makentoshgh@gmail.com</strong></div><ArrowUpRight size={17} /></a>
              <a href="tel:+79867136840"><span><Phone size={20} /></span><div><small>Телефон</small><strong>+7 (986) 713-68-40</strong></div><ArrowUpRight size={17} /></a>
              <a href="https://t.me/honky_tonc" target="_blank" rel="noreferrer"><span><Send size={20} /></span><div><small>Telegram</small><strong>@honky_tonc</strong></div><ArrowUpRight size={17} /></a>
              <a href="https://github.com/Vill2seat" target="_blank" rel="noreferrer"><span><Github size={20} /></span><div><small>GitHub</small><strong>github.com/Vill2seat</strong></div><ArrowUpRight size={17} /></a>
            </div>
          </div>
          <footer className="site-footer"><span>ЕЧ / 2026</span><span>Project Manager · Kazan, Russia</span><a href="#top">Наверх <ArrowUpRight size={15} /></a></footer>
        </section>
      </main>
    </div>
  );
}

export default App;
