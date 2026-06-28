const BOT_UA_PATTERNS = [
  /googlebot/i,
  /bingbot/i,
  /slurp/i,
  /duckduckbot/i,
  /baiduspider/i,
  /yandexbot/i,
  /facebookexternalhit/i,
  /twitterbot/i,
  /linkedinbot/i,
  /applebot/i,
  /semrushbot/i,
  /ahrefsbot/i,
  /petalbot/i,
  /mj12bot/i,
  /dotbot/i,
  /rogerbot/i,
  /screaming frog/i,
  /uptimerobot/i,
  /pingdom/i,
  /crawler/i,
  /spider/i,
  /\bbot\b/i,
]

// Common Google crawler IP prefixes
const BOT_IP_PREFIXES = [
  '66.249.',
  '64.233.',
  '72.14.',
  '74.125.',
  '209.85.',
  '216.239.',
]

const EXCLUDED_PAGES = ['/admin']

export function isPrivateIp(ip) {
  if (!ip || ip === 'unknown') return true
  if (ip === '127.0.0.1' || ip === '::1') return true
  if (ip.startsWith('192.168.') || ip.startsWith('10.') || ip.startsWith('172.')) return true
  if (ip.startsWith('fc') || ip.startsWith('fd') || ip.startsWith('fe80:')) return true
  return false
}

export function isBotUserAgent(userAgent) {
  if (!userAgent) return false
  return BOT_UA_PATTERNS.some((pattern) => pattern.test(userAgent))
}

export function isBotIp(ip) {
  if (!ip || ip === 'unknown') return false
  return BOT_IP_PREFIXES.some((prefix) => ip.startsWith(prefix))
}

export function isBot({ userAgent, ip } = {}) {
  return isBotUserAgent(userAgent) || isBotIp(ip)
}

export function isExcludedPage(page) {
  if (!page) return false
  return EXCLUDED_PAGES.some(
    (excluded) => page === excluded || page.startsWith(`${excluded}/`)
  )
}

export function shouldTrack({ ip, userAgent, page }) {
  if (isExcludedPage(page)) {
    return { track: false, reason: 'excluded_page' }
  }
  if (isPrivateIp(ip)) {
    return { track: false, reason: 'private_ip' }
  }
  if (isBot({ userAgent, ip })) {
    return { track: false, reason: 'bot' }
  }
  return { track: true }
}

export function classifyVisitor(visitor) {
  if (
    isExcludedPage(visitor?.page) ||
    isPrivateIp(visitor?.ip) ||
    isBot({ userAgent: visitor?.user_agent, ip: visitor?.ip })
  ) {
    return 'bot'
  }
  return 'human'
}
