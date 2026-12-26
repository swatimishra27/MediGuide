import { handleChat } from '../../server/chat.js'

export default handleChat

export const config = {
  path: '/api/chat',
  // Each request costs money, so limit how often one visitor can call it.
  rateLimit: { windowLimit: 10, windowSize: 60, aggregateBy: ['ip', 'domain'] },
}
