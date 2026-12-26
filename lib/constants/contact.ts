export const NAME = 'Avinash Kumar Jha'

export const EMAIL = 'akjhajk302004@gmail.com'
export const EMAIL_HREF = `mailto:${EMAIL}` as const

export const GITHUB_USER = 'abhijha30'
export const GITHUB_URL = `https://github.com/${GITHUB_USER}` as const
export const GITHUB_DISPLAY = `github.com/${GITHUB_USER}` as const

export const PORTFOLIO_REPO_URL = `${GITHUB_URL}/portfolio-cockpit` as const
export const ID_CARDS_REPO_URL = `${GITHUB_URL}/id_cards` as const

const LINKEDIN_SLUG = 'meetavinashh'
export const LINKEDIN_URL = `https://www.linkedin.com/in/${LINKEDIN_SLUG}` as const
export const LINKEDIN_DISPLAY = `linkedin.com/in/${LINKEDIN_SLUG}` as const

export const INSTAGRAM_USER = 'meetavinashh'
export const INSTAGRAM_URL = `https://instagram.com/${INSTAGRAM_USER}` as const

export const X_USER = 'i_avinashjha'
export const X_URL = `https://x.com/${X_USER}` as const

/** Primary connection link used by header/hero/contact CTAs. */
export const CAL_BOOKING_URL = LINKEDIN_URL

export const SOCIAL_URLS = [GITHUB_URL, LINKEDIN_URL, INSTAGRAM_URL, X_URL] as const
