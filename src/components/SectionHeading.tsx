import { Reveal } from './Reveal';

export function SectionHeading({
  eyebrow,
  title,
  text,
  light = false,
  reveal = true,
}: {
  eyebrow: string;
  title: string;
  text?: string;
  light?: boolean;
  reveal?: boolean;
}) {
  const eyebrowNode = <p className="eyebrow"><span className="eyebrow-dot" />{eyebrow}</p>;
  const titleNode = <h2 className="section-title">{title.split('\\n').map((line, index) => <span key={`${line}-${index}`}>{line}{index < title.split('\\n').length - 1 && <br />}</span>)}</h2>;
  const textNode = text ? <p className="section-lead">{text}</p> : null;

  return (
    <div className={`section-heading ${light ? 'section-heading--light' : ''}`}>
      {reveal ? <Reveal>{eyebrowNode}</Reveal> : eyebrowNode}
      {reveal ? <Reveal delay={0.08}>{titleNode}</Reveal> : titleNode}
      {textNode && (reveal ? <Reveal delay={0.14}>{textNode}</Reveal> : textNode)}
    </div>
  );
}