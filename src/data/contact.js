export const EMAIL = 'dejamachadamu@gmail.com'

/** Telegram username without @ — update if your handle is different. */
export const TELEGRAM_USER = '@viva2421'

/**
 * WhatsApp number in international format, digits only (no + or spaces).
 * Ethiopia example: 2519XXXXXXXX
 */
export const WHATSAPP_NUMBER = '251978249131'

export const contactChannels = [
  {
    id: 'email',
    label: 'Email',
    handle: EMAIL,
    href: `mailto:${EMAIL}`,
    description: 'Best for detailed briefs and files.',
  },
  {
    id: 'telegram',
    label: 'Telegram',
    handle: `@${TELEGRAM_USER}`,
    href: `https://t.me/${TELEGRAM_USER}`,
    description: 'Fast chat for questions and updates.',
  },
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    handle: `+${WHATSAPP_NUMBER}`,
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent('Hello Dejamach, I would like to talk about a project.')}`,
    description: 'Message or call on WhatsApp.',
  },
]
