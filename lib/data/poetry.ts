export type PoetryEntry = {
  id: string
  index: string
  title: string
  subtitle: string
  theme: string
  lines: readonly string[]
  translation: string
}

export const POETRY_BOOK = {
  title: 'मनमौजी',
  romanized: 'Manmauji',
  format: 'Hindi Poetry & Creative Prose · Amazon Kindle Direct Publishing (KDP)',
  note: 'Between cloud architectures, AI research, and late-night timelines, poetry is where curiosity slows down into honest reflection. Replace or expand these verses anytime in lib/data/poetry.ts.',
} as const

export const POETRY_PIECES: readonly PoetryEntry[] = [
  {
    id: 'safar',
    index: '01',
    title: 'सफ़र और सवाल',
    subtitle: 'Safar aur Sawaal',
    theme: 'Curiosity',
    lines: [
      'रास्ते ख़ुद नहीं मिलते, उन्हें चलकर बनाना पड़ता है,',
      'हर जवाब से पहले, एक नया सवाल जगाना पड़ता है।',
      'मंज़िल की ख़बर सबको है, पर बात तो इस सफ़र की है,',
      'सीखने की ज़िद हो अगर, तो हर मोड़ पर नया ज़माना मिलता है।',
    ],
    translation:
      'Paths are never simply handed to you — they are shaped by walking them. Before every answer, a new question has to awaken.',
  },
  {
    id: 'khamoshi',
    index: '02',
    title: 'ख़ामोशी के अल्फ़ाज़',
    subtitle: 'Khamoshi ke Alfaaz',
    theme: 'Reflection',
    lines: [
      'शोर के इस दौर में, कुछ बातें अनकही रह जाती हैं,',
      'जो दिल के सबसे क़रीब हों, वही कविता बन जाती हैं।',
      'काग़ज़ पर उतरते ही, हर उलझन हल्की लगने लगती है,',
      'मनमौजी सा ये मन, फिर अपनी ही धुन में बहने लगता है।',
    ],
    translation:
      'In a noisy era, some thoughts stay unspoken — and the ones closest to the heart quietly turn into poetry.',
  },
  {
    id: 'taare',
    index: '03',
    title: 'सितारों से आगे',
    subtitle: 'Sitaaron se Aage',
    theme: 'Wonder',
    lines: [
      'आसमान सिर्फ़ देखने के लिए नहीं, सोच को पंख देने के लिए है,',
      'हर छोटी सी कोशिश भी, किसी बड़े ख़्वाब की पहली सीढ़ी है।',
      'रुकना नहीं है जब तक, जिज्ञासा ज़िंदा है भीतर,',
      'क्योंकि हर नया कल, आज के हौसले की ही लिखी हुई चिट्ठी है।',
    ],
    translation:
      'The sky is not merely to gaze at — it exists to give wings to thought. Every small effort is the first step toward a larger dream.',
  },
] as const
