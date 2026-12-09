export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Start', pageFile: 'HomePage' },
  { path: '/hochbau', label: 'Hochbau', pageFile: 'HochbauPage' },
  { path: '/tiefbau', label: 'Tiefbau', pageFile: 'TiefbauPage' },
  { path: '/renovierung-umbau', label: 'Renovierung & Umbau', pageFile: 'RenovierungPage' },
  { path: '/baumarkt-mietpark', label: 'Baumarkt & Mietpark', pageFile: 'BaumarktMietparkPage' },
  { path: '/karriere', label: 'Karriere', pageFile: 'KarrierePage' },
  { path: '/kontakt', label: 'Kontakt', pageFile: 'KontaktPage' },
  { path: '/impressum', label: 'Impressum', pageFile: 'ImpressumPage' },
  { path: '/datenschutz', label: 'Datenschutz', pageFile: 'DatenschutzPage' },
];
