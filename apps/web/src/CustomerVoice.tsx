import type { ReactNode } from 'react';

type CustomerVoiceProps = {
  title: string;
  quote: string;
  name: string;
  credit: string;
  headingId?: string;
  portrait?: ReactNode;
};

export function CustomerVoice({ title, quote, name, credit, headingId, portrait }: CustomerVoiceProps) {
  return (
    <figure className="customer-voice">
      <div>
        <h2 id={headingId}>{title}</h2>
        <blockquote><p>{quote}</p></blockquote>
      </div>
      <figcaption>{portrait}<div><strong>{name}</strong><p>{credit}</p></div></figcaption>
    </figure>
  );
}
