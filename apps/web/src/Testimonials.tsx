import { asset } from './assets';

export function Testimonials() {
  return (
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
  );
}
