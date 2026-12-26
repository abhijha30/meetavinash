import { EMAIL } from '@/lib/constants/contact'
import type { Locale } from '@/lib/i18n/config'

export type PrivacySection = { heading: string; body: readonly string[] }
export type PrivacyCopy = {
  metaTitle: string; metaDescription: string; skip: string; home: string; nav: string; title: string; updated: string; intro: string; sections: readonly PrivacySection[]
}
export const PRIVACY_UPDATED = '2026-12-26'
export const PRIVACY_COPY: Record<Locale, PrivacyCopy> = {
  it: {
    metaTitle: 'Privacy · Avinash Kumar Jha', metaDescription: 'Informazioni sui dati trattati dal portfolio personale di Avinash Kumar Jha.',
    skip: 'Vai al contenuto', home: 'Home', nav: 'Navigazione', title: 'Privacy', updated: 'Aggiornata il 26 dicembre 2026',
    intro: 'Questa pagina descrive come questo sito portfolio gestisce i dati di navigazione e le statistiche opzionali.',
    sections: [
      { heading: 'Titolare del sito', body: [`Questo è il portfolio personale di Avinash Kumar Jha (Ghaziabad, Uttar Pradesh, India). Per qualsiasi domanda scrivi a ${EMAIL}.`] },
      { heading: 'Hosting e log tecnici', body: ['Il sito è ospitato su Vercel. Per consegnare le pagine e proteggere il servizio, il provider può elaborare dati tecnici standard come indirizzo IP, browser e pagina richiesta.'] },
      { heading: 'Statistiche opzionali', body: ['Eventuali strumenti di analisi vengono caricati solo se configurati e solo dopo il tuo consenso esplicito. Nessun dato viene venduto o usato per pubblicità.'] },
    ],
  },
  en: {
    metaTitle: 'Privacy · Avinash Kumar Jha', metaDescription: 'How Avinash Kumar Jha’s personal portfolio handles hosting logs and optional analytics.',
    skip: 'Skip to content', home: 'Home', nav: 'Navigation', title: 'Privacy', updated: 'Updated December 26, 2026',
    intro: 'This page explains what minimal technical data this portfolio processes and how optional analytics work.',
    sections: [
      { heading: 'Site owner', body: [`This is the personal portfolio of Avinash Kumar Jha (Ghaziabad, Uttar Pradesh, India). For any privacy questions, email ${EMAIL}.`] },
      { heading: 'Hosting and technical logs', body: ['This website is deployed on Vercel. Standard request metadata (IP address, user agent, requested URL) is processed solely to serve pages reliably and prevent abuse.'] },
      { heading: 'Optional analytics', body: ['Optional analytics tools load only when configured and only after explicit visitor consent. No personal data is sold or used for advertising.'] },
    ],
  },
}
