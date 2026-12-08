import { initTheme } from './theme.js';
import { initNavigation } from './navigation.js';
import { initFilters } from './filters.js';
import { initProjects } from './projects.js';
import { initContact } from './contact.js';

// Uma falha em uma funcionalidade não impede as outras de iniciar.
for (const init of [initTheme, initNavigation, initFilters, initProjects, initContact]) {
  try { init(); } catch (error) { console.error(`Falha ao iniciar ${init.name}`, error); }
}
