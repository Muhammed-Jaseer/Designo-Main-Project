import type { Shape } from '../types/index';
import { generateId } from './canvas';

export interface DesignElement {
  type: 'button' | 'title' | 'card' | 'input' | 'icon' | 'heading' | 'text' | 'section';
  content?: string;
  color?: string;
  width?: number;
  height?: number;
}

export interface ParsedDesign {
  elements: DesignElement[];
  title?: string;
  description?: string;
}

// Simple AI-like parser for design prompts
export const parseDesignPrompt = (prompt: string): ParsedDesign => {
  const elements: DesignElement[] = [];
  const promptLower = prompt.toLowerCase();

  // Detect login form
  if (promptLower.includes('login') || promptLower.includes('sign in')) {
    return {
      elements: [
        { type: 'heading', content: 'Sign In', color: '#00d9ff', width: 400, height: 50 },
        { type: 'input', content: 'Email address', width: 350, height: 45 },
        { type: 'input', content: 'Password', width: 350, height: 45 },
        { type: 'button', content: 'Sign In', color: '#00d9ff', width: 350, height: 45 },
        { type: 'text', content: "Don't have an account? Sign up", color: '#999999', width: 350, height: 30 },
      ],
      title: 'Login Form',
    };
  }

  // Detect product card
  if (promptLower.includes('product') || promptLower.includes('item')) {
    return {
      elements: [
        { type: 'card', width: 280, height: 350 },
        { type: 'icon', width: 260, height: 180 },
        { type: 'heading', content: 'Product Title', color: '#ffffff', width: 260, height: 40 },
        { type: 'text', content: '$99.99', color: '#00d9ff', width: 260, height: 30 },
        { type: 'button', content: 'Add to Cart', color: '#00d9ff', width: 260, height: 40 },
      ],
      title: 'Product Card',
    };
  }

  // Detect navigation bar
  if (promptLower.includes('navbar') || promptLower.includes('nav bar') || promptLower.includes('header')) {
    return {
      elements: [
        { type: 'card', width: 1200, height: 70 },
        { type: 'heading', content: 'Logo', color: '#00d9ff', width: 100, height: 50 },
        { type: 'button', content: 'Home', color: '#cccccc', width: 80, height: 40 },
        { type: 'button', content: 'About', color: '#cccccc', width: 80, height: 40 },
        { type: 'button', content: 'Contact', color: '#cccccc', width: 80, height: 40 },
      ],
      title: 'Navigation Bar',
    };
  }

  // Detect hero section
  if (promptLower.includes('hero') || promptLower.includes('banner')) {
    return {
      elements: [
        { type: 'card', width: 1200, height: 500 },
        { type: 'heading', content: 'Welcome to Our Site', color: '#00d9ff', width: 600, height: 80 },
        { type: 'text', content: 'Discover amazing features and services', color: '#cccccc', width: 600, height: 50 },
        { type: 'button', content: 'Get Started', color: '#00d9ff', width: 200, height: 50 },
      ],
      title: 'Hero Section',
    };
  }

  // Detect contact form
  if (promptLower.includes('contact') && promptLower.includes('form')) {
    return {
      elements: [
        { type: 'heading', content: 'Contact Us', color: '#00d9ff', width: 400, height: 50 },
        { type: 'input', content: 'Your Name', width: 350, height: 45 },
        { type: 'input', content: 'Your Email', width: 350, height: 45 },
        { type: 'input', content: 'Subject', width: 350, height: 45 },
        { type: 'text', content: 'Message (optional)', color: '#999999', width: 350, height: 20 },
        { type: 'button', content: 'Send Message', color: '#00d9ff', width: 350, height: 45 },
      ],
      title: 'Contact Form',
    };
  }

  // Detect card grid / dashboard
  if (promptLower.includes('grid') || promptLower.includes('dashboard') || promptLower.includes('layout')) {
    return {
      elements: [
        { type: 'heading', content: 'Dashboard', color: '#00d9ff', width: 400, height: 50 },
        { type: 'card', width: 280, height: 200 },
        { type: 'card', width: 280, height: 200 },
        { type: 'card', width: 280, height: 200 },
        { type: 'card', width: 280, height: 200 },
      ],
      title: 'Dashboard Grid',
    };
  }

  // Standard element detection
  if (promptLower.includes('button') || promptLower.includes('submit') || promptLower.includes('click')) {
    elements.push({
      type: 'button',
      content: extractText(prompt, 'button') || 'Click Me',
      color: '#00d9ff',
      width: 140,
      height: 45,
    });
  }

  if (promptLower.includes('title') || promptLower.includes('heading') || promptLower.includes('header')) {
    elements.push({
      type: 'title',
      content: extractText(prompt, 'title') || 'Welcome',
      color: '#00d9ff',
      width: 400,
      height: 60,
    });
  }

  if (promptLower.includes('card') || promptLower.includes('box')) {
    elements.push({
      type: 'card',
      width: 300,
      height: 350,
      color: '#2a2a2a',
    });
  }

  if (promptLower.includes('input') || promptLower.includes('textbox') || promptLower.includes('field')) {
    elements.push({
      type: 'input',
      content: extractText(prompt, 'input') || 'Enter text...',
      width: 300,
      height: 45,
      color: '#3a3a3a',
    });
  }

  if (promptLower.includes('icon') || promptLower.includes('emoji')) {
    elements.push({
      type: 'icon',
      width: 60,
      height: 60,
    });
  }

  // If no specific elements detected, create a professional layout
  if (elements.length === 0) {
    return {
      elements: [
        { type: 'heading', content: 'New Project', color: '#00d9ff', width: 400, height: 50 },
        { type: 'card', width: 500, height: 300 },
        { type: 'button', content: 'Continue', color: '#00d9ff', width: 150, height: 45 },
      ],
      title: 'Generated Design',
    };
  }

  return { elements, title: 'Generated Design' };
};

// Extract specific text from prompt
const extractText = (prompt: string, keyword: string): string | null => {
  const regex = new RegExp(`(?:${keyword}\\s+(?:with|saying|labeled|named)?\\s+["']([^"']+)["']|["']([^"']+)["']\\s+${keyword})`, 'i');
  const match = prompt.match(regex);
  return match ? match[1] || match[2] : null;
};

// Convert parsed design to shapes with proper positioning
export const generateShapesFromDesign = (
  design: ParsedDesign,
  startY: number = 100
): Shape[] => {
  const shapes: Shape[] = [];
  let yPosition = startY;
  let xPosition = 100;

  design.elements.forEach((element, index) => {
    const baseShape: Shape = {
      id: generateId(),
      type: element.type === 'button' || element.type === 'input' || element.type === 'card' ? 'rectangle' : element.type === 'title' || element.type === 'heading' || element.type === 'text' ? 'text' : 'rectangle',
      position: { x: xPosition, y: yPosition },
      size: {
        width: element.width || 200,
        height: element.height || 50,
      },
      rotation: 0,
      fill: element.color || '#00d9ff',
      stroke: 'transparent',
      strokeWidth: 0,
      opacity: 1,
      locked: false,
      hidden: false,
      zIndex: index + 1,
      name: `${element.type.charAt(0).toUpperCase() + element.type.slice(1)} ${index + 1}`,
      blendMode: 'normal',
      shadows: [],
    };

    // Customize based on element type
    if (element.type === 'button') {
      baseShape.fill = '#00d9ff';
      baseShape.stroke = '#00d9ff';
      baseShape.strokeWidth = 0;
      baseShape.type = 'rectangle';
      baseShape.textContent = element.content || 'Button';
      baseShape.fontSize = 14;
      baseShape.fontFamily = 'Arial';
      baseShape.fontWeight = 'bold';
      baseShape.size = { width: element.width || 140, height: element.height || 45 };
      baseShape.cornerRadius = 6;
    } else if (element.type === 'title' || element.type === 'heading') {
      baseShape.type = 'text';
      baseShape.fill = '#00d9ff';
      baseShape.stroke = 'transparent';
      baseShape.strokeWidth = 0;
      baseShape.textContent = element.content || 'Title';
      baseShape.fontSize = 32;
      baseShape.fontFamily = 'Arial';
      baseShape.fontWeight = 'bold';
      baseShape.size = { width: element.width || 400, height: element.height || 60 };
    } else if (element.type === 'text') {
      baseShape.type = 'text';
      baseShape.fill = '#cccccc';
      baseShape.stroke = 'transparent';
      baseShape.strokeWidth = 0;
      baseShape.textContent = element.content || 'Text content';
      baseShape.fontSize = 14;
      baseShape.fontFamily = 'Arial';
      baseShape.size = { width: element.width || 400, height: element.height || 100 };
    } else if (element.type === 'card') {
      baseShape.type = 'rectangle';
      baseShape.fill = '#2a2a2a';
      baseShape.stroke = '#3a3a3a';
      baseShape.strokeWidth = 1;
      baseShape.cornerRadius = 8;
      baseShape.size = { width: element.width || 300, height: element.height || 350 };
    } else if (element.type === 'input') {
      baseShape.type = 'rectangle';
      baseShape.fill = '#1a1a1a';
      baseShape.stroke = '#3a3a3a';
      baseShape.strokeWidth = 1;
      baseShape.cornerRadius = 4;
      baseShape.size = { width: element.width || 300, height: element.height || 45 };
      baseShape.textContent = element.content || 'Enter text...';
      baseShape.fontSize = 14;
      baseShape.fontFamily = 'Arial';
      baseShape.fill = '#1a1a1a';
    } else if (element.type === 'icon') {
      baseShape.type = 'circle';
      baseShape.fill = '#00d9ff';
      baseShape.stroke = '#00d9ff';
      baseShape.size = { width: element.width || 60, height: element.height || 60 };
    }

    shapes.push(baseShape);

    // Update position for next element
    yPosition += (element.height || 50) + 25;

    // Wrap to next row if needed (grid layout for cards)
    if (element.type === 'card' && index % 2 === 1) {
      xPosition = 100;
      yPosition += 30;
    } else if (element.type === 'card' && index % 2 === 0) {
      xPosition = 450;
      yPosition -= (element.height || 350) + 25;
    }
  });

  return shapes;
};

// Generate description of what was created
export const generateCreatedDescription = (elements: DesignElement[]): string => {
  if (elements.length === 0) return 'Created a blank design';

  const elementNames = elements.map((el) => {
    const name = el.type.charAt(0).toUpperCase() + el.type.slice(1);
    return el.content ? `${name} "${el.content}"` : name;
  });

  return `I've created a design with: ${elementNames.join(', ')}. You can now edit each element by selecting it and adjusting properties in the right panel.`;
};
