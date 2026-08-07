import { templates } from '../data/templates';
import type { Template, Category } from '../types/template';

const delay = (ms: number = 100) => new Promise(resolve => setTimeout(resolve, ms));

export async function getTemplates(): Promise<Template[]> {
  await delay();
  return templates;
}

export async function getTemplateBySlug(slug: string): Promise<Template | undefined> {
  await delay();
  return templates.find(t => t.slug === slug);
}

export async function getFeaturedTemplates(): Promise<Template[]> {
  await delay();
  return templates.filter(t => t.featured);
}

export async function getTemplatesByCategory(category: Category): Promise<Template[]> {
  await delay();
  return templates.filter(t => t.category === category);
}

export async function searchTemplates(query: string): Promise<Template[]> {
  await delay();
  const lowerQuery = query.toLowerCase();
  return templates.filter(
    t => t.title.toLowerCase().includes(lowerQuery) || 
         t.description.toLowerCase().includes(lowerQuery) ||
         t.category.toLowerCase().includes(lowerQuery)
  );
}

export async function getRelatedTemplates(slug: string, limit: number = 3): Promise<Template[]> {
  await delay();
  const current = templates.find(t => t.slug === slug);
  if (!current) return [];
  return templates
    .filter(t => t.slug !== slug && t.category === current.category)
    .slice(0, limit);
}
