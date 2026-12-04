import { EstimateForm } from './EstimateForm';
import { mountPage } from './mount-page';
import { SiteLayout, SocialLinks } from './SiteLayout';
import './contact.css';

const dhakaOffice = '23.7387218,90.4127055';

mountPage(
  <SiteLayout siteRoot="../" isContactPage>
    <section className="wrap section contact-page" aria-labelledby="contact-title">
      <div className="contact-intro">
        <h1 id="contact-title">Contact</h1>
        <p className="lead">Drop us a message and we’ll get back to you.</p>
      </div>
      <div className="contact-message">
        <EstimateForm idPrefix="contact" submitLabel="Send" />
        {!import.meta.env.VITE_API_BASE_URL?.trim() && (
          <p className="contact-form-note">Send opens a draft in your email app.</p>
        )}
      </div>
      <div className="contact-methods">
        <dl>
          <div>
            <dt>Email</dt>
            <dd><a href="mailto:info@kaz.com.bd">info@kaz.com.bd</a></dd>
          </div>
          <div>
            <dt>Phone</dt>
            <dd><a href="tel:+8801795339300">+880 1795 339 300</a></dd>
          </div>
        </dl>
        <a className="inline-link" href="https://wa.me/8801795339300">
          Call on WhatsApp <span className="link-arrow" aria-hidden="true">↗</span>
        </a>
        <p className="kicker contact-social-label">Social Media</p>
        <SocialLinks />
      </div>
    </section>
    <section className="wrap action-panel contact-booking" aria-labelledby="booking-title">
      <h2 id="booking-title">Schedule a call with us</h2>
      <a className="button" href="https://calendly.com/kaz-software/let-s-discuss-your-software-needs-book-a-call-now">
        Book your call <span className="link-arrow" aria-hidden="true">↗</span>
      </a>
    </section>
    <section className="wrap contact-location" aria-labelledby="location-title">
      <div>
        <h2 id="location-title">Dhaka office</h2>
        <p>35/5 Shantinagar, Dhaka 1217</p>
        <a className="inline-link" href={`https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(dhakaOffice)}`}>
          Get directions <span className="link-arrow" aria-hidden="true">↗</span>
        </a>
      </div>
      <iframe
        title="Map of the Kaz Software office in Dhaka"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3652.2427396931025!2d90.4127055!3d23.7387218!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3755b8942a779755%3A0x7f1e1f85aa0ce78d!2sKaz%20Software%20Bangladesh!5e0!3m2!1sen!2sbd!4v1796274644779!5m2!1sen!2sbd"
        loading="lazy"
        allowFullScreen
      />
    </section>
  </SiteLayout>,
);
