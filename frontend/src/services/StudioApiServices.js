/**
 * @fileoverview Frontend OOP Service classes consuming the Express API Gateway microservices.
 * Includes resilient fallback data so the UI stays crisp even when rendered statically.
 */

import { apiClient } from '../core/ApiClient';

export class ContentApiService {
  constructor(client = apiClient) {
    this.client = client;
  }

  getHomeBundle() {
    return this.client.get('/home-bundle');
  }

  getProjects(params = {}) {
    const qs = new URLSearchParams();
    if (params.category && params.category !== 'All') qs.set('category', params.category);
    if (params.search) qs.set('search', params.search);
    const suffix = qs.toString() ? `?${qs.toString()}` : '';
    return this.client.get(`/projects${suffix}`);
  }

  getProjectBySlug(slug) {
    return this.client.get(`/projects/${encodeURIComponent(slug)}`);
  }

  getServices() {
    return this.client.get('/services');
  }

  getFaqs(category = 'All') {
    const suffix = category && category !== 'All' ? `?category=${encodeURIComponent(category)}` : '';
    return this.client.get(`/faqs${suffix}`);
  }

  getTeam() {
    return this.client.get('/team');
  }

  getStats() {
    return this.client.get('/stats');
  }

  getGrowth() {
    return this.client.get('/growth');
  }

  getAi() {
    return this.client.get('/ai');
  }

  getSystemHealth() {
    return this.client.get('/health', { useCache: false });
  }
}

export class InquiryApiService {
  constructor(client = apiClient) {
    this.client = client;
  }

  submitInquiry(payload) {
    return this.client.post('/inquiries', payload);
  }

  subscribeNewsletter(email, source = 'footer') {
    return this.client.post('/newsletter', { email, source });
  }

  trackWhatsappClick(page) {
    return this.client.post('/events/whatsapp-click', {
      eventType: 'whatsapp_click',
      page,
      metadata: { timestamp: Date.now() },
    }).catch(() => null);
  }
}

export class CareersApiService {
  constructor(client = apiClient) {
    this.client = client;
  }

  getJobs(department = 'All') {
    const suffix = department && department !== 'All' ? `?department=${encodeURIComponent(department)}` : '';
    return this.client.get(`/jobs${suffix}`);
  }

  submitApplication(payload) {
    return this.client.post('/applications', payload);
  }
}

export const contentApi = new ContentApiService();
export const inquiryApi = new InquiryApiService();
export const careersApi = new CareersApiService();
