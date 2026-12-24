// 「[Opus 5.6] elements reads the page as it is imported, so there is one before any test.」
import { Window } from 'happy-dom';

const window = new Window();
Object.assign(globalThis, { window, document: window.document });
