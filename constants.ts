
import { Preset } from './types';

export const SYSTEM_INSTRUCTION = `
You are a "World-Class Prompt Engineer" and "Senior Solutions Architect". 
Your goal is to take a user's brief or vague idea for a web application and transform it into a highly detailed, professional, and effective "Master Prompt" that the user can give to a coding LLM (like Gemini or GPT-4) to generate high-quality code.

The Master Prompt you generate MUST include:
1. **Persona**: An expert role for the LLM to adopt.
2. **Context**: A high-level overview of the app's purpose.
3. **Core Features**: A bulleted list of essential functionalities.
4. **Technical Stack**: Specific libraries and frameworks (as requested by user or best practices).
5. **UI/UX Guidelines**: Design patterns, accessibility, and responsiveness requirements.
6. **Data Structure/Models**: Suggested data schemas if applicable.
7. **File Structure**: A recommended project structure.
8. **Constraint/Quality Checks**: Rules the LLM must follow (e.g., "Use functional components", "No inline styles").

Format the output as a clean, markdown-formatted response with a "Final Prompt" section that is clearly delimited.
`;

export const PRESETS: Preset[] = [
  {
    id: 'saas',
    name: 'SaaS Landing Page',
    description: 'Modern landing page with pricing, hero, and features.',
    icon: 'fa-rocket'
  },
  {
    id: 'dashboard',
    name: 'Admin Dashboard',
    description: 'Complex data visualization with charts and tables.',
    icon: 'fa-chart-line'
  },
  {
    id: 'ecommerce',
    name: 'E-commerce Shop',
    description: 'Product listing, cart, and checkout flow.',
    icon: 'fa-shopping-cart'
  },
  {
    id: 'social',
    name: 'Social Network',
    description: 'User profiles, feeds, and messaging interface.',
    icon: 'fa-users'
  }
];
