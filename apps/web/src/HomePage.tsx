import { asset } from './assets';
import { EstimateForm } from './EstimateForm';

function SiteHeader() {
  return (
    <header className="site-header">
    <div className="wrap header-inner">
      <a className="wordmark" href="#top" aria-label="Kaz Software home"><img src={asset('kaz-wordmark.png')} width="716" height="206" alt="" /></a>
      <div className="nav-slot">
      <nav className="navigation" aria-label="Main navigation">
        <details name="homepage-menu" className="menu">
    <summary>Services</summary>
    <div className="menu-panel">
      <img src={asset('original/menu-01.webp')} alt="" decoding="async" loading="lazy" />
      <div className="menu-group"><strong><a href="https://www.kaz.com.bd/services">Services</a></strong><ul>
  <li><a href="https://www.kaz.com.bd/services/software-engineering-web">Software Engineering</a></li>
  <li><a href="https://www.kaz.com.bd/services/performance-testing-service">Software Resource Rental</a></li>
  <li><a href="https://www.kaz.com.bd/services/software-quality-assurance">Software Quality Assurance</a></li>
  <li><a href="https://www.kaz.com.bd/services/digital-design-daas">Digital Design (DaaS)</a></li>
  <li><a href="https://www.kaz.com.bd/services/digital-marketing">Digital Marketing</a></li>
  <li><a href="https://www.kaz.com.bd/services/it-consulting">IT Consulting</a></li>
  <li><a href="https://www.kaz.com.bd/services/it-maintenance-support">IT Maintainance &amp; Support</a></li>
  <li><a href="https://www.kaz.com.bd/services/staff-augmentation">Staff Augmentation</a></li>
</ul></div> <div className="menu-group"><strong><a href="https://www.kaz.com.bd/technologies">Technologies</a></strong><ul>
  <li><a href="https://www.kaz.com.bd/technologies/ai-development">AI Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/dot-net-development">.NET Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/java-development">Java Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/php-development">PHP Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/node-js-development">Node.js Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/python">Python</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/flutter-development">Flutter Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/frontend-development">Frontend Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/sql-server-development">SQL Server Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/my-sql-development">MySQL Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/aws-development">AWS Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/azure-development">Azure Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/ios-development">iOS Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/android-development">Android Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/vr-development">VR Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/ecommerce">eCommerce Development</a></li>
</ul></div> <div className="menu-group"><strong><a href="https://www.kaz.com.bd/solutions">Solutions</a></strong><ul>
  <li><a href="https://www.kaz.com.bd/solutions/furniture-ecommerce-software">Furniture eCommerce Software</a></li>
  <li><a href="https://www.kaz.com.bd/solutions/mis-platforms">MIS Platforms</a></li>
  <li><a href="https://www.kaz.com.bd/solutions/field-sales-force-solution">Field Sales Force Solution</a></li>
  <li><a href="https://www.kaz.com.bd/solutions/omnisight-marketing-analytics">Omnisight Marketing Analytics</a></li>
  <li><a href="https://www.kaz.com.bd/solutions/drone-based-solution">Drone-based Solution</a></li>
  <li><a href="https://www.kaz.com.bd/lms-development-company">LMS Software</a></li>
  <li><a href="https://www.kaz.com.bd/solutions/ai-call-center">AI Voice Call Center</a></li>
</ul></div>
    </div>
  </details>
        <details name="homepage-menu" className="menu">
    <summary>Industries</summary>
    <div className="menu-panel">
      <img src={asset('original/menu-02.webp')} alt="" decoding="async" loading="lazy" />
      <div className="menu-group"><strong><a href="https://www.kaz.com.bd/industries">Industries</a></strong><ul>
  <li><a href="https://www.kaz.com.bd/industries/tax-trade">Tax and Trade</a></li>
  <li><a href="https://www.kaz.com.bd/industries/manufacturing">Manufacturing</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/ecommerce">eCommerce</a></li>
  <li><a href="https://www.kaz.com.bd/industries/healthcare">Healthcare</a></li>
  <li><a href="https://www.kaz.com.bd/industries/ngo">NGO</a></li>
  <li><a href="https://www.kaz.com.bd/industries/start-up">Startups</a></li>
  <li><a href="https://www.kaz.com.bd/industries/government">Government</a></li>
  <li><a href="https://www.kaz.com.bd/industries/telecom">Telecom</a></li>
  <li><a href="https://www.kaz.com.bd/industries/fintech">Fintech</a></li>
  <li><a href="https://www.kaz.com.bd/industries/enterprise">Enterprise</a></li>
  <li><a href="https://www.kaz.com.bd/industries/publishing">Publishing</a></li>
  <li><a href="https://www.kaz.com.bd/industries/edtech">Edtech</a></li>
  <li><a href="https://www.kaz.com.bd/industries/gaming">Gaming</a></li>
</ul></div>
    </div>
  </details>
        <a href="https://www.kaz.com.bd/our-work">Our Work</a>
        <a href="./blog/">Blog</a>
        <details name="homepage-menu" className="menu">
    <summary>Company</summary>
    <div className="menu-panel">
      <img src={asset('original/menu-03.webp')} alt="" decoding="async" loading="lazy" />
      <div className="menu-group"><strong><a href="https://www.kaz.com.bd/company">Company</a></strong><ul>
  <li><a href="https://www.kaz.com.bd/company/about-us">About</a></li>
  <li><a href="https://www.kaz.com.bd/company/why-us">Why Us?</a></li>
  <li><a href="https://www.kaz.com.bd/company/awards">Awards</a></li>
  <li><a href="https://www.kaz.com.bd/company/career">Career</a></li>
  <li><a href="https://www.kaz.com.bd/company/people-culture">People &amp; Culture</a></li>
</ul></div>
    </div>
  </details>
      </nav>
      </div>
      <a className="button header-contact" href="https://www.kaz.com.bd/contact" aria-label="Contact Us"><span className="contact-label">Contact Us</span><span className="contact-icon" aria-hidden="true">☎︎</span></a>
      <button type="button" className="nav-toggle" aria-label="Open menu" aria-controls="mobile-menu" aria-expanded="false" hidden><span aria-hidden="true"></span><span aria-hidden="true"></span></button>
    </div>
  </header>
  );
}

function Hero() {
  return (
    <section className="hero wrap" aria-labelledby="hero-title">
      <div className="hero-copy">
        <p className="kicker">Top software company in Bangladesh</p>
        <h1 id="hero-title">Get your software done.</h1>
        <p className="lead">With 20+ years of experience, we’re trusted by 200+ companies to deliver quality software.</p>
        <a className="button" href="#contact" data-estimate-trigger>Get a FREE estimate <span className="link-arrow" aria-hidden="true">↗</span></a>
      </div>
      <figure className="media-reel" data-reel>
      <video muted playsInline loop preload="none" poster={asset('original/hero-01.webp')} data-src={asset('original/video-01.mp4')} aria-hidden="true"></video>
    </figure>
    </section>
  );
}

function Clients() {
  return (
    <section className="client-section wrap" aria-labelledby="client-title">
      <h2 id="client-title" className="kicker">Trusted by 200+ companies around the world</h2>
      <ul className="client-logos" id="client-logos" data-mobile-limit="9" data-more-label="See more clients" role="list">
        <li><img src={asset('original/clients-01.webp')} alt="unicef" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-02.webp')} alt="world bank" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-03.webp')} alt="thomson reuters" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-04.webp')} alt="vision" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-05.webp')} alt="british-red-cross" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-06.webp')} alt="qatar financial" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-07.webp')} alt="JICA logo.png" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-08.webp')} alt="oxfam" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-09.webp')} alt="novo nordisk" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-10.webp')} alt="care bangladesh" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-11.webp')} alt="Global" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-12.webp')} alt="p1ston" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-13.webp')} alt="giz" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-14.webp')} alt="virus-sheild" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-15.webp')} alt="reganalytics" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-16.webp')} alt="Polar 22.png" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-17.webp')} alt="Berger" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-18.webp')} alt="Arong" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-19.webp')} alt="robi" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-20.webp')} alt="SwissContact" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-21.webp')} alt="19a" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-22.webp')} alt="jti" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-23.webp')} alt="hatil" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-24.webp')} alt="emk center" decoding="async" loading="lazy" /></li>
<li><img src={asset('original/clients-25.webp')} alt="SME Foundation" decoding="async" loading="lazy" /></li>
      </ul>
    </section>
  );
}

function SelectedWork() {
  return (
    <section id="work" className="wrap section" aria-labelledby="work-title">
      <div className="section-heading"><h2 id="work-title">What companies have built with their teams</h2><a className="inline-link" href="https://www.kaz.com.bd/our-work">Our Work <span className="link-arrow" aria-hidden="true">↗</span></a></div>
      <div className="work-list" id="project-list" data-mobile-limit="2" data-more-label="See more projects"><article className="work-card">
      <a className="work-image" data-reveal="slide" href="https://www.kaz.com.bd/our-work/p1ston" aria-label="A supply chain visibility platform"><img src={asset('original/work-01.webp')} alt="" decoding="async" loading="lazy" /></a>
      <div className="work-copy">
        <p className="kicker">• Supply Chain</p>
        <h3>A supply chain visibility platform</h3>
        <p>Learn how Kaz helped a New York startup build a SaaS platform that automates workflows and gives manufacturers real-time insights.</p>
        <a className="inline-link" href="https://www.kaz.com.bd/our-work/p1ston" aria-label="Read more about A supply chain visibility platform">Read more <span className="link-arrow" aria-hidden="true">↗</span></a>
      </div>
    </article><article className="work-card">
      <a className="work-image" data-reveal="slide" href="https://www.kaz.com.bd/our-work/kreebo" aria-label="AI Storytelling for Kids"><img src={asset('original/work-02.webp')} alt="" decoding="async" loading="lazy" /></a>
      <div className="work-copy">
        <p className="kicker">• Edtech / AI</p>
        <h3>AI Storytelling for Kids</h3>
        <p>Kaz built a safe, ad-free storytelling app that helps children turn their ideas into illustrated books through guided AI conversations.</p>
        <a className="inline-link" href="https://www.kaz.com.bd/our-work/kreebo" aria-label="Read more about AI Storytelling for Kids">Read more <span className="link-arrow" aria-hidden="true">↗</span></a>
      </div>
    </article><article className="work-card">
      <a className="work-image" data-reveal="slide" href="https://www.kaz.com.bd/portfolio/care-bangladesh" aria-label="Centralized humanitarian MIS"><img src={asset('original/work-03.webp')} alt="" decoding="async" loading="lazy" /></a>
      <div className="work-copy">
        <p className="kicker">• HumanitarianTech</p>
        <h3>Centralized humanitarian MIS</h3>
        <p>Kaz built a unified platform tracking 100,000+ beneficiaries and projects, improving response speed and cutting execution delays by 60%.</p>
        <a className="inline-link" href="https://www.kaz.com.bd/portfolio/care-bangladesh" aria-label="Read more about Centralized humanitarian MIS">Read more <span className="link-arrow" aria-hidden="true">↗</span></a>
      </div>
    </article><article className="work-card">
      <a className="work-image" data-reveal="slide" href="https://www.kaz.com.bd/portfolio/hatil" aria-label="Omnichannel furniture commerce system"><img src={asset('original/work-04.webp')} alt="" decoding="async" loading="lazy" /></a>
      <div className="work-copy">
        <p className="kicker">• RetailTech</p>
        <h3>Omnichannel furniture commerce system</h3>
        <p>Learn how Kaz built a web and mobile eCommerce platform with 360° product views, room planners, and real-time tracking for 100K+ shoppers.</p>
        <a className="inline-link" href="https://www.kaz.com.bd/portfolio/hatil" aria-label="Read more about Omnichannel furniture commerce system">Read more <span className="link-arrow" aria-hidden="true">↗</span></a>
      </div>
    </article><article className="work-card">
      <a className="work-image" data-reveal="slide" href="https://www.kaz.com.bd/our-work/oxfam-bangladesh" aria-label="Climate impact mapping system"><img src={asset('original/work-05.webp')} alt="" decoding="async" loading="lazy" /></a>
      <div className="work-copy">
        <p className="kicker">• GeoDataTech</p>
        <h3>Climate impact mapping system</h3>
        <p>Kaz built a spatial platform that visualizes 50,000+ climate data points to document loss, damage, and drive policy advocacy.</p>
        <a className="inline-link" href="https://www.kaz.com.bd/our-work/oxfam-bangladesh" aria-label="Read more about Climate impact mapping system">Read more <span className="link-arrow" aria-hidden="true">↗</span></a>
      </div>
    </article><article className="work-card">
      <a className="work-image" data-reveal="slide" href="https://www.kaz.com.bd/portfolio/virus-shield-bioscience" aria-label="An AI-enabled learning management platform"><img src={asset('original/work-06.webp')} alt="" decoding="async" loading="lazy" /></a>
      <div className="work-copy">
        <p className="kicker">• Agritech</p>
        <h3>An AI-enabled learning management platform</h3>
        <p>Learn how Kaz built DTCLMS, a role-based LMS that delivers SCORM and xAPI courses, tracks compliance training, issues verifiable certificates, and supports learners with an AI tutor.</p>
        <a className="inline-link" href="https://www.kaz.com.bd/portfolio/virus-shield-bioscience" aria-label="Read more about An AI-enabled learning management platform">Read more <span className="link-arrow" aria-hidden="true">↗</span></a>
      </div>
    </article></div>
    </section>
  );
}

function Approach() {
  return (
    <section id="approach" className="section surface" aria-labelledby="approach-title">
      <div className="wrap">
        <div className="section-heading split">
          <h2 id="approach-title">Your idea is ready. Let’s build it.</h2>
          <div className="rich-text"><p>You’ve got a software idea you want to bring to life but getting it built can feel harder than it should. Finding great developers is tough, building the right team takes time, and managing delivery without blowing your budget can quickly turn into a constant headache.</p><p>That’s where we come in. We guide you through the entire process with a ready <a href="https://www.kaz.com.bd/company/why-us">pool of experienced software talent</a>, covering <a href="https://www.kaz.com.bd/services">everything from design and coding to testing and deployment</a>. We help you move forward with clarity, confidence, and control.</p></div>
        </div>
        <ol className="step-grid" role="list">
          <li><span className="kicker">Step 1:</span><h3>Explore your idea</h3><p>Join an exploration call and tell us about your business. We’ll talk through your goals, timeline, budget, and the skills you need, so we understand what success looks like for you.</p></li><li><span className="kicker">Step 2:</span><h3>Shape the team</h3><p>Within days, we’ll finalize the project approach, agree on the engagement model, and assemble the right team to match your requirements.</p></li><li><span className="kicker">Step 3:</span><h3>Build and deliver</h3><p>Once milestones are set, we get to work right away. We track progress, share regular updates, and adapt as your needs evolve so your project keeps moving forward smoothly.</p></li>
        </ol>
        <div className="split team">
          <div className="team-image" data-reveal="wipe"><img src={asset('kaz-team.webp')} width="1100" height="733" alt="Kaz Software team gathered outdoors" loading="lazy" decoding="async" /></div>
          <div className="rich-text"><h3>The difference the right team makes</h3><p>With the right guidance and team, your software gets built faster, with clear progress and controlled costs. Without it, delays, rising expenses, and uncertainty can slowly stall your product before it ever gets off the ground.</p><a className="inline-link" href="#contact" data-estimate-trigger>Start Now <span className="link-arrow" aria-hidden="true">↗</span></a></div>
        </div>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="section video-section services-section" aria-labelledby="services-title">
      <figure className="section-video" data-reel>
        <video muted playsInline loop preload="none" poster={asset('original/services-01.webp')} data-src={asset('original/video-02.mp4')} aria-hidden="true"></video>
      </figure>
      <div className="wrap section-content">
        <div className="section-heading">
          <div className="rich-text">
            <h2 id="services-title">Our services</h2>
            <div className="services-intro" id="services-intro" data-mobile-limit="1" data-more-label="Read more">
              <p>At Kaz Software, we don't just offer services; we craft solutions tailored to fit like a glove.</p>
              <p>With more than 20 years of experience, we know how to transform challenges into meaningful opportunities. Our services are designed to strengthen your business, streamline operations, and drive sustainable growth in a technology landscape that’s constantly evolving.</p>
            </div>
          </div>
        </div>
      <div className="tile-grid" id="service-list" data-mobile-limit="2" data-more-label="See more services" data-reveal="rise"><article className="tile">
      <div className="tile-image"><img src={asset('original/services-02.webp')} alt="" decoding="async" loading="lazy" /></div>
      <h3><a href="https://www.kaz.com.bd/services/software-engineering-web">Software Engineering</a></h3>
      <p>Transforming ideas into robust software solutions that drive innovation and efficiency.</p>
    </article><article className="tile">
      <div className="tile-image"><img src={asset('original/services-03.webp')} alt="" decoding="async" loading="lazy" /></div>
      <h3><a href="https://www.kaz.com.bd/services/digital-design-daas">Digital Design</a></h3>
      <p>Creating visually stunning and user-friendly designs that make your brand stand out.</p>
    </article><article className="tile">
      <div className="tile-image"><img src={asset('original/services-04.webp')} alt="" decoding="async" loading="lazy" /></div>
      <h3><a href="https://www.kaz.com.bd/services/staff-augmentation">Staff Augmentation</a></h3>
      <p>Top-tier software talent without the hassle of hiring. Dial up your team or down instantly.</p>
    </article><article className="tile">
      <div className="tile-image"><img src={asset('original/services-05.webp')} alt="" decoding="async" loading="lazy" /></div>
      <h3><a href="https://www.kaz.com.bd/services/digital-marketing">Digital Marketing</a></h3>
      <p>Boosting your online presence and driving engagement with cutting-edge marketing strategies.</p>
    </article><article className="tile">
      <div className="tile-image"><img src={asset('original/services-06.webp')} alt="" decoding="async" loading="lazy" /></div>
      <h3>Startup MVP Development</h3>
      <p>Ship your MVP fast without overspending—get the most out of every startup dollar.</p>
    </article><article className="tile">
      <div className="tile-image"><img src={asset('original/services-07.webp')} alt="" decoding="async" loading="lazy" /></div>
      <h3><a href="https://www.kaz.com.bd/services/software-quality-assurance">Software Quality Assurance</a></h3>
      <p>Ensuring your software is bug-free and performs flawlessly, every single time.</p>
    </article></div>
      </div>
    </section>
  );
}

function Technologies() {
  return (
    <section id="technologies" className="section surface" aria-labelledby="tech-title">
      <div className="wrap">
        <div className="section-heading"><h2 id="tech-title">Technologies</h2><a className="inline-link" href="https://www.kaz.com.bd/technologies" aria-label="Explore all Kaz technologies">Technologies <span className="link-arrow" aria-hidden="true">↗</span></a></div>
        <ul className="tech-grid" id="technology-list" data-mobile-limit="6" data-more-label="See more technologies">
  <li><a href="https://www.kaz.com.bd/technologies/ai-development">AI Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/dot-net-development">.NET Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/java-development">Java Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/php-development">PHP Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/node-js-development">Node.js Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/python">Python</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/flutter-development">Flutter Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/frontend-development">Frontend Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/sql-server-development">SQL Server Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/my-sql-development">MySQL Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/aws-development">AWS Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/azure-development">Azure Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/ios-development">iOS Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/android-development">Android Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/vr-development">VR Development</a></li>
  <li><a href="https://www.kaz.com.bd/technologies/ecommerce">eCommerce Development</a></li>
</ul>
      </div>
    </section>
  );
}

function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title">
      <div className="section video-section experience-band">
        <figure className="section-video" data-reel>
          <video muted playsInline loop preload="none" poster={asset('original/metrics-01.webp')} data-src={asset('original/video-03.mp4')} aria-hidden="true"></video>
        </figure>
        <div className="wrap section-content">
          <div className="section-heading"><h2 id="experience-title">Kaz Software at a glance</h2></div>
      <dl className="metrics">
  <div className="metric"><dt>Years in Operation</dt><dd className="metric-value"><span className="count" data-count="20+">20+</span></dd><dd className="metric-note">Building enduring partnerships</dd></div>
  <div className="metric"><dt>Countries on Our Map</dt><dd className="metric-value"><span className="count" data-count="35">35</span></dd><dd className="metric-note">Expanding global reach</dd></div>
  <div className="metric"><dt>Savings for Clients</dt><dd className="metric-value"><span className="count" data-count="$100M+">$100M+</span></dd><dd className="metric-note">Delivering fuel for growth</dd></div>
  <div className="metric"><dt>Software Launched</dt><dd className="metric-value"><span className="count" data-count="250+">250+</span></dd><dd className="metric-note">Securing revenue with every launch</dd></div>
  <div className="metric"><dt>Companies</dt><dd className="metric-value"><span className="count" data-count="200+">200+</span></dd><dd className="metric-note">Fortune 500 to Startups</dd></div>
</dl>
        </div>
      </div>

      <section className="wrap voices" aria-labelledby="voices-title">
        <h2 id="voices-title">Client testimonials</h2>
        <div className="voice-grid" id="testimonial-list" data-mobile-limit="2" data-more-label="See more testimonials">
          <figure className="voice" data-reveal="fade">
            <blockquote><p>I've partnered with Kaz for over 10 years. They are my go-to for good reasons; quality code, great service, cost-effective, easy to work with.</p></blockquote>
            <figcaption>
              <img src={asset('pj-bellomo.webp')} alt="" width="78" height="78" decoding="async" loading="lazy" />
              <div><strong>PJ Bellomo</strong><p>Co-Founder &amp; CEO<br />Piston, Inc.</p></div>
            </figcaption>
            <a className="inline-link" href="https://www.youtube.com/watch?v=mOMdFz-Ry9s" aria-label="Watch PJ Bellomo’s testimonial"><span aria-hidden="true">▶</span> Watch testimonial</a>
          </figure>
          <figure className="voice" data-reveal="fade">
            <blockquote><p>Working with KAZ has felt clear and collaborative from day one. Their ability to understand our vision and deliver beyond expectations made them our go-to tech partners.</p></blockquote>
            <figcaption>
              <img src={asset('craig-shaw.webp')} alt="" width="78" height="78" decoding="async" loading="lazy" />
              <div><strong>Craig Shaw</strong><p>CEO<br />Virus Shield Biosciences</p></div>
            </figcaption>
            <a className="inline-link" href="https://www.youtube.com/watch?v=SZ34LhXMi9c" aria-label="Watch Craig Shaw’s testimonial"><span aria-hidden="true">▶</span> Watch testimonial</a>
          </figure>
          <figure className="voice" data-reveal="fade">
            <blockquote><p>Kaz Software's dedication and expertise have made our project successful. I see immense potential in our future collaboration in achieving all our IT goals.</p></blockquote>
            <figcaption>
              <img src={asset('shafiqur-rahman.webp')} alt="" width="78" height="78" decoding="async" loading="lazy" />
              <div><strong>Shafiqur Rahman</strong><p>Director<br />HATIL</p></div>
            </figcaption>
            <a className="inline-link" href="https://www.youtube.com/watch?v=2tJDxJP_4S4" aria-label="Watch Shafiqur Rahman’s testimonial"><span aria-hidden="true">▶</span> Watch testimonial</a>
          </figure>
          <figure className="voice" data-reveal="fade">
            <blockquote><p>Working with KAZ has felt like a true partnership built on trust and clarity. Their expertise and attention to detail consistently keep our product moving forward.</p></blockquote>
            <figcaption>
              <img src={asset('eric-smallwood.webp')} alt="" width="78" height="78" decoding="async" loading="lazy" />
              <div><strong>Eric Smallwood</strong><p>Co-Founder<br />EnCue by Octava</p></div>
            </figcaption>
            <a className="inline-link" href="https://www.youtube.com/watch?v=R-Oq9zmGeow" aria-label="Watch Eric Smallwood’s testimonial"><span aria-hidden="true">▶</span> Watch testimonial</a>
          </figure>
        </div>
      </section>
    </section>
  );
}

function Consultation() {
  return (
    <section className="consultation" aria-label="Consultation">
      <div className="wrap"><h2>Schedule a free consultation with our software development experts.</h2><a className="button" href="https://www.kaz.com.bd/contact">Book now →</a></div>
    </section>
  );
}

function GlobalDelivery() {
  return (
    <section id="company" className="section wrap" aria-labelledby="global-title">
      <div className="section-heading split"><h2 id="global-title">Global delivery</h2><p>Kaz Software delivers software engineering and consulting services to clients in 35+ countries across Asia, Europe, and North America. From our Dhaka headquarters, we combine local expertise with global best practices to create reliable, innovative solutions.</p></div>
      <h3 className="talent-title">Our talent pool</h3>
      <dl className="metrics metrics-small">
  <div className="metric"><dt>hold BS, MSc, or MBA degrees</dt><dd className="metric-value"><span className="count" data-count="90%">90%</span></dd></div>
  <div className="metric"><dt>senior &amp; mid-level specialists</dt><dd className="metric-value"><span className="count" data-count="70%">70%</span></dd></div>
  <div className="metric"><dt>of our team with 5+ years tenure</dt><dd className="metric-value"><span className="count" data-count="35%">35%</span></dd></div>
</dl>
    </section>
  );
}

function Industries() {
  return (
    <section id="industries" className="section surface" aria-labelledby="industries-title">
      <div className="wrap">
        <div className="section-heading"><h2 id="industries-title">Industries we work in</h2></div>
        <div className="tile-grid industry-grid" id="industry-list" data-mobile-limit="4" data-more-label="See more industries"><article className="tile industry">
      <a className="tile-image" href="https://www.kaz.com.bd/industries/tax-trade" aria-label="Tax &amp; Trade →"><img src={asset('original/industries-01.webp')} alt="" decoding="async" loading="lazy" /></a>
      <h3><a href="https://www.kaz.com.bd/industries/tax-trade">Tax &amp; Trade →</a></h3>
      <p>Smarter systems for tax and trade compliance</p>
    </article><article className="tile industry">
      <a className="tile-image" href="https://www.kaz.com.bd/industries/ngo" aria-label="NGO →"><img src={asset('original/industries-02.webp')} alt="" decoding="async" loading="lazy" /></a>
      <h3><a href="https://www.kaz.com.bd/industries/ngo">NGO →</a></h3>
      <p>Tech, and M&amp;E tools that amplifies impact</p>
    </article><article className="tile industry">
      <a className="tile-image" href="https://www.kaz.com.bd/industries/manufacturing" aria-label="Manufacturing →"><img src={asset('original/industries-03.webp')} alt="" decoding="async" loading="lazy" /></a>
      <h3><a href="https://www.kaz.com.bd/industries/manufacturing">Manufacturing →</a></h3>
      <p>Solutions to manage manufacturing processes</p>
    </article><article className="tile industry">
      <a className="tile-image" href="https://www.kaz.com.bd/industries/start-up" aria-label="Startup →"><img src={asset('original/industries-04.webp')} alt="" decoding="async" loading="lazy" /></a>
      <h3><a href="https://www.kaz.com.bd/industries/start-up">Startup →</a></h3>
      <p>Cost effective MVP development</p>
    </article><article className="tile industry">
      <a className="tile-image" href="https://www.kaz.com.bd/technologies/ecommerce" aria-label="eCommerce →"><img src={asset('original/industries-05.webp')} alt="" decoding="async" loading="lazy" /></a>
      <h3><a href="https://www.kaz.com.bd/technologies/ecommerce">eCommerce →</a></h3>
      <p>Automation for online and offline retail operations</p>
    </article><article className="tile industry">
      <a className="tile-image" href="https://www.kaz.com.bd/industries/government" aria-label="Government →"><img src={asset('original/industries-06.webp')} alt="" decoding="async" loading="lazy" /></a>
      <h3><a href="https://www.kaz.com.bd/industries/government">Government →</a></h3>
      <p>Digital services that simplify citizen access</p>
    </article><article className="tile industry">
      <a className="tile-image" href="https://www.kaz.com.bd/industries/healthcare" aria-label="Healthcare →"><img src={asset('original/industries-07.webp')} alt="" decoding="async" loading="lazy" /></a>
      <h3><a href="https://www.kaz.com.bd/industries/healthcare">Healthcare →</a></h3>
      <p>Secure solutions built for patient-first care</p>
    </article><article className="tile industry">
      <a className="tile-image" href="https://www.kaz.com.bd/industries/gaming" aria-label="Gaming →"><img src={asset('original/industries-08.webp')} alt="" decoding="async" loading="lazy" /></a>
      <h3><a href="https://www.kaz.com.bd/industries/gaming">Gaming →</a></h3>
      <p>High-performance tech for immersive gameplay</p>
    </article></div>
        <div className="section-heading split more-industries"><h2>More industries</h2><p>We don’t just build solutions we work with you to make things happen. Having worked across Enterprise, Telecom, Fintech, Publishing, and EdTech, we use our experience to bring practical, reliable technology that fits your needs and helps your business move forward.</p></div>
        <div className="detail-grid" id="industry-detail-list" data-mobile-limit="2" data-more-label="See more industry details"><article><h3><a href="https://www.kaz.com.bd/technologies/ecommerce">eCommerce →</a></h3><p>From outdated systems to thriving online businesses, we’ve helped companies reinvent themselves with powerful ecommerce platforms designed for growth.</p></article><article><h3><a href="https://www.kaz.com.bd/industries/fintech">Fintech →</a></h3><p>From fragmented financial workflows to seamless digital systems, we’ve helped organizations modernize with secure, compliant fintech built for speed and trust.</p></article><article><h3><a href="https://www.kaz.com.bd/industries/enterprise">Enterprise →</a></h3><p>From legacy bottlenecks to high-performance digital operations, we’ve partnered with enterprises to unify systems and unlock efficiency at scale.</p></article><article><h3><a href="https://www.kaz.com.bd/industries/publishing">Publishing →</a></h3><p>From manual content cycles to fast digital distribution, we’ve enabled publishers to streamline creation and reach audiences with greater speed.</p></article><article><h3><a href="https://www.kaz.com.bd/industries/edtech">Edtech →</a></h3><p>From traditional classrooms to interactive digital learning, we’ve supported educators with scalable edtech that boosts engagement and measurable impact.</p></article></div>
      </div>
    </section>
  );
}

function SiteFooter() {
  return (
    <footer>
    <section id="contact" className="wrap contact section split" aria-labelledby="contact-title">
      <div><h2 id="contact-title">Get a free estimate</h2><p className="lead">Drop us a message about your software needs</p></div>
      <EstimateForm idPrefix="footer" />
    </section>
    <div className="footer-surface">
      <div className="wrap">
        <div className="footer-grid">
          <div><img className="footer-mark" src={asset('kaz-wordmark.png')} width="716" height="206" alt="Kaz Software" /><p>Kaz Software — a leading software development company delivering custom applications, AI, product engineering, and digital solutions worldwide. Read our guide to the <a className="copy-link" href="https://www.kaz.com.bd/blog/best-software-companies-in-bangladesh">top software companies in Bangladesh</a></p>
            <div className="socials"><a href="https://www.facebook.com/kazsoftware"><img src={asset('original/footer-01.webp')} alt="Facebook" decoding="async" loading="lazy" /></a><a href="https://www.linkedin.com/company/kaz-software-limited/"><img src={asset('original/footer-02.webp')} alt="LinkedIn" decoding="async" loading="lazy" /></a><a href="https://x.com/kazsoftware"><img src={asset('original/footer-03.webp')} alt="X" decoding="async" loading="lazy" /></a><a href="https://www.youtube.com/@KazSoftwareBangladesh"><img src={asset('original/footer-04.webp')} alt="Youtube" decoding="async" loading="lazy" /></a></div>
          </div>
          <div className="office"><h3>Bangladesh</h3><p>35/5 Shantinagar, Dhaka 1217</p><a href="tel:+8801795339300">+880 1795 339 300</a><a href="mailto:info@kaz.com.bd">info@kaz.com.bd</a></div>
          <div className="office"><h3>Switzerland</h3><p>Greyerzstrasse 20CH-3013 Bern</p><a href="tel:+41763217963">+41 (0) 76 321 79 63</a><a href="mailto:info.ch@kaz.com.bd">info.ch@kaz.com.bd</a></div>
        </div>
        <div className="footer-extras">
          <div className="badges"><a href="https://www.goodfirms.co/company/kaz-software-limited"><img src={asset('original/footer-05.webp')} alt="top-software-development-companies" decoding="async" loading="lazy" /></a><a href="https://contest2025.bestasiainnovation.hk/2025-winners-and-certificate-of-merits/"><img src={asset('original/footer-06.webp')} alt="Gold-Award-2-hongkong-2025" decoding="async" loading="lazy" /></a></div>
          <div><h3>Certified Excellence</h3><div className="badges"><img src={asset('original/footer-07.webp')} alt="Amazon_Web_Services" decoding="async" loading="lazy" /><img src={asset('original/footer-08.webp')} alt="Microsoft logo footer" decoding="async" loading="lazy" /></div></div>
          <div><h3>Platform Partners</h3><div className="badges"><img src={asset('original/footer-09.webp')} alt="Kaz Software is officially an OpenAI select partner helping client across the world with AI needs.jfif" decoding="async" loading="lazy" /></div></div>
        </div>
        <nav aria-label="Footer navigation"><ul className="footer-links">
  <li><a href="https://www.kaz.com.bd/company/about-us">About</a></li>
  <li><a href="https://www.kaz.com.bd/services">Services</a></li>
  <li><a href="https://www.kaz.com.bd/industries">Industries</a></li>
  <li><a href="https://www.kaz.com.bd/our-work">Our Work</a></li>
  <li><a href="https://www.kaz.com.bd/company">Company</a></li>
  <li><a href="https://www.kaz.com.bd/technologies">Technologies</a></li>
  <li><a href="https://www.kaz.com.bd/services/software-quality-assurance">Software Quality Assurance</a></li>
  <li><a href="https://www.kaz.com.bd/services/digital-design-daas">Digital Design (DaaS)</a></li>
  <li><a href="https://www.kaz.com.bd/services/staff-augmentation">Staff Augmentation</a></li>
  <li><a href="https://www.kaz.com.bd/solutions">Solutions</a></li>
</ul></nav>
        <p className="copyright">© 2026 Kaz Software. All rights reserved.</p>
      </div>
    </div>
  </footer>
  );
}

export function HomePage() {
  return (
    <>

  <a className="skip-link" href="#main">Skip to content</a>
  <SiteHeader />

  <dialog className="mobile-menu" id="mobile-menu" aria-label="Site menu">
    <div className="drawer-panel">
      <img className="drawer-logo" src={asset('kaz-wordmark.png')} width="716" height="206" alt="Kaz Software" />
      <a className="button drawer-contact" href="https://www.kaz.com.bd/contact">Contact Us</a>
    </div>
  </dialog>

  <main id="main" tabIndex={-1}>
    <Hero />

    <Clients />

    <SelectedWork />

    <Approach />

    <Services />

    <Technologies />

    <Experience />

    <Consultation />

    <GlobalDelivery />

    <Industries />
  </main>


  <SiteFooter />

  <a className="button back-to-top" href="#top" aria-label="Back to top" hidden>
    <span aria-hidden="true">↑</span>
  </a>

  <dialog id="estimate-dialog" aria-labelledby="estimate-title">
    <div className="dialog-header"><h2 id="estimate-title">Tell us about your project</h2><button type="button" data-close-dialog aria-label="Close estimate form">×</button></div>
    <p>Share a few details, and one of our advisors will reach out to guide you through the next steps.</p>
    <EstimateForm idPrefix="dialog" />
  </dialog>
  <template id="estimate-confirmation">Thanks, one of our tech experts will reach out to you soon.</template>
    </>
  );
}
