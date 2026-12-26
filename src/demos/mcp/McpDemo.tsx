import {
  Bot,
  Calendar,
  Cloud,
  Code,
  Database,
  Folder,
  GitBranch,
  Globe,
  Mail,
  MessageSquare,
  Smartphone,
  Terminal,
  type LucideIcon,
} from 'lucide-react';
import { useState } from 'react';
import { Segmented, Slider } from '../../components/ui/controls';
import { Demo } from '../../components/ui/Demo';
import { useStrings } from '../../i18n/LanguageContext';
import { strings } from './strings';

const appIcons = [MessageSquare, Code, Smartphone, Globe, Terminal, Bot];
const serviceIcons = [Folder, Database, GitBranch, Calendar, Mail, Cloud];
const height = 300;

// Vertical centres of `count` nodes spread evenly.
const spread = (count: number) =>
  Array.from({ length: count }, (_, i) => ((i + 0.5) * height) / count);

function Wire({ from, to }: { from: [number, number]; to: [number, number] }) {
  const [x1, y1] = from;
  const [x2, y2] = to;
  const middle = (x1 + x2) / 2;
  return <path d={`M${x1} ${y1}C${middle} ${y1} ${middle} ${y2} ${x2} ${y2}`} />;
}

function Node({
  x,
  y,
  tone,
  icon: Icon,
}: {
  x: number;
  y: number;
  tone: string;
  icon: LucideIcon;
}) {
  return (
    <g className={tone}>
      <rect x={x} y={y - 21} width="64" height="42" rx="10" />
      <Icon x={x + 19} y={y - 13} width={26} height={26} />
    </g>
  );
}

export function McpDemo() {
  const t = useStrings(strings);
  const [apps, setApps] = useState(4);
  const [services, setServices] = useState(5);
  const [mode, setMode] = useState<'direct' | 'mcp'>('direct');

  const left = spread(apps);
  const right = spread(services);

  return (
    <Demo
      message={t[mode](apps, services)}
      controls={
        <div className="pair">
          <Slider label={t.apps} min={1} max={6} value={apps} onChange={setApps} />
          <Slider label={t.services} min={1} max={6} value={services} onChange={setServices} />
        </div>
      }
    >
      <Segmented
        options={[
          ['direct', t.modes.direct],
          ['mcp', t.modes.mcp],
        ]}
        value={mode}
        onChange={setMode}
      />
      <div className="ends">
        <b>{t.apps}</b>
        <b>{t.services}</b>
      </div>
      <svg className={`wires ${mode}`} viewBox={`0 0 600 ${height}`} aria-hidden="true">
        {mode === 'direct' ? (
          left.flatMap((y1) =>
            right.map((y2) => <Wire key={`${y1}-${y2}`} from={[66, y1]} to={[534, y2]} />),
          )
        ) : (
          <>
            {left.map((y) => (
              <Wire key={`app-${y}`} from={[66, y]} to={[250, 150]} />
            ))}
            {right.map((y) => (
              <Wire key={`service-${y}`} from={[350, 150]} to={[534, y]} />
            ))}
            <rect className="hub" x="235" y="105" width="130" height="90" rx="14" />
            <text x="300" y="161">
              MCP
            </text>
          </>
        )}
        {left.map((y, i) => (
          <Node key={`left-${i}`} x={4} y={y} tone="app" icon={appIcons[i]} />
        ))}
        {right.map((y, i) => (
          <Node key={`right-${i}`} x={532} y={y} tone="service" icon={serviceIcons[i]} />
        ))}
      </svg>
    </Demo>
  );
}
