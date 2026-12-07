const http = require('node:http');

const host = process.env.PORT ? '0.0.0.0' : '127.0.0.1';
const port = Number(process.env.PORT) || 3000;

const server = http.createServer((request, response) => {
  response.writeHead(200, {
    'Content-Type': 'text/html; charset=utf-8',
    'Cache-Control': 'no-store'
  });
  response.end(`<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <meta name="description" content="Emmanuel Kwarteng is an IT Manager and Systems Administrator specializing in IT infrastructure, networking, cybersecurity, and digital health systems.">
  <title>Emmanuel Kwarteng | IT Manager</title>
  <style>
    :root {
      color-scheme: dark;
      --bg: #101714;
      --panel: #18221e;
      --panel-light: #202c26;
      --text: #f2f4ec;
      --muted: #aab8ad;
      --accent: #c4f06a;
      --line: #334139;
    }
    * { box-sizing: border-box; }
    html { scroll-behavior: smooth; }
    body {
      background: var(--bg);
      color: var(--text);
      font-family: Inter, ui-sans-serif, system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      line-height: 1.6;
      margin: 0;
    }
    a { color: inherit; }
    .wrap { margin: 0 auto; max-width: 1120px; padding: 0 28px; }
    .topbar {
      align-items: center;
      border-bottom: 1px solid var(--line);
      display: flex;
      justify-content: space-between;
      min-height: 76px;
    }
    .brand { font-size: .95rem; font-weight: 750; letter-spacing: .06em; text-decoration: none; }
    .brand span { color: var(--accent); }
    nav { align-items: center; display: flex; gap: 27px; }
    nav a { color: var(--muted); font-size: .88rem; text-decoration: none; }
    nav a:hover, nav a:focus-visible { color: var(--accent); }
    .hero {
      align-items: center;
      display: grid;
      gap: 60px;
      grid-template-columns: 1.35fr .65fr;
      min-height: 570px;
      padding-bottom: 80px;
      padding-top: 80px;
    }
    .eyebrow { color: var(--accent); font-size: .78rem; font-weight: 750; letter-spacing: .16em; text-transform: uppercase; }
    h1 { font-size: clamp(3rem, 7vw, 5.7rem); letter-spacing: -.065em; line-height: .98; margin: 18px 0; max-width: 760px; }
    h1 span { color: var(--accent); }
    .hero-copy { color: var(--muted); font-size: 1.08rem; margin: 0; max-width: 650px; }
    .hero-actions { align-items: center; display: flex; flex-wrap: wrap; gap: 20px; margin-top: 30px; }
    .button {
      background: var(--accent);
      border-radius: 5px;
      color: #172012;
      display: inline-block;
      font-size: .9rem;
      font-weight: 750;
      padding: 12px 18px;
      text-decoration: none;
    }
    .button:hover { background: #d7ff8f; }
    .text-link { color: var(--text); font-size: .9rem; text-decoration-color: var(--accent); text-underline-offset: 5px; }
    .hero-card {
      background: radial-gradient(circle at 75% 15%, #c4f06a22, transparent 38%), var(--panel);
      border: 1px solid var(--line);
      border-radius: 12px;
      min-height: 330px;
      overflow: hidden;
      padding: 30px;
      position: relative;
    }
    .hero-card::after {
      border: 1px solid #c4f06a55;
      border-radius: 50%;
      content: "";
      height: 220px;
      position: absolute;
      right: -70px;
      top: -70px;
      width: 220px;
    }
    .initials {
      align-items: center;
      background: var(--accent);
      border-radius: 50%;
      color: #172012;
      display: flex;
      font-size: 2rem;
      font-weight: 800;
      height: 84px;
      justify-content: center;
      letter-spacing: -.06em;
      width: 84px;
    }
    .hero-card h2 { font-size: 1.3rem; margin: 72px 0 4px; }
    .hero-card p { color: var(--muted); margin: 0; }
    .location { color: var(--accent) !important; font-size: .85rem; margin-top: 16px !important; }
    section { padding: 78px 0; }
    .section-heading { align-items: end; display: flex; gap: 24px; justify-content: space-between; margin-bottom: 32px; }
    .section-heading h2 { font-size: clamp(2rem, 4vw, 3rem); letter-spacing: -.05em; line-height: 1.1; margin: 6px 0 0; }
    .section-heading p { color: var(--muted); margin: 0; max-width: 430px; }
    .about-grid { display: grid; gap: 44px; grid-template-columns: .75fr 1.25fr; }
    .about-grid h2 { font-size: 2.4rem; letter-spacing: -.05em; line-height: 1.15; margin: 8px 0; }
    .about-copy { color: var(--muted); font-size: 1.02rem; margin: 0; }
    .about-copy + .about-copy { margin-top: 16px; }
    .stats { border-top: 1px solid var(--line); display: grid; gap: 20px; grid-template-columns: repeat(3, 1fr); margin-top: 30px; padding-top: 20px; }
    .stat strong { color: var(--accent); display: block; font-size: 1.15rem; }
    .stat span { color: var(--muted); font-size: .82rem; }
    .shade { background: #151e19; }
    .skills { display: flex; flex-wrap: wrap; gap: 11px; }
    .skill {
      background: var(--panel-light);
      border: 1px solid var(--line);
      border-radius: 999px;
      color: #dce5db;
      font-size: .9rem;
      padding: 9px 14px;
    }
    .experience-card, .education-card, .research-card {
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 10px;
      padding: 26px;
    }
    .experience-top { align-items: start; display: flex; flex-wrap: wrap; gap: 16px; justify-content: space-between; }
    .experience-top h3, .education-card h3, .research-card h3 { font-size: 1.2rem; margin: 0; }
    .experience-top p, .education-card p, .research-card p { color: var(--muted); margin: 5px 0 0; }
    .tag { color: var(--accent); font-size: .82rem; font-weight: 700; }
    .work-grid { display: grid; gap: 15px; grid-template-columns: repeat(2, 1fr); margin-top: 24px; }
    .work-item { background: var(--panel-light); border-radius: 8px; padding: 20px; }
    .work-item h4 { font-size: 1rem; margin: 0 0 7px; }
    .work-item p { color: var(--muted); font-size: .92rem; margin: 0; }
    .two-column { display: grid; gap: 18px; grid-template-columns: repeat(2, 1fr); }
    .education-card .tag { display: block; margin-bottom: 10px; }
    .certificate-card { margin-top: 18px; }
    .contact {
      align-items: center;
      background: var(--panel);
      border: 1px solid var(--line);
      border-radius: 12px;
      display: flex;
      flex-wrap: wrap;
      gap: 24px;
      justify-content: space-between;
      padding: 32px;
    }
    .contact h2 { font-size: 2rem; letter-spacing: -.04em; margin: 0 0 5px; }
    .contact p { color: var(--muted); margin: 0; }
    .contact-actions { align-items: center; display: flex; flex-wrap: wrap; gap: 18px; }
    .contact-channel {
      align-items: center;
      color: var(--accent);
      display: inline-flex;
      font-weight: 700;
      gap: 9px;
      text-decoration: none;
    }
    .contact-channel:hover { text-decoration: underline; text-underline-offset: 4px; }
    .contact-channel.whatsapp { color: #43d17a; }
    .contact-icon { fill: currentColor; flex: none; height: 21px; width: 21px; }
    footer { border-top: 1px solid var(--line); color: var(--muted); font-size: .84rem; padding: 24px 0; }
    @media (max-width: 760px) {
      .wrap { padding: 0 20px; }
      .topbar { align-items: flex-start; flex-direction: column; gap: 12px; justify-content: center; padding-bottom: 16px; padding-top: 16px; }
      nav { flex-wrap: wrap; gap: 10px 18px; }
      .hero { gap: 32px; grid-template-columns: 1fr; min-height: auto; padding-bottom: 56px; padding-top: 58px; }
      .hero-card { min-height: 260px; }
      .hero-card h2 { margin-top: 42px; }
      section { padding: 58px 0; }
      .about-grid, .two-column { grid-template-columns: 1fr; }
      .section-heading { align-items: flex-start; flex-direction: column; }
    }
    @media (max-width: 480px) {
      .work-grid { grid-template-columns: 1fr; }
      .stats { gap: 12px; }
      .stat span { font-size: .75rem; }
      .contact { align-items: flex-start; flex-direction: column; padding: 24px; }
    }
  </style>
</head>
<body>
  <header class="wrap topbar">
    <a class="brand" href="#home">EK<span>.</span></a>
    <nav aria-label="Main navigation">
      <a href="#about">About</a>
      <a href="#expertise">Expertise</a>
      <a href="#experience">Experience</a>
      <a href="#education">Education</a>
      <a href="#contact">Contact</a>
    </nav>
  </header>
  <main>
    <section class="wrap hero" id="home">
      <div>
        <p class="eyebrow">IT Manager · Systems Administrator</p>
        <h1>Emmanuel<br><span>Kwarteng.</span></h1>
        <p class="hero-copy">I manage reliable, secure technology for people and organisations—with a focus on infrastructure, networking, and digital health systems.</p>
        <div class="hero-actions">
          <a class="button" href="#contact">Get in touch</a>
          <a class="text-link" href="#experience">Explore my experience ↓</a>
        </div>
      </div>
      <aside class="hero-card" aria-label="Professional profile">
        <div class="initials" aria-hidden="true">EK</div>
        <h2>Technology that works for people.</h2>
        <p>IT leadership, practical problem-solving, and thoughtful systems administration.</p>
        <p class="location">Based in Drobo, Ghana</p>
      </aside>
    </section>

    <section class="shade" id="about">
      <div class="wrap about-grid">
        <div>
          <p class="eyebrow">A little about me</p>
          <h2>Keeping essential systems connected and secure.</h2>
        </div>
        <div>
          <p class="about-copy">I am an IT professional with over six years of experience in IT management, systems administration, and IT infrastructure support. I currently serve as IT Manager / Systems Administrator at St. Mary Catholic Hospital, Drobo, Ghana.</p>
          <p class="about-copy">My interests include networking, cybersecurity, server administration, digital health systems, and technology innovation. I am passionate about continuous learning, solving technical challenges, and using technology to improve organisational efficiency.</p>
          <div class="stats" aria-label="Professional highlights">
            <div class="stat"><strong>6+ years</strong><span>IT experience</span></div>
            <div class="stat"><strong>Healthcare</strong><span>Digital systems</span></div>
            <div class="stat"><strong>Ghana</strong><span>Drobo, Bono Region</span></div>
          </div>
        </div>
      </div>
    </section>

    <section class="wrap" id="expertise">
      <div class="section-heading">
        <div><p class="eyebrow">What I work with</p><h2>Areas of expertise</h2></div>
        <p>Hands-on experience supporting infrastructure, users, and the systems organisations depend on.</p>
      </div>
      <div class="skills">
        <span class="skill">IT infrastructure management</span>
        <span class="skill">Network administration</span>
        <span class="skill">Windows Server</span>
        <span class="skill">Active Directory</span>
        <span class="skill">Cybersecurity &amp; IT auditing</span>
        <span class="skill">Microsoft 365</span>
        <span class="skill">Hardware &amp; software support</span>
        <span class="skill">Wireless networking</span>
        <span class="skill">VLANs, switching &amp; routing</span>
        <span class="skill">CCTV &amp; network monitoring</span>
        <span class="skill">LHIMS / GHIMS</span>
        <span class="skill">Backup &amp; disaster recovery</span>
        <span class="skill">IT procurement</span>
      </div>
    </section>

    <section class="shade" id="experience">
      <div class="wrap">
        <div class="section-heading">
          <div><p class="eyebrow">Selected experience</p><h2>Making IT dependable</h2></div>
          <p>Supporting hospital teams with practical technology and reliable day-to-day operations.</p>
        </div>
        <article class="experience-card">
          <div class="experience-top">
            <div>
              <h3>IT Manager / Systems Administrator</h3>
              <p>St. Mary Catholic Hospital · Drobo, Ghana</p>
            </div>
            <span class="tag">Healthcare IT</span>
          </div>
          <div class="work-grid">
            <div class="work-item">
              <h4>Hospital infrastructure</h4>
              <p>Managed and maintained computer systems, network infrastructure, wireless access points, and CCTV systems.</p>
            </div>
            <div class="work-item">
              <h4>Digital health systems</h4>
              <p>Supported the deployment and effective use of LHIMS across hospital departments.</p>
            </div>
            <div class="work-item">
              <h4>Network &amp; security</h4>
              <p>Carried out network upgrades and troubleshooting, improved connectivity, and supported IT security operations.</p>
            </div>
            <div class="work-item">
              <h4>Resilience &amp; staff support</h4>
              <p>Supported server administration and data backups, and conducted cybersecurity awareness training for staff.</p>
            </div>
          </div>
        </article>
      </div>
    </section>

    <section class="wrap" id="education">
      <div class="section-heading">
        <div><p class="eyebrow">Learning &amp; research</p><h2>Education &amp; certifications</h2></div>
        <p>Academic background, graduate study, and professional development.</p>
      </div>
      <div class="two-column">
        <article class="education-card">
          <span class="tag">Completed</span>
          <h3>BSc in Information Technology</h3>
          <p>University of Education, Winneba</p>
        </article>
        <article class="education-card">
          <span class="tag">In progress</span>
          <h3>MTech in Computer Technology</h3>
          <p>Kumasi Technical University</p>
        </article>
      </div>
      <article class="education-card certificate-card">
        <span class="tag">Professional Certificate</span>
        <h3>IT Audit Practice, Reporting and Professional Simulation</h3>
      </article>
    </section>

    <section class="shade" id="contact">
      <div class="wrap">
        <div class="contact">
          <div>
            <p class="eyebrow">Let’s connect</p>
            <h2>Have a technology challenge?</h2>
            <p>Get in touch to discuss IT, infrastructure, or digital health systems.</p>
          </div>
          <div class="contact-actions">
            <a class="button" href="mailto:kwartengemmanuel435@gmail.com">Email Emmanuel</a>
            <a class="contact-channel" href="tel:+233248190189">
              <svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.56 3.58.56.55 0 1 .45 1 1V20c0 .55-.45 1-1 1C10.61 21 3 13.39 3 4c0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.19 2.46.56 3.58a1 1 0 0 1-.25 1.01l-2.19 2.2z"/>
              </svg>
              <span>+233 24 819 0189</span>
            </a>
            <a class="contact-channel whatsapp" href="https://wa.me/233248190189" aria-label="Message Emmanuel on WhatsApp">
              <svg class="contact-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12.04 2a9.85 9.85 0 0 0-8.47 14.88L2 22l5.27-1.53A9.93 9.93 0 1 0 12.04 2zm0 18.1a8.15 8.15 0 0 1-4.15-1.13l-.3-.18-3.13.91.93-3.05-.2-.31a8.16 8.16 0 1 1 6.85 3.76zm4.48-6.12c-.25-.13-1.48-.73-1.71-.81-.23-.08-.4-.13-.57.13-.17.25-.65.81-.8.98-.15.17-.3.19-.55.06-.25-.13-1.05-.39-2-.1-.74-.66-1.24-1.48-1.39-1.73-.15-.25-.02-.39.11-.52.11-.11.25-.3.38-.44.13-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.13-.57-1.38-.78-1.89-.2-.49-.41-.42-.57-.43h-.49c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.1s.9 2.44 1.03 2.61c.13.17 1.77 2.7 4.29 3.78.6.26 1.07.41 1.43.52.6.19 1.15.16 1.58.1.48-.07 1.48-.6 1.69-1.18.21-.58.21-1.08.15-1.18-.06-.1-.23-.17-.48-.29z"/>
              </svg>
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  </main>
  <footer><div class="wrap">© 2026 Emmanuel Kwarteng · IT Manager &amp; Systems Administrator</div></footer>
</body>
</html>`);
});

server.listen(port, host, () => {
  console.log(`Server listening on ${host}:${port}`);
});