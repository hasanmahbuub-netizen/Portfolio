import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [currentDate, setCurrentDate] = useState('');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    const date = new Date().toLocaleDateString('en-US', options);
    setCurrentDate(date.toUpperCase());
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      setScrollProgress(progress);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add('is-visible');
        });
      },
      { threshold: 0.1, rootMargin: '0px 0px -40px 0px' }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setIsMenuOpen(false);
  };

  return (
    <>
      <div className="scroll-progress">
        <div className="scroll-progress__bar" style={{ width: `${scrollProgress}%` }} />
      </div>

      <div className={`overlay ${isMenuOpen ? 'open' : ''}`} onClick={() => setIsMenuOpen(false)}></div>

      {/* Off-Canvas Sidebar (Mobile) */}
      <aside className={`tablet-sidebar ${isMenuOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <div className="sidebar-logo">Mahbub<span className="dot">.</span></div>
          <button className="close-btn" onClick={() => setIsMenuOpen(false)} aria-label="Close">✕</button>
        </div>
        <nav className="sidebar-menu">
          <button className="sidebar-menu__item" onClick={() => scrollToSection('story')}>
            <span className="sidebar-menu__num">I.</span> The Origin
          </button>
          <button className="sidebar-menu__item" onClick={() => scrollToSection('kitty-imports')}>
            <span className="sidebar-menu__num">II.</span> Distribution
          </button>
          <button className="sidebar-menu__item" onClick={() => scrollToSection('growth-marketing')}>
            <span className="sidebar-menu__num">III.</span> Performance
          </button>
          <button className="sidebar-menu__item" onClick={() => scrollToSection('projects')}>
            <span className="sidebar-menu__num">IV.</span> The Ventures
          </button>
          <button className="sidebar-menu__item" onClick={() => scrollToSection('how-i-build')}>
            <span className="sidebar-menu__num">V.</span> The Method
          </button>
          <button className="sidebar-menu__item" onClick={() => scrollToSection('contact')}>
            <span className="sidebar-menu__num">VI.</span> Dispatches
          </button>
        </nav>
        <div className="sidebar-footer">
          <p>"Founder-operator by trade. Systems-builder by conviction. Reporting from Dhaka."</p>
          <button className="subscribe-btn" onClick={() => scrollToSection('contact')}>Send a Dispatch</button>
        </div>
      </aside>

      <div className="app-container">

        {/* Sticky Dateline Nav */}
        <nav className="top-nav">
          <button className="top-nav__brand" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            Mahbub<span className="dot">.</span>
          </button>
          <div className="top-nav__links">
            <button className="top-nav__link" onClick={() => scrollToSection('story')}>Origin</button>
            <button className="top-nav__link" onClick={() => scrollToSection('kitty-imports')}>Distribution</button>
            <button className="top-nav__link" onClick={() => scrollToSection('projects')}>Ventures</button>
            <button className="top-nav__link" onClick={() => scrollToSection('how-i-build')}>Method</button>
          </div>
          <button className="top-nav__cta" onClick={() => scrollToSection('contact')}>Send Dispatch →</button>
          <button className="hamburger-btn" onClick={() => setIsMenuOpen(true)} aria-label="Open menu">☰ MENU</button>
        </nav>

        {/* Telegraph Ticker */}
        <div className="ticker-wrap">
          <div className="ticker">
            <span className="ticker__item">EXCLUSIVE <span>Pet brand scaled from 0 → 300+ retail stores nationwide</span></span>
            <span className="ticker__sep">✦</span>
            <span className="ticker__item">FIGURES <span>Revenue of ৳1Cr+ ($90K+) generated in cumulative sales</span></span>
            <span className="ticker__sep">✦</span>
            <span className="ticker__item">BULLETIN <span>3.1× return on Meta ad spend achieved through iteration</span></span>
            <span className="ticker__sep">✦</span>
            <span className="ticker__item">DISPATCH <span>Five digital products shipped across AI, fintech, e-commerce</span></span>
            <span className="ticker__sep">✦</span>
            <span className="ticker__item">LATEST <span>Building AI agents that replace repetitive knowledge work</span></span>
            <span className="ticker__sep">✦</span>
          </div>
        </div>

        {/* Masthead */}
        <header className="masthead">
          <div className="masthead-topbar">
            <div>
              <strong>Vol. I · Issue 001</strong>
              Est. 2026 · Weekly Edition
            </div>
            <div>
              <strong>{currentDate}</strong>
              Late Edition · Two Rupees
            </div>
            <div>
              <strong>Dhaka · Bangladesh</strong>
              Reporting from Mirpur
            </div>
          </div>
          <h1 className="masthead-title">The Mahbub Chronicle<span className="amp">.</span></h1>
          <div className="masthead-motto">Documenting one man's rebellion against sloppy execution</div>
          <div className="masthead-subtitle">Business · Products · AI Systems · Since 2001</div>
        </header>

        {/* FRONT PAGE */}
        <section className="front-page reveal">
          <div className="front-page__lead">
            <div className="front-page__kicker">The Front Page · Above the Fold</div>
            <h2 className="front-page__headline">
              Founder scales pet brand to <span className="accent">300 stores</span>, now builds AI to replace <em>himself.</em>
            </h2>
            <p className="front-page__dek">
              A 24-year-old operator from Mirpur explains how standing in petshops taught him more than a business school ever could — and why he's now betting his career on digital employees.
            </p>
            <div className="byline">
              By <strong>Mahbub Hasan Anik</strong> · Founder & Operator · Special to The Chronicle
            </div>

            <div className="front-page__body multi-column-2">
              <p>
                <span className="drop-cap">I</span>'m Mahbub. I'm 24. I finish my BBA this year — and while everyone else is polishing their CVs, I'm running multiple ventures out of Dhaka.
              </p>
              <p>
                I scaled a pet food brand from zero to 300 retail stores. I generated ৳1 crore in cumulative revenue. I pulled 3.1× on ad spend when most of the market couldn't clear 1.5×. I've shipped five products across fintech, AI, e-commerce, and Islamic tech.
              </p>
              <p>
                None of that came from a slide deck. It came from petshops in Chittagong. From ad accounts at 2 a.m. From partnership calls that went nowhere and then, one day, went somewhere. And now, all of it is fuel for what I'm building next.
              </p>
              <p>
                <strong>AI agents that don't just automate work — they eliminate the need for it entirely.</strong>
              </p>
            </div>

            <div className="front-page__cta-row">
              <button className="btn btn-primary" onClick={() => scrollToSection('projects')}>
                Turn to the Ventures →
              </button>
              <button className="btn btn-secondary" onClick={() => scrollToSection('contact')}>
                Send a Dispatch
              </button>
            </div>
          </div>

          <aside className="front-page__aside">
            {/* Portrait (Harry Potter breathing photo) */}
            <div className="portrait-frame">
              <div className="stamp stamp--available">Available</div>
              <img src="/author_portrait.png?v=5" alt="Portrait of Mahbub Hasan Anik" className="portrait-photo" />
              <div className="portrait-caption">
                <strong>Mahbub Hasan Anik</strong>
                Photographed at press · Est. 2001
              </div>
            </div>

            {/* Weather Box */}
            <div className="weather-box">
              <div className="weather-box__icon">☁︎</div>
              <div className="weather-box__temp">32°C · Humid</div>
              <div className="weather-box__desc">Dhaka · Monsoon warnings</div>
            </div>

            {/* In this issue */}
            <div className="in-this-issue">
              <h3>In This Issue</h3>
              <ol>
                <li onClick={() => scrollToSection('story')}>
                  <span className="pg">Pg. 02</span>
                  <span>The Origin Story</span>
                  <span className="dots"></span>
                </li>
                <li onClick={() => scrollToSection('kitty-imports')}>
                  <span className="pg">Pg. 05</span>
                  <span>0 → 300 Stores</span>
                  <span className="dots"></span>
                </li>
                <li onClick={() => scrollToSection('growth-marketing')}>
                  <span className="pg">Pg. 07</span>
                  <span>The 3.1× Campaign</span>
                  <span className="dots"></span>
                </li>
                <li onClick={() => scrollToSection('projects')}>
                  <span className="pg">Pg. 11</span>
                  <span>Six Ventures in Play</span>
                  <span className="dots"></span>
                </li>
                <li onClick={() => scrollToSection('how-i-build')}>
                  <span className="pg">Pg. 14</span>
                  <span>Four Rules I Follow</span>
                  <span className="dots"></span>
                </li>
                <li onClick={() => scrollToSection('contact')}>
                  <span className="pg">Pg. 20</span>
                  <span>Send a Dispatch</span>
                  <span className="dots"></span>
                </li>
              </ol>
            </div>
          </aside>
        </section>

        {/* LEDGER — The Record */}
        <section className="ledger-row reveal">
          <div className="ledger-cell">
            <div className="ledger-cell__num">300+</div>
            <div className="ledger-cell__label">Retail Stores</div>
          </div>
          <div className="ledger-cell">
            <div className="ledger-cell__num">৳1Cr+</div>
            <div className="ledger-cell__label">Revenue Booked</div>
          </div>
          <div className="ledger-cell">
            <div className="ledger-cell__num">3.1×</div>
            <div className="ledger-cell__label">Return on Ad Spend</div>
          </div>
          <div className="ledger-cell">
            <div className="ledger-cell__num">5+</div>
            <div className="ledger-cell__label">Products Shipped</div>
          </div>
        </section>

        <main className="editorial-flow">

          {/* PAGE 02 — Origin */}
          <section id="story" className="editorial-section reveal">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Page 02 · Chapter The First · Origin</span>
            </div>
            <h2 className="section-title">How I Actually Learned Business</h2>

            <div className="chapter">
              <p className="lede">
                Not from a textbook slide, dear reader. From standing in pet shops across Dhaka — watching retailers decide, in real time, whether they trusted us with their shelf.
              </p>

              <p>
                <span className="drop-cap">M</span>y BBA taught me theory. The petshops taught me consequence. I watched good products sit on shelves because the packaging looked cheap. I watched retailers politely refuse a second meeting because we'd missed one delivery date the month before.
              </p>
              <p>
                None of that was in my coursework. But it mattered — and it still does — more than everything that was. Because behind every dashboard and every slide, there is a shopkeeper deciding whether to trust you.
              </p>

              <div className="callout">
                Companies don't fail because they had <strong>bad ideas.</strong> They fail because they can't <strong>actually execute.</strong> Not one has ever failed for lack of dreams. Many have failed for lack of delivery.
              </div>
            </div>

            <div className="pull-quote-large">
              The winners aren't the ones with the smartest ideas. They're the ones who build systems that work even when the founder isn't in the room.
            </div>

            <div className="chapter">
              <p>
                A great product with broken delivery dies. A brilliant campaign with nothing in stock fails. An innovative service with chaotic operations fails, no matter how eloquently pitched.
              </p>
              <p style={{ fontFamily: 'var(--font-italic)', fontStyle: 'italic', fontSize: '1.15rem', textAlign: 'center' }}>
                That became the lens I have looked at everything through, ever since.
              </p>
            </div>
          </section>

          <div className="ornament-rule">✦ ✦ ✦</div>

          {/* PAGE 05 — Kitty Imports (Dark) */}
          <section id="kitty-imports" className="bg-dark reveal">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Page 05 · Chapter The Second · Distribution</span>
            </div>
            <h2 className="section-title">From Zero to Three Hundred Stores</h2>

            <div className="chapter">
              <p className="lede">
                An account of one distributor's slow march across Bangladesh, one petshop at a time.
              </p>
              <p>
                <span className="drop-cap">W</span>hen I joined Kitty Imports, we distributed two pet brands — Emily Pets and Diyouke — with zero retail presence. Most people in my seat would have burned money on Facebook ads chasing awareness. I did not.
              </p>
              <p>
                I went to petshops. Dozens of them. First in Dhaka, then Chittagong. I mapped every store, learned the margins retailers actually needed, and figured out which products moved and which sat lonely on shelves.
              </p>
              <p>
                One shop owner told me Emily Pets sat unmoved because customers had never heard the brand. Another told me Diyouke's price point missed his customer's wallet. A third said, quite bluntly, that the packaging looked cheap. Every conversation taught me something the dashboard never could.
              </p>
            </div>

            <div className="growth-showcase">
              <div className="growth-metric">
                <div className="growth-metric__number">300+</div>
                <div className="growth-metric__label">Retail Stores Nationwide</div>
              </div>
              <div className="growth-metric">
                <div className="growth-metric__number">৳1Cr+</div>
                <div className="growth-metric__label">Cumulative Revenue</div>
              </div>
              <div className="growth-metric">
                <div className="growth-metric__number">№ 1</div>
                <div className="growth-metric__label">Fastest-Growing Pet Brand</div>
              </div>
            </div>

            <p style={{ maxWidth: '780px', margin: '3rem auto 0', textAlign: 'center', fontFamily: 'var(--font-italic)', fontStyle: 'italic', fontSize: '1.15rem', color: 'rgba(237,227,201,0.85)' }}>
              The truth is simpler than any marketing-genius story: I spoke with more retailers than anyone else was willing to. I made sure we could deliver. I made sure the margins worked. I kept showing up. Store 1. Store 5. Store 50. Store 300. At the end, we had a distribution network worth defending.
            </p>
          </section>

          {/* CLASSIFIED STRIP — In the margins */}
          <div className="classified-strip reveal">
            <div className="classified">
              <h4>Wanted</h4>
              <p>Founders willing to obsess over execution. No dreamers.</p>
            </div>
            <div className="classified">
              <h4>For Sale</h4>
              <p>My old excuses. Never used. Slightly aged.</p>
            </div>
            <div className="classified">
              <h4>Notice</h4>
              <p>Vanity metrics being audited nightly. Bring receipts.</p>
            </div>
            <div className="classified">
              <h4>Lost</h4>
              <p>Any belief that reach equals revenue. Reward: none.</p>
            </div>
          </div>

          {/* PAGE 07 / 09 — TWO COLUMN STORY */}
          <div id="growth-marketing" className="story-grid-2 reveal">
            <section>
              <span className="eyebrow">Page 07 · Performance</span>
              <h2>The Advertisement That Actually Worked</h2>
              <p>
                While building distribution, I ran Meta ads for Kitty Imports. Most campaigns looked fine on paper — decent reach, decent engagement, dashboard numbers that told a comfortable story.
              </p>
              <p>But revenue would not move.</p>
              <p>
                So I stopped asking the wrong question. Instead of <em>"how much reach?"</em> I asked: <strong>what is actually happening with the money we spend?</strong>
              </p>
              <p>
                One campaign got tons of impressions but nobody bought. Killed it. Another had lower reach but people were checking out. Doubled down. I tested audience segments. I killed what did not convert. I scaled what did.
              </p>
              <div className="story-highlight">
                One campaign pulled 3.1× ROAS. Three taka in, ten taka out.
              </div>
              <p>
                That was not luck. It was measuring the only thing that mattered — <em>did someone actually buy?</em> Most marketers celebrate reach. I celebrated revenue. There is a difference.
              </p>
            </section>

            <section>
              <span className="eyebrow">Page 09 · Automation</span>
              <h2>Why I Stopped Thinking About Automation</h2>
              <p>
                At Qualifie, I built partnerships with universities and organizations. I kept noticing the same pattern across every team, every company, every industry.
              </p>
              <p>
                Researchers manually finding decision-makers — for days. Salespeople retyping lead data into spreadsheets. Account managers hand-preparing weekly reports at midnight.
              </p>
              <p>Different companies. Same repetitive work. One evening I wrote a question in my notebook, then underlined it twice:</p>

              <blockquote>
                Why is a human doing this if software can already do it?
              </blockquote>

              <p>
                Most people say "automation" and mean <em>do the work faster.</em> I started thinking about something else. Not faster. <strong>Gone entirely.</strong>
              </p>
              <p>
                A human researching companies is bound by the hours in a day. An AI agent doesn't sleep, doesn't forget, doesn't get tired. That's not automation — that's <strong>hiring a digital employee.</strong>
              </p>
            </section>
          </div>

          <div className="ornament-rule">✦ ✦ ✦</div>

          {/* PAGE 11 — Projects */}
          <section id="projects" className="editorial-section reveal">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Page 11 · Portfolio · The Ventures</span>
            </div>
            <h2 className="section-title">Ventures Presently in Play</h2>
            <p className="projects-intro">
              Six products across AI, fintech, e-commerce, spiritual tech, and career platforms. Each began with a real problem I witnessed being poorly solved. Every one is live.
            </p>

            <div className="projects-grid">

              {/* MEEK — TALL FEATURED HERO */}
              <a href="https://joinmeek.vercel.app" target="_blank" rel="noopener noreferrer" className="project-card project-card--meek">
                <div className="project-card__media">
                  <span className="project-card__status">Live · The Feature</span>
                  <img src="/meek.png" alt="Meek App" className="project-card__img" />
                </div>
                <div className="project-card__content">
                  <span className="project-card__tag">Spiritual Technology</span>
                  <h3 className="project-card__title">Meek</h3>
                  <p className="project-card__desc">
                    Islamic learning built for depth, not screen time. Quranic recitation feedback, fiqh guidance, tafsir — designed to make you more thoughtful, not more distracted. Most apps compete for your attention. This one competes for your character. Built on Next.js, Supabase, Vercel.
                  </p>
                  <span className="project-card__link">Visit joinmeek <span className="arrow">→</span></span>
                </div>
              </a>

              {/* KHAO SAN — FEATURED HOSPITALITY */}
              <a href="https://khao-san.vercel.app" target="_blank" rel="noopener noreferrer" className="project-card project-card--khaosan">
                <div className="project-card__media">
                  <span className="project-card__status">Live · Proposed Dev</span>
                  <img src="/khao_san.png" alt="Khao San Restaurant" className="project-card__img" />
                </div>
                <div className="project-card__content">
                  <span className="project-card__tag">Hospitality · Experience</span>
                  <h3 className="project-card__title">Khao San</h3>
                  <p className="project-card__desc">
                    Bangkok’s fiercest street food corners, quietly elevated in Dhaka. Atmosphere-driven digital dining experience built for Gulshan, Dhanmondi, and Uttara flagships — featuring interactive menu spreads, table reservations, and digital gift cards.
                  </p>
                  <span className="project-card__link">Visit khao-san.vercel.app <span className="arrow">→</span></span>
                </div>
              </a>

              {/* KUMO — WIDE FEATURED HERO */}
              <a href="https://kumooshop.vercel.app" target="_blank" rel="noopener noreferrer" className="project-card project-card--kumo">
                <div className="project-card__media">
                  <span className="project-card__status">Live · The Exclusive</span>
                  <img src="/kumoo.png" alt="KUMO Shop" className="project-card__img" />
                </div>
                <div className="project-card__body">
                  <span className="project-card__tag">E-Commerce · Craft</span>
                  <h3 className="project-card__title">KUMO</h3>
                  <p className="project-card__desc">
                    A friend makes remarkable handmade crochet plushies. Most e-commerce templates would bury the craft. This one puts it on display — complete with a 3D "squeeze" interaction so customers can feel the softness of the plushie before they buy it. Craft first, transaction second.
                  </p>
                  <span className="project-card__link">Visit KUMO shop <span className="arrow">→</span></span>
                </div>
              </a>

              {/* BISHOD */}
              <a href="https://bishod.lovable.app" target="_blank" rel="noopener noreferrer" className="project-card project-card--bishod">
                <div className="project-card__media">
                  <span className="project-card__status">Live</span>
                  <img src="/bishod.png" alt="Bishod App" className="project-card__img" />
                </div>
                <div className="project-card__content">
                  <span className="project-card__tag">Financial Technology</span>
                  <h3 className="project-card__title">Bishod</h3>
                  <p className="project-card__desc">
                    A financial comparison tool for the Bangladeshi banking sector. Side-by-side. Real rates. Real fees. No spin.
                  </p>
                  <span className="project-card__link">Visit Bishod <span className="arrow">→</span></span>
                </div>
              </a>

              {/* AI AGENT */}
              <a href="https://github.com/hasanmahbuub-netizen/Agent" target="_blank" rel="noopener noreferrer" className="project-card project-card--ai">
                <div className="project-card__media">
                  <span className="project-card__status">Live</span>
                  <img src="/ai_agent.png?v=4" alt="AI Lead Gen Agent" className="project-card__img" />
                </div>
                <div className="project-card__content">
                  <span className="project-card__tag">AI Infrastructure</span>
                  <h3 className="project-card__title">Lead-Gen Agent</h3>
                  <p className="project-card__desc">
                    Finds companies, pulls decision-maker data, scores leads, flags what matters. 24/7. Forgets nothing. OpenRouter + Supabase.
                  </p>
                  <span className="project-card__link">Source on GitHub <span className="arrow">→</span></span>
                </div>
              </a>

              {/* HUSTL */}
              <a href="https://hustl.now" target="_blank" rel="noopener noreferrer" className="project-card project-card--hustl">
                <div className="project-card__media">
                  <span className="project-card__status">Live</span>
                  <img src="/hustl.png?v=3" alt="hustl.now" className="project-card__img" />
                </div>
                <div className="project-card__content">
                  <span className="project-card__tag">Careers · Platform</span>
                  <h3 className="project-card__title">Hustl</h3>
                  <p className="project-card__desc">
                    Internships, jobs, competitions, scholarships — centralized in one place. No gatekeeping. Thousands of students miss opportunities they never even hear about.
                  </p>
                  <span className="project-card__link">Visit hustl.now <span className="arrow">→</span></span>
                </div>
              </a>

              {/* B2B PIPELINE — TEXT-ONLY CASE STUDY */}
              <a href="https://github.com/hasanmahbuub-netizen/Data-automation.git" target="_blank" rel="noopener noreferrer" className="project-card project-card--b2b">
                <div>
                  <span className="project-card__tag">Shuttle BD · Data & Automation</span>
                  <h3 className="project-card__title">
                    The B2B <span className="accent">Pipeline</span> — six months of chaos, turned into signal.
                  </h3>
                  <p className="project-card__desc">
                    At Shuttle BD, I engineered an AI automation using Playwright and Python that scrapes LinkedIn and feeds qualified B2B leads straight into Excel — then rebuilt six months of messy historical rental data into a pipeline that spat out actionable business insight. No agency. No consultants. Just code and one operator who refused to accept spreadsheets built by hand.
                  </p>
                  <span className="project-card__link">Read the Source Code <span className="arrow">→</span></span>
                </div>
                <div className="b2b-metrics">
                  <div>
                    <div className="b2b-metric__num">6 mo.</div>
                    <div className="b2b-metric__label">Data Cleaned</div>
                  </div>
                  <div>
                    <div className="b2b-metric__num">24/7</div>
                    <div className="b2b-metric__label">Scraper Uptime</div>
                  </div>
                  <div>
                    <div className="b2b-metric__num">0</div>
                    <div className="b2b-metric__label">Manual Entries</div>
                  </div>
                  <div>
                    <div className="b2b-metric__num">∞</div>
                    <div className="b2b-metric__label">Leads Possible</div>
                  </div>
                </div>
              </a>

            </div>
          </section>

          <div className="ornament-rule">✦ ✦ ✦</div>

          {/* PAGE 14 — Principles */}
          <section id="how-i-build" className="editorial-section reveal">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Page 14 · The Method · How I Operate</span>
            </div>
            <h2 className="section-title">Four Rules I Actually Follow</h2>

            <div className="principles-grid">
              <div className="principle">
                <span className="principle__num">I.</span>
                <h3 className="principle__title">Solve Real Problems Only</h3>
                <p className="principle__desc">
                  I do not build things because they are clever. I build them because I have experienced the problem — or watched someone else suffer through it repeatedly.
                </p>
              </div>

              <div className="principle">
                <span className="principle__num">II.</span>
                <h3 className="principle__title">Build Systems, Not Jobs</h3>
                <p className="principle__desc">
                  If I am the only one who can make it work, it is not a business — it is a job. Everything I build is designed to run without my personal attendance.
                </p>
              </div>

              <div className="principle">
                <span className="principle__num">III.</span>
                <h3 className="principle__title">Measure Revenue, Not Vanity</h3>
                <p className="principle__desc">
                  For campaigns: revenue per taka spent. For products: are people paying? Vanity metrics are comforting. Revenue is the only truth that keeps the lights on.
                </p>
              </div>

              <div className="principle principle--dark">
                <span className="principle__num">IV.</span>
                <h3 className="principle__title">Move Fast — Never Break Trust</h3>
                <p className="principle__desc">
                  With retail, I could have cut corners to grow faster. I did not. One broken promise with a retailer meant months to earn back the shelf. Trust compounds. Shortcuts do not.
                </p>
              </div>
            </div>
          </section>

          <div className="ornament-rule">✦ ✦ ✦</div>

          {/* WHY IT MATTERS */}
          <section className="editorial-section reveal">
            <div style={{ textAlign: 'center' }}>
              <span className="eyebrow">Editorial · The Author's Edge</span>
            </div>
            <h2 className="section-title">Why This Actually Matters</h2>

            <div className="chapter">
              <p className="lede">
                A note to founders, operators, and would-be collaborators — from one who has stood on both sides of the shelf.
              </p>
              <p>
                <span className="drop-cap">I</span> built 300+ retail relationships before AI became mainstream conversation. I figured out performance marketing through actual testing, not theory. I have seen, up close, what separates the companies that scale from the companies that don't.
              </p>
              <p>
                Now I am applying every ounce of it to AI and digital products. My advantage is not that I am smarter than other founders. It is that I <strong>executed business fundamentals before I began chasing the shiny new technology.</strong>
              </p>
              <div className="callout">
                A great many AI companies today are built by people who have never actually managed a sales team, built a distribution network, or sustained real customer relationships. <strong>I have.</strong> So when I build AI infrastructure, I know what problems it actually needs to solve.
              </div>
            </div>
          </section>

          {/* CONTACT */}
          <section id="contact" className="contact-section reveal">
            <span className="eyebrow">Correspondence · Dispatches</span>
            <h2 className="contact-section__headline">
              Let's build something <span className="accent">that actually works.</span>
            </h2>
            <p className="contact-section__lede">
              Open to high-impact projects, operator partnerships, and honest conversations about building better systems. If you are a founder, investor, or operator with a real problem to solve — write to me.
            </p>

            <div className="contact-links">
              <a href="mailto:mahbub.anik02@gmail.com" className="contact-link">
                <span className="contact-link__label">By Post · Electronic</span>
                <span className="contact-link__value">mahbub.anik02@gmail.com</span>
              </a>
              <a href="https://linkedin.com/in/mahbub-anik" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="contact-link__label">The Professional Register</span>
                <span className="contact-link__value">in/mahbub-anik</span>
              </a>
              <a href="https://facebook.com/mahbub.anik" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="contact-link__label">The Public Square</span>
                <span className="contact-link__value">Mahbub Hasan Anik</span>
              </a>
              <a href="https://instagram.com/mahbub.anik" target="_blank" rel="noopener noreferrer" className="contact-link">
                <span className="contact-link__label">The Illustrated Journal</span>
                <span className="contact-link__value">@mahbub.anik</span>
              </a>
            </div>
          </section>

          {/* FINAL WORD */}
          <section className="final-word reveal">
            <h2 className="final-word__title">The Final Word</h2>
            <p>
              I am 24. Finishing my degree this year. Running multiple ventures out of a small city that most of the world underestimates.
            </p>
            <p>
              Most of what I've learned did not come from classrooms or business books. It came from standing in petshops. Running ad tests at 2 in the morning. Building partnership networks the hard way. Watching, closely, what works and what doesn't.
            </p>
            <p style={{ fontFamily: 'var(--font-italic)', fontStyle: 'italic' }}>
              What I am building next is AI infrastructure that actually makes businesses better — not AI that replaces people, but AI that removes the stupid repetitive work so people may focus on the decisions that matter.
            </p>
            <div className="final-word__signature">Mahbub</div>
            <div className="final-word__location">Dhaka · Bangladesh · Open to Correspondence</div>
          </section>

        </main>

        <footer className="newspaper-footer">
          <p><strong>The Mahbub Chronicle</strong> <span className="colophon-sep">·</span> Est. MMXXVI</p>
          <p>Set in Playfair, IM Fell, Old Standard, Cinzel &amp; Special Elite</p>
          <p>Printed from Mirpur <span className="colophon-sep">·</span> Dhaka <span className="colophon-sep">·</span> Bangladesh</p>
          <p style={{ marginTop: '0.75rem', opacity: 0.7 }}>© 2026 Mahbub Hasan Anik <span className="colophon-sep">·</span> All Rights Reserved <span className="colophon-sep">·</span> Reproduction Without Permission Strictly Forbidden</p>
        </footer>
      </div>
    </>
  );
}

export default App;
