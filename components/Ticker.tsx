import { Code, LayoutTemplate, Figma, Gauge } from 'lucide-react';

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <div className="ticker-group" aria-hidden={hidden ? true : undefined}>
      <span>Frontend development</span>
      <Code />
      <span>CMS development</span>
      <LayoutTemplate />
      <span>UI/UX design</span>
      <Figma />
      <span>Web performance &amp; SEO</span>
      <Gauge />
    </div>
  );
}

export default function Ticker() {
  return (
    <div className="ticker">
      <div className="ticker-track">
        <Group />
        <Group hidden />
      </div>
    </div>
  );
}
