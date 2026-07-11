import type { OutboundLinkPort } from '../domain/ports';

export function createWebOutboundLinkAdapter(): OutboundLinkPort {
  return {
    open() {
      return Promise.resolve({ ok: false, reason: 'unsupported' });
    },
  };
}
