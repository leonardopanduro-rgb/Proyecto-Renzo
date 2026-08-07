import { useState, useEffect } from 'react';
import type { Template } from '../types/template';
import * as templateService from '../services/templateService';

interface UseTemplatesReturn {
  templates: Template[];
  loading: boolean;
  error: string | null;
}

export function useTemplates(): UseTemplatesReturn {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    templateService.getTemplates()
      .then(setTemplates)
      .catch(() => setError('Error al cargar las plantillas'))
      .finally(() => setLoading(false));
  }, []);

  return { templates, loading, error };
}

export function useFeaturedTemplates(): UseTemplatesReturn {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    templateService.getFeaturedTemplates()
      .then(setTemplates)
      .catch(() => setError('Error al cargar las plantillas destacadas'))
      .finally(() => setLoading(false));
  }, []);

  return { templates, loading, error };
}

export function useTemplateBySlug(slug: string) {
  const [template, setTemplate] = useState<Template | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    templateService.getTemplateBySlug(slug)
      .then(t => setTemplate(t ?? null))
      .catch(() => setError('Error al cargar la plantilla'))
      .finally(() => setLoading(false));
  }, [slug]);

  return { template, loading, error };
}

export function useRelatedTemplates(slug: string, limit: number = 3): UseTemplatesReturn {
  const [templates, setTemplates] = useState<Template[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    templateService.getRelatedTemplates(slug, limit)
      .then(setTemplates)
      .catch(() => setError('Error al cargar plantillas relacionadas'))
      .finally(() => setLoading(false));
  }, [slug, limit]);

  return { templates, loading, error };
}
