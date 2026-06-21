"use client";

import { FormEvent, useEffect, useState } from "react";

const features = [
  { number: "01", icon: "calendar", title: "Smarter scheduling", copy: "Build conflict-free rosters in minutes. Give every team member one clear view of shifts, swaps, and changes." },
  { number: "02", icon: "clock", title: "Time & attendance", copy: "Turn clock-ins into accurate timecards. Catch late arrivals, overtime, and missed punches before payroll day." },
  { number: "03", icon: "palm", title: "Leave management", copy: "Requests, approvals, and balances finally live in one place — visible to managers and employees alike." },
  { number: "04", icon: "wallet", title: "Payroll, connected", copy: "Move from approved hours to clean payroll outputs, with allowances, deductions, and service charge in the flow." },
  { number: "05", icon: "people", title: "Employee records", copy: "Keep contracts, roles, documents, and employment history organized across every property and department." },
  { number: "06", icon: "chart", title: "Operational clarity", copy: "See labor, attendance, and team trends at a glance — so decisions happen before small issues become expensive ones." },
];

const modules = ["Schedule", "Timecard", "Leave", "Payroll"];

function Mark({ light = false }: { light?: boolean }) {
  return <span className={`mark ${light ? "mark-light" : ""}`} aria-hidden="true"><i /><i /></span>;
}

function Icon({ name }: { name: string }) {
  const common = { width: 24, height: 24, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "calendar") return <svg {...common}><path d="M6 3v3M18 3v3M4 9h16M5 5h14a1 1 0 0 1 1 1v14H4V6a1 1 0 0 1 1-1Z"/><path d="m8 14 2 2 5-5"/></svg>;
  if (name === "clock") return <svg {...common}><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>;
  if (name === "palm") return <svg {...common}><path d="M7 11V6a1.5 1.5 0 0 1 3 0v4M10 9V4.5a1.5 1.5 0 0 1 3 0V10M13 9V6a1.5 1.5 0 0 1 3 0v5M16 10a1.5 1.5 0 0 1 3 0v3c0 5-3 8-8 8-3.5 0-5.5-2-7-5l-1-2a1.6 1.6 0 0 1 2.8-1.5L7 14"/></svg>;
  if (name === "wallet") return <svg {...common}><path d="M4 6.5h14a2 2 0 0 1 2 2V19H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h12"/><path d="M15 11h6v5h-6a2.5 2.5 0 0 1 0-5Z"/></svg>;
  if (name === "people") return <svg {...common}><circle cx="9" cy="8" r="3"/><circle cx="17" cy="9" r="2"/><path d="M3 20c0-4 2-6 6-6s6 2 6 6M15 14c3 0 5 2 5 5"/></svg>;
  return <svg {...common}><path d="M4 19V9M10 19V5M16 19v-7M22 19H2"/><path d="m4 6 6-3 6 6 5-5"/></svg>;
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [activeModule, setActiveModule] = useState("Schedule");

  useEffect(() => {
    document.body.style.overflow = modalOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [modalOpen]);

  function submitDemo(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitted(true);
  }

  return (
    <main>
      <header className="nav-wrap">
        <a className="logo" href="#top" aria-label="Hostd home"><Mark />hostd</a>
        <nav className={menuOpen ? "nav-links open" : "nav-links"} aria-label="Main navigation">
          <a href="#platform" onClick={() => setMenuOpen(false)}>Platform</a>
          <a href="#why-hostd" onClick={() => setMenuOpen(false)}>Why Hostd</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About</a>
          <button className="nav-demo mobile-only" onClick={() => { setModalOpen(true); setMenuOpen(false); }}>Book a demo <span>↗</span></button>
        </nav>
        <button className="nav-demo desktop-only" onClick={() => setModalOpen(true)}>Book a demo <span>↗</span></button>
        <button className="menu-button" aria-label="Toggle menu" aria-expanded={menuOpen} onClick={() => setMenuOpen(!menuOpen)}><span/><span/></button>
      </header>

      <section className="hero" id="top">
        <div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/>
        <div className="hero-copy">
          <p className="eyebrow">THE HOSPITALITY OPERATING SYSTEM</p>
          <h1>Your hotel.<br/><em>Hosted.</em></h1>
          <p className="hero-lede">One place to run your people, payroll, and property — with less admin and a lot more clarity.</p>
          <div className="hero-actions">
            <button className="button button-light" onClick={() => setModalOpen(true)}>See Hostd in action <span>↗</span></button>
            <a className="text-link" href="#platform">Explore the platform <span>↓</span></a>
          </div>
        </div>
        <div className="hero-product" aria-label="Hostd product preview">
          <div className="app-shell">
            <aside className="app-sidebar">
              <div className="app-brand"><Mark light/>hostd</div>
              <div className="side-dot active"/><div className="side-dot"/><div className="side-dot"/><div className="side-dot"/><div className="side-dot short"/>
              <div className="avatar">JM</div>
            </aside>
            <div className="app-main">
              <div className="app-top"><div><small>GOOD MORNING, JAMIE</small><strong>Team schedule</strong></div><button>+ Add shift</button></div>
              <div className="stat-row">
                <div><small>ON SHIFT TODAY</small><b>24</b><span className="green">+ 3</span></div>
                <div><small>LABOR HOURS</small><b>186<sup>h</sup></b><span>this week</span></div>
                <div><small>OPEN SHIFTS</small><b>3</b><span className="orange">Needs action</span></div>
              </div>
              <div className="schedule-card">
                <div className="schedule-head"><b>May 18 – 24</b><span>‹ &nbsp; Today &nbsp; ›</span></div>
                <div className="calendar-grid">
                  {['MON 18','TUE 19','WED 20','THU 21','FRI 22','SAT 23'].map((d,i)=><div className="day" key={d}><small>{d}</small><div className={`shift s${i%3}`}/><div className={`shift pale s${(i+1)%3}`}/></div>)}
                </div>
              </div>
            </div>
          </div>
          <div className="floating-card float-one"><span className="status-dot"/><div><small>Attendance</small><b>98.2%</b></div><em>↑ 4.1%</em></div>
          <div className="floating-card float-two"><div className="clock-icon"><Icon name="clock"/></div><div><small>Clocked in</small><b>22 teammates</b></div></div>
        </div>
        <div className="hero-proof"><span><i>✓</i> One platform, not six</span><span><i>◇</i> Operator-built</span><span><i>⌖</i> PH & SEA native</span></div>
      </section>

      <section className="intro" id="why-hostd">
        <p className="section-kicker">HOSPITALITY IS HARD ENOUGH</p>
        <h2>Your systems shouldn’t<br/>make it <em>harder.</em></h2>
        <p className="intro-copy">Schedules in spreadsheets. Timecards in another app. Leave requests in group chats. Payroll held together by one person who knows how it all works.</p>
        <div className="chaos-list">
          <span className="chaos c1">payroll_final_v8.xlsx</span><span className="chaos c2">“Who approved this leave?”</span><span className="chaos c3">3 missed punches</span><span className="chaos c4">Schedule changed again</span>
        </div>
        <div className="clarity-line"><span>Hostd brings the whole operation together.</span></div>
      </section>

      <section className="features" id="platform">
        <div className="section-heading">
          <div><p className="section-kicker">ONE PLATFORM. EVERY SHIFT.</p><h2>Everything your team needs<br/>to run <em>beautifully.</em></h2></div>
          <p>From the first clock-in to the final payroll run, every moving part stays connected.</p>
        </div>
        <div className="feature-grid">
          {features.map((feature) => <article className="feature-card" key={feature.title}>
            <div className="feature-top"><span>{feature.number}</span><div className="feature-icon"><Icon name={feature.icon}/></div></div>
            <h3>{feature.title}</h3><p>{feature.copy}</p><a href="#demo" onClick={(e) => { e.preventDefault(); setModalOpen(true); }}>Learn more <span>↗</span></a>
          </article>)}
        </div>
      </section>

      <section className="product-story" id="about">
        <div className="story-copy">
          <p className="section-kicker">BUILT FROM THE FLOOR UP</p>
          <h2>Made by people who know<br/>the <em>real shift.</em></h2>
          <p>Hostd wasn’t dreamed up in a boardroom. It was shaped around the realities of hospitality — split shifts, sudden absences, complex pay, and the hundred little decisions behind every smooth guest experience.</p>
          <div className="quote"><Mark/><p>“Technology should disappear into the work — and leave your team more present for the guest.”</p></div>
        </div>
        <div className="module-demo">
          <div className="module-tabs">{modules.map(m => <button key={m} className={activeModule === m ? "active" : ""} onClick={() => setActiveModule(m)}>{m}</button>)}</div>
          <div className="module-screen">
            <div className="module-title"><div><small>HOSTD / {activeModule.toUpperCase()}</small><h3>{activeModule === "Schedule" ? "A week that works." : activeModule === "Timecard" ? "Every hour accounted for." : activeModule === "Leave" ? "Time off, without the chase." : "Payroll without the puzzle."}</h3></div><span className="live-pill">● LIVE</span></div>
            <div className="module-content">
              <div className="module-chart"><span/><span/><span/><span/><span/><span/><span/></div>
              <div className="module-list">
                {["Front Office", "Housekeeping", "Food & Beverage"].map((x,i)=><div key={x}><i className={`person p${i}`}/><span><b>{x}</b><small>{8+i*3} team members</small></span><em>{96-i*2}%</em></div>)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="native-section">
        <div className="native-visual"><div className="sun"/><div className="islands"><i/><i/><i/><i/><i/></div><span>14.5995° N<br/>120.9842° E</span></div>
        <div className="native-copy"><p className="section-kicker">PHILIPPINES & SEA NATIVE</p><h2>Built for here.<br/><em>Ready for everywhere.</em></h2><p>Local compliance isn’t an afterthought. Hostd is designed around how hospitality teams in the Philippines actually hire, schedule, pay, and grow.</p>
          <ul><li><span>✓</span> SSS, PhilHealth & Pag-IBIG ready</li><li><span>✓</span> BIR-conscious payroll workflows</li><li><span>✓</span> Local support, in your timezone</li><li><span>✓</span> Multi-property from day one</li></ul>
        </div>
      </section>

      <section className="cta" id="demo">
        <div className="cta-mark"><Mark light/></div><p className="section-kicker">A BETTER SHIFT STARTS HERE</p><h2>Ready to run hospitality<br/>with <em>less friction?</em></h2><p>See what changes when your entire operation finally speaks the same language.</p><button className="button button-dark" onClick={() => setModalOpen(true)}>Book your personal demo <span>↗</span></button>
      </section>

      <footer><a className="logo footer-logo" href="#top"><Mark light/>hostd</a><p>The platform behind better hospitality.</p><div className="footer-links"><a href="#platform">Platform</a><a href="#why-hostd">Why Hostd</a><a href="mailto:hello@hostd.ph">hello@hostd.ph</a></div><small>© 2026 Hostd. Made in Manila.</small></footer>

      {modalOpen && <div className="modal-backdrop" role="presentation" onMouseDown={(e) => { if (e.target === e.currentTarget) setModalOpen(false); }}>
        <div className="modal" role="dialog" aria-modal="true" aria-labelledby="demo-title">
          <button className="modal-close" aria-label="Close" onClick={() => { setModalOpen(false); setSubmitted(false); }}>×</button>
          {!submitted ? <><p className="section-kicker">PERSONAL PRODUCT TOUR</p><h2 id="demo-title">Let’s make your next shift <em>smoother.</em></h2><p>Tell us a little about your operation and our team will be in touch.</p>
            <form onSubmit={submitDemo}><label>Your name<input required name="name" placeholder="Juan dela Cruz"/></label><label>Work email<input required type="email" name="email" placeholder="juan@hotel.com"/></label><label>Property name<input required name="property" placeholder="Your hotel or group"/></label><button className="button button-dark" type="submit">Request my demo <span>↗</span></button></form></> : <div className="success"><span>✓</span><h2>We’ll be in touch.</h2><p>Thanks for your interest in Hostd. Your operation is already looking a little smoother.</p></div>}
        </div>
      </div>}
    </main>
  );
}
