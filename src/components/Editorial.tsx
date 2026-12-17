import { tilt } from '../motion';
import { Plus } from 'lucide-react';
import type { ReactNode } from 'react';

export function Heading({
  index,
  title,
  children,
}: {
  index: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="section-head">
      <div>
        <p className="kicker">{index}</p>
        <h2>{title}</h2>
      </div>
      <p>{children}</p>
    </div>
  );
}

export function Filters({
  values,
  selected,
  choose,
  label,
}: {
  values: string[];
  selected: string;
  choose: (category: string) => void;
  label: string;
}) {
  return (
    <div className="filters" role="group" aria-label={label}>
      {['Todos', ...new Set(values)].map((value) => (
        <button key={value} aria-pressed={value === selected} onClick={() => choose(value)}>
          {value}
        </button>
      ))}
    </div>
  );
}

export function Disclosure({ title, children }: { title: ReactNode; children: ReactNode }) {
  return (
    <details>
      <summary {...tilt}>
        {title}
        <Plus />
      </summary>
      <div className="expanded-body">{children}</div>
    </details>
  );
}

export function Keywords({ items }: { items: string[] }) {
  return (
    <ul className="keywords">
      {items.map((item) => (
        <li key={item}>{item}</li>
      ))}
    </ul>
  );
}
