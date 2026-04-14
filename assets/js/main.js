import './nav.js';
import { initReveal } from './reveal.js';
import { initForm } from './form.js';
import { initPortfolioFilter } from './portfolio-filter.js';
import { initShare } from './share.js';

// Wait for DOM + GSAP globals
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', bootstrap);
} else {
  bootstrap();
}

function bootstrap() {
  initReveal();
  initForm();
  initPortfolioFilter();
  initShare();
}
