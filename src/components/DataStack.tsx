import { useState } from 'react';
import { Layers, Layers2 } from 'lucide-react';
import { tilt } from '../motion';

export function DataStack() {
  const [open, setOpen] = useState(false);
  return (
    <figure className="illustration" {...tilt}>
      <button
        type="button"
        className="stack-toggle"
        aria-expanded={open}
        aria-controls="layer-names"
        onClick={() => setOpen(!open)}
      >
        <span className="stack-scene" aria-hidden="true">
          <span className="stack-plane">
            {['wires', 'bottom', 'middle', 'top'].map((layer) => (
              <img
                key={layer}
                className={'plane ' + layer}
                src={'/stack.svg#' + layer}
                alt=""
                width="640"
                height="540"
                draggable={false}
              />
            ))}
          </span>
        </span>
        <span className="stack-action">
          {open ? <Layers2 /> : <Layers />}
          {open ? 'Reunir camadas' : 'Separar camadas'}
        </span>
      </button>
      <div className="layer-names" id="layer-names" hidden={!open}>
        <span>Oracle Database 19c</span>
        <span>SQL &amp; PL/SQL</span>
        <span>Automação Python &amp; IA</span>
      </div>
      <figcaption>
        <span>SYSTEM DOSSIER</span>
        <span>ONLINE / PROD</span>
      </figcaption>
    </figure>
  );
}
