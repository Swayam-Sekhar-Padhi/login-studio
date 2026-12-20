import { minimalistTemplate } from '../templates/minimalist/code.js';
import { modernTemplate } from '../templates/modern/code.js';
import { glassmorphismTemplate } from '../templates/glassmorphism/code.js';
import { neumorphismTemplate } from '../templates/neumorphism/code.js';
import { gradientTemplate } from '../templates/gradient/code.js';
import { darkModeTemplate } from '../templates/darkMode/code.js';
import { lightModeTemplate } from '../templates/lightMode/code.js';
import { animatedTemplate } from '../templates/animated/code.js';
import { splitScreenTemplate } from '../templates/splitScreen/code.js';
import { businessTemplate } from '../templates/business/code.js';
import { creativeTemplate } from '../templates/creative/code.js';
import { gamingTemplate } from '../templates/gaming/code.js';
import { cybersecurityTemplate } from '../templates/cybersecurity/code.js';
import { educationTemplate } from '../templates/education/code.js';
import { threeDTemplate } from '../templates/threeD/code.js';

export const TEMPLATES = [
  minimalistTemplate,
  modernTemplate,
  glassmorphismTemplate,
  neumorphismTemplate,
  gradientTemplate,
  darkModeTemplate,
  lightModeTemplate,
  animatedTemplate,
  splitScreenTemplate,
  businessTemplate,
  creativeTemplate,
  gamingTemplate,
  cybersecurityTemplate,
  educationTemplate,
  threeDTemplate,
];

export const getTemplateById = (id) => TEMPLATES.find((t) => t.id === id);

export const getFeaturedTemplates = () => TEMPLATES.filter((t) => t.featured);

export const getRecentTemplates = (count = 6) =>
  [...TEMPLATES]
    .sort((a, b) => new Date(b.addedDate) - new Date(a.addedDate))
    .slice(0, count);
