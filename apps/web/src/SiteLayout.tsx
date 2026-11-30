import type { ReactNode } from 'react';
import { asset } from './assets';
import { EstimateForm } from './EstimateForm';
import { companyRoutes } from './company-routes';

function SiteHeader({ siteRoot }: { siteRoot: string }) {
  return (
    <header className="site-header">
    <div className="wrap header-inner">
      <a className="wordmark" href={siteRoot === './' ? '#top' : siteRoot} aria-label="Kaz Software home"><img src={asset('kaz-wordmark.png')} width="716" height="206" alt="" /></a>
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
        <a href={`${siteRoot}blog/`}>Blog</a>
        <details name="homepage-menu" className="menu">
    <summary>Company</summary>
    <div className="menu-panel">
      <img src={asset('original/menu-03.webp')} alt="" decoding="async" loading="lazy" />
      <div className="menu-group"><strong><a href={siteRoot + companyRoutes[0].path}>Company</a></strong><ul>
        {companyRoutes.slice(1).map(({ id, label, path }) => <li key={id}><a href={siteRoot + path}>{label}</a></li>)}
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

function SiteFooter({ siteRoot }: { siteRoot: string }) {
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
  <li><a href={`${siteRoot}company/about-us/`}>About</a></li>
  <li><a href="https://www.kaz.com.bd/services">Services</a></li>
  <li><a href="https://www.kaz.com.bd/industries">Industries</a></li>
  <li><a href="https://www.kaz.com.bd/our-work">Our Work</a></li>
  <li><a href={`${siteRoot}company/`}>Company</a></li>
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

export function SiteLayout({ children, siteRoot = './' }: { children: ReactNode; siteRoot?: string }) {
  return (
    <>

  <a className="skip-link" href="#main">Skip to content</a>
  <SiteHeader siteRoot={siteRoot} />

  <dialog className="mobile-menu" id="mobile-menu" aria-label="Site menu">
    <div className="drawer-panel">
      <img className="drawer-logo" src={asset('kaz-wordmark.png')} width="716" height="206" alt="Kaz Software" />
      <a className="button drawer-contact" href="https://www.kaz.com.bd/contact">Contact Us</a>
    </div>
  </dialog>

  <main id="main" tabIndex={-1}>{children}</main>


  <SiteFooter siteRoot={siteRoot} />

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
