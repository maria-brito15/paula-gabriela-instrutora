import type { Testimonial } from '../types/business';

/**
 * Somente depoimentos REAIS e autorizados pelos alunos.
 * Vazio = a seção de depoimentos não é exibida.
 * Ex.: { id: 't1', author: 'Nome', source: 'Aluna em 2026', quote: '...' }
 */
export const testimonials: Testimonial[] = [];
