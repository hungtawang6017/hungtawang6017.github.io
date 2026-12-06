import diagram from './diagrams/diagram.js';
import * as moments from './moments/moments.js';

if (typeof window !== 'undefined') {
  window.TPDiagram = diagram;
  window.TPMoments = moments;
  window.dispatchEvent(new Event('tp-kit-ready'));
}
