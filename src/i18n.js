import { ref } from 'vue'

export const locales = [
  { code: 'en', flag: '🇬🇧', label: 'English' },
  { code: 'nl', flag: '🇳🇱', label: 'Nederlands' },
  { code: 'pt', flag: '🇧🇷', label: 'Português' },
]

const messages = {
  en: {
    nav: { about: 'About', videos: 'Videos', gallery: 'Photos', shows: 'Shows' },
    hero: {
      h1: 'Bambas Roda de Samba — Brazilian Samba Band in Amsterdam',
      tagline: '🇧🇷 Bringing the joy of Brazilian samba to events across the Netherlands 🇳🇱',
      book: 'Book the band',
    },
    marquee: {
      items: ['Live samba', 'Roda de samba', 'Parties', 'Weddings', 'Corporate events', 'Birthdays'],
    },
    about: {
      tag: 'About',
      heading: 'Samba & the Roda de Samba',
      photoAlt: 'Bambas member playing',
      lead: "Samba is one of Brazil's most iconic and beloved musical genres, deeply rooted in the country's cultural identity.",
      paragraphs: [
        'Born in the late 19th century in Bahia state, samba emerged from the fusion of African rhythms brought by enslaved people, European musical influences, and indigenous Brazilian sounds. Migrants from Bahia brought samba to Rio de Janeiro in the early 20th century, where it gained widespread popularity and evolved into urban samba, becoming a powerful expression of Brazilian identity.',
        'The roda de samba (samba circle) is a traditional gathering where musicians come together in an informal setting to play, sing, and celebrate. This communal practice emphasizes participation, improvisation, and the joy of making music together. Unlike formal performances, roda de samba creates an intimate atmosphere where everyone—musicians and audience alike—becomes part of the musical experience.',
        "For Brazilian culture, samba represents more than just music; it's a symbol of resistance, community, and national pride. It continues to be a vital part of celebrations, keeping alive the stories, rhythms, and spirit of Brazil.",
        "Bambas plays samba de raiz, roots samba: traditional samba, played around the table the way it is played in the rodas of Brazil.",
      ],
      creed: 'We play with our hearts. What we play has to mean something to us.',
    },
    video: { tag: 'Watch', heading: 'Live performance', posterAlt: 'Bambas live', birthdayCaption: "Wagner Moura's 50th birthday", toekomstmuziekCaption: 'Toekomstmuziek, Amsterdam', chefCaption: 'Chef, Amsterdam', monoCaption: 'Mono, Rotterdam', electionsCaption: 'Brazilian elections party 2026' },
    gallery: {
      tag: 'Photos',
      heading: 'Moments from the roda',
    },
    shows: {
      tag: 'Shows',
      heading: 'Upcoming shows',
      tickets: 'Tickets',
      location: 'Location',
      freeEntry: 'Free entry',
      cancelled: 'Cancelled',
      monthlyFriday: 'Monthly Friday roda de samba',
      freeTicket: 'Free ticket',
      playsAt: 'Bambas plays',
      moreInfo: 'More info',
      moreInfoSoon: 'More info soon',
      seePast: 'See past shows',
      hidePast: 'Hide past shows',
      privateNote: "We also play private events — weddings, birthdays, parties — that aren't listed here.",
      privateNoteCta: 'Want samba at yours?',
      noShows: 'Only private events coming up — follow us on Instagram for public show announcements.',
      backToShows: '← All shows',
      past: 'This show has already taken place.',
      eventPage: "Organiser's event page",
      shopNewTab: 'Shop not loading? Open it in a new tab',
      notFound: "We couldn't find this show.",
      fridaySoon: 'The date of our next Friday roda is coming soon. Follow us on Instagram to hear it first.',
      share: 'Share on WhatsApp',
      shareText: 'Upcoming shows of Bambas Roda de Samba',
    },
    book: {
      heading: 'Want samba<br>at your party?',
      text: 'Weddings, birthdays, corporate events or just a good time with friends — Bambas brings the full roda to you. Based near Amsterdam, playing across the whole of the Netherlands and beyond.',
      name: 'Name',
      namePh: 'Your name',
      email: 'Email',
      emailPh: 'your@email.com',
      phone: 'Phone / WhatsApp',
      phonePh: '+31 6 00 00 00 00',
      event: 'Event type · Date',
      eventPh: 'e.g. Wedding, Oct 12',
      message: 'Message',
      messagePh: 'Tell us a bit about the event',
      send: 'Send request',
      sending: 'Sending…',
      success: "Thanks! Your request was sent — we'll be in touch soon. 🥁",
      errRequired: 'This field is required',
      errEmail: 'Please enter a valid email address',
      errPhone: 'Please enter a valid phone number',
      errorBefore: 'Something went wrong. Please try again, or reach us on',
      errorMid: 'or at',
    },
    footer: {
      tagline: '🇧🇷 Bringing the joy of Brazilian samba to events across the Netherlands 🇳🇱',
      menu: 'Menu',
      contact: 'Contact',
      links: { about: 'About', videos: 'Videos', gallery: 'Photos', shows: 'Shows', rotterdam: 'Samba in Rotterdam', book: 'Book us' },
      rights: '© 2026 Bambas Roda de Samba · All rights reserved',
      pressKit: 'Press kit (PDF)',
      review: 'Leave us a review on Google',
    },
    rotterdam: {
      h1: 'Roda de samba in Rotterdam',
      lead: 'Bambas Roda de Samba brings live Brazilian samba to Rotterdam: musicians around a table with cavaquinho, guitar, percussion and voices, and the crowd singing and dancing close around them.',
      text: 'We are based near Amsterdam and play both cities. Our Rotterdam dates are listed here as soon as they are confirmed.',
      upcoming: 'Upcoming in Rotterdam',
      none: 'No Rotterdam date announced yet. Follow us on Instagram to hear it first.',
      past: 'Played in Rotterdam',
      bookText: 'Have a venue, festival or party in Rotterdam?',
      bookCta: 'Book the band',
    },
    ig: { follow: 'Follow us on Instagram' },
  },

  nl: {
    nav: { about: 'Over ons', videos: "Video's", gallery: "Foto's", shows: 'Shows' },
    hero: {
      h1: 'Bambas Roda de Samba — Braziliaanse Sambaband in Amsterdam',
      tagline: '🇧🇷 De vreugde van Braziliaanse samba naar evenementen door heel Nederland 🇳🇱',
      book: 'Boek de band',
    },
    marquee: {
      items: ['Live samba', 'Roda de samba', 'Feesten', 'Bruiloften', 'Bedrijfsevenementen', 'Verjaardagen'],
    },
    about: {
      tag: 'Over ons',
      heading: 'Samba & de Roda de Samba',
      photoAlt: 'Spelend Bambas-bandlid',
      lead: 'Samba is een van de meest iconische en geliefde muziekgenres van Brazilië, diep geworteld in de culturele identiteit van het land.',
      paragraphs: [
        'Ontstaan aan het einde van de 19e eeuw in de staat Bahia, kwam samba voort uit de versmelting van Afrikaanse ritmes die door tot slaaf gemaakte mensen werden meegebracht, Europese muzikale invloeden en inheemse Braziliaanse klanken. Migranten uit Bahia brachten samba begin 20e eeuw naar Rio de Janeiro, waar het enorm populair werd en uitgroeide tot stedelijke samba — een krachtige uiting van de Braziliaanse identiteit.',
        'De roda de samba (sambakring) is een traditionele samenkomst waar muzikanten in een informele setting samenkomen om te spelen, te zingen en te vieren. Deze gezamenlijke traditie draait om deelname, improvisatie en het plezier van samen muziek maken. Anders dan bij formele optredens creëert de roda de samba een intieme sfeer waarin iedereen — muzikanten én publiek — deel wordt van de muzikale ervaring.',
        'Voor de Braziliaanse cultuur is samba meer dan alleen muziek; het is een symbool van verzet, gemeenschap en nationale trots. Het blijft een essentieel onderdeel van vieringen en houdt de verhalen, ritmes en de geest van Brazilië levend.',
        "Bambas speelt samba de raiz, letterlijk 'samba van de wortels' (roots samba): traditionele samba, gespeeld rond de tafel zoals in de rodas in Brazilië.",
      ],
      creed: 'Wij spelen met ons hart. Wat we spelen moet iets voor ons betekenen.',
    },
    video: { tag: 'Kijken', heading: 'Live optreden', posterAlt: 'Bambas live', birthdayCaption: "Wagner Moura's 50e verjaardag", toekomstmuziekCaption: 'Toekomstmuziek, Amsterdam', chefCaption: 'Chef, Amsterdam', monoCaption: 'Mono, Rotterdam', electionsCaption: 'Braziliaans verkiezingsfeest 2026' },
    gallery: {
      tag: "Foto's",
      heading: 'Momenten uit de roda',
    },
    shows: {
      tag: 'Shows',
      heading: 'Aankomende shows',
      tickets: 'Tickets',
      location: 'Locatie',
      freeEntry: 'Gratis toegang',
      cancelled: 'Geannuleerd',
      monthlyFriday: 'Maandelijkse roda de samba op vrijdag',
      freeTicket: 'Gratis ticket',
      playsAt: 'Bambas speelt',
      moreInfo: 'Meer info',
      moreInfoSoon: 'Meer info volgt',
      seePast: 'Bekijk eerdere shows',
      hidePast: 'Verberg eerdere shows',
      privateNote: 'We spelen ook op privé-evenementen — bruiloften, verjaardagen, feesten — die hier niet vermeld staan.',
      privateNoteCta: 'Samba op jouw feest?',
      noShows: 'Alleen privé-evenementen op de agenda — volg ons op Instagram voor aankondigingen van openbare shows.',
      backToShows: '← Alle shows',
      past: 'Deze show is al geweest.',
      eventPage: 'Evenementpagina van de organisator',
      shopNewTab: 'Laadt de shop niet? Open hem in een nieuw tabblad',
      notFound: 'We konden deze show niet vinden.',
      fridaySoon: 'De datum van onze volgende vrijdag-roda volgt snel. Volg ons op Instagram om het als eerste te horen.',
      share: 'Deel via WhatsApp',
      shareText: 'De komende shows van Bambas Roda de Samba',
    },
    book: {
      heading: 'Samba op<br>jouw feest?',
      text: 'Bruiloften, verjaardagen, bedrijfsevenementen of gewoon een gezellige avond met vrienden — Bambas brengt de complete roda naar jou toe. Gevestigd rond Amsterdam, actief in heel Nederland en daarbuiten.',
      name: 'Naam',
      namePh: 'Je naam',
      email: 'E-mail',
      emailPh: 'jouw@email.com',
      phone: 'Telefoon / WhatsApp',
      phonePh: '+31 6 00 00 00 00',
      event: 'Soort evenement · Datum',
      eventPh: 'bijv. Bruiloft, 12 okt',
      message: 'Bericht',
      messagePh: 'Vertel ons iets over het evenement',
      send: 'Aanvraag versturen',
      sending: 'Versturen…',
      success: 'Bedankt! Je aanvraag is verzonden — we nemen snel contact op.',
      errRequired: 'Dit veld is verplicht',
      errEmail: 'Voer een geldig e-mailadres in',
      errPhone: 'Voer een geldig telefoonnummer in',
      errorBefore: 'Er ging iets mis. Probeer het opnieuw, of bereik ons via',
      errorMid: 'of op',
    },
    footer: {
      tagline: '🇧🇷 De vreugde van Braziliaanse samba naar evenementen door heel Nederland 🇳🇱',
      menu: 'Menu',
      contact: 'Contact',
      links: { about: 'Over ons', videos: "Video's", gallery: "Foto's", shows: 'Shows', rotterdam: 'Samba in Rotterdam', book: 'Boek ons' },
      rights: '© 2026 Bambas Roda de Samba · Alle rechten voorbehouden',
      pressKit: 'Perskit (PDF)',
      review: 'Laat een review achter op Google',
    },
    rotterdam: {
      h1: 'Roda de samba in Rotterdam',
      lead: 'Bambas Roda de Samba brengt live Braziliaanse samba naar Rotterdam: muzikanten rond een tafel met cavaquinho, gitaar, percussie en zang, en het publiek dat er dicht omheen meezingt en danst.',
      text: 'We komen uit de regio Amsterdam en spelen in beide steden. Onze data in Rotterdam staan hier zodra ze vastliggen.',
      upcoming: 'Binnenkort in Rotterdam',
      none: 'Nog geen datum in Rotterdam bekend. Volg ons op Instagram en hoor het als eerste.',
      past: 'Eerder in Rotterdam',
      bookText: 'Een zaal, festival of feest in Rotterdam?',
      bookCta: 'Boek de band',
    },
    ig: { follow: 'Volg ons op Instagram' },
  },

  pt: {
    nav: { about: 'Sobre', videos: 'Vídeos', gallery: 'Fotos', shows: 'Shows' },
    hero: {
      h1: 'Bambas Roda de Samba — Banda de Samba Brasileira em Amsterdã',
      tagline: '🇧🇷 Levando a alegria do samba brasileiro para eventos por toda a Holanda 🇳🇱',
      book: 'Contrate a banda',
    },
    marquee: {
      items: ['Samba ao vivo', 'Roda de samba', 'Festas', 'Casamentos', 'Eventos corporativos', 'Aniversários'],
    },
    about: {
      tag: 'Sobre',
      heading: 'O Samba & a Roda de Samba',
      photoAlt: 'Integrante da Bambas tocando',
      lead: 'O samba é um dos gêneros musicais mais icônicos e queridos do Brasil, profundamente enraizado na identidade cultural do país.',
      paragraphs: [
        'Nascido no fim do século XIX no estado da Bahia, o samba surgiu da fusão de ritmos africanos trazidos por pessoas escravizadas, influências musicais europeias e sons indígenas brasileiros. Migrantes baianos levaram o samba ao Rio de Janeiro no início do século XX, onde ganhou enorme popularidade e evoluiu para o samba urbano, tornando-se uma poderosa expressão da identidade brasileira.',
        'A roda de samba é um encontro tradicional em que os músicos se reúnem de forma informal para tocar, cantar e celebrar. Essa prática coletiva valoriza a participação, a improvisação e a alegria de fazer música juntos. Diferente de apresentações formais, a roda de samba cria uma atmosfera intimista em que todos — músicos e público — fazem parte da experiência musical.',
        'Para a cultura brasileira, o samba representa mais do que música; é um símbolo de resistência, comunidade e orgulho nacional. Continua sendo parte essencial das celebrações, mantendo vivas as histórias, os ritmos e o espírito do Brasil.',
        'O Bambas toca samba de raiz: o samba tradicional, tocado em volta da mesa como nas rodas do Brasil.',
      ],
      creed: 'Tocamos com o coração. O que tocamos precisa significar algo para nós.',
    },
    video: { tag: 'Assista', heading: 'Ao vivo', posterAlt: 'Bambas ao vivo', birthdayCaption: 'Aniversário de 50 anos do Wagner Moura', toekomstmuziekCaption: 'Toekomstmuziek, Amsterdã', chefCaption: 'Chef, Amsterdã', monoCaption: 'Mono, Roterdã', electionsCaption: 'Festa das eleições brasileiras 2026' },
    gallery: {
      tag: 'Fotos',
      heading: 'Momentos da roda',
    },
    shows: {
      tag: 'Shows',
      heading: 'Próximos shows',
      tickets: 'Ingressos',
      location: 'Localização',
      freeEntry: 'Entrada gratuita',
      cancelled: 'Cancelado',
      monthlyFriday: 'Roda de samba mensal de sexta',
      freeTicket: 'Ingresso grátis',
      playsAt: 'A Bambas toca',
      moreInfo: 'Mais info',
      moreInfoSoon: 'Mais info em breve',
      seePast: 'Ver shows anteriores',
      hidePast: 'Ocultar shows anteriores',
      privateNote: 'Também tocamos em eventos privados — casamentos, aniversários, festas — que não aparecem aqui.',
      privateNoteCta: 'Quer samba na sua festa?',
      noShows: 'Somente eventos privados por enquanto — siga a gente no Instagram para saber dos próximos shows públicos.',
      backToShows: '← Todos os shows',
      past: 'Este show já aconteceu.',
      eventPage: 'Página do evento do organizador',
      shopNewTab: 'A loja não carrega? Abra numa nova aba',
      notFound: 'Não encontramos este show.',
      fridaySoon: 'A data da próxima roda de sexta sai em breve. Siga a gente no Instagram para saber primeiro.',
      share: 'Compartilhar no WhatsApp',
      shareText: 'Próximos shows do Bambas Roda de Samba',
    },
    book: {
      heading: 'Quer samba<br>na sua festa?',
      text: 'Casamentos, aniversários, eventos corporativos ou só um bom momento entre amigos — a Bambas leva a roda completa até você. Sediada perto de Amsterdã, tocando por toda a Holanda e além.',
      name: 'Nome',
      namePh: 'Seu nome',
      email: 'E-mail',
      emailPh: 'seu@email.com',
      phone: 'Telefone / WhatsApp',
      phonePh: '+31 6 00 00 00 00',
      event: 'Tipo de evento · Data',
      eventPh: 'ex.: Casamento, 12 out',
      message: 'Mensagem',
      messagePh: 'Conte um pouco sobre o evento',
      send: 'Enviar pedido',
      sending: 'Enviando…',
      success: 'Obrigado! Seu pedido foi enviado — entraremos em contato em breve.',
      errRequired: 'Este campo é obrigatório',
      errEmail: 'Por favor, insira um e-mail válido',
      errPhone: 'Por favor, insira um número de telefone válido',
      errorBefore: 'Algo deu errado. Tente novamente ou fale conosco no',
      errorMid: 'ou em',
    },
    footer: {
      tagline: '🇧🇷 Levando a alegria do samba brasileiro para eventos por toda a Holanda 🇳🇱',
      menu: 'Menu',
      contact: 'Contato',
      links: { about: 'Sobre', videos: 'Vídeos', gallery: 'Fotos', shows: 'Shows', rotterdam: 'Samba em Rotterdam', book: 'Contrate-nos' },
      rights: '© 2026 Bambas Roda de Samba · Todos os direitos reservados',
      pressKit: 'Press kit (PDF)',
      review: 'Deixe sua avaliação no Google',
    },
    rotterdam: {
      h1: 'Roda de samba em Rotterdam',
      lead: 'O Bambas Roda de Samba leva samba ao vivo para Rotterdam (Roterdã): músicos em volta da mesa com cavaquinho, violão, percussão e vozes, e o público cantando e sambando bem perto.',
      text: 'Somos da região de Amsterdam e tocamos nas duas cidades. As datas em Rotterdam aparecem aqui assim que são confirmadas.',
      upcoming: 'Próximas datas em Rotterdam',
      none: 'Ainda sem data marcada em Rotterdam. Siga a gente no Instagram para saber primeiro.',
      past: 'Já tocamos em Rotterdam',
      bookText: 'Tem um espaço, festival ou festa em Rotterdam?',
      bookCta: 'Contrate a banda',
    },
    ig: { follow: 'Siga-nos no Instagram' },
  },
}

const htmlLang = (code) => (code === 'pt' ? 'pt-BR' : code)

const detect = () => {
  try {
    const saved = localStorage.getItem('locale')
    if (saved && messages[saved]) return saved
  } catch (e) { /* ignore */ }
  const nav = (typeof navigator !== 'undefined' ? navigator.language : 'en').toLowerCase()
  if (nav.startsWith('nl')) return 'nl'
  if (nav.startsWith('pt')) return 'pt'
  return 'en'
}

const locale = ref(detect())

if (typeof document !== 'undefined') document.documentElement.lang = htmlLang(locale.value)

const setLocale = (code) => {
  if (!messages[code]) return
  locale.value = code
  try { localStorage.setItem('locale', code) } catch (e) { /* ignore */ }
  if (typeof document !== 'undefined') document.documentElement.lang = htmlLang(code)
}

const resolve = (obj, path) => path.split('.').reduce((o, k) => (o == null ? undefined : o[k]), obj)

const t = (key) => {
  const val = resolve(messages[locale.value], key)
  if (val !== undefined) return val
  const fallback = resolve(messages.en, key)
  return fallback === undefined ? key : fallback
}

export function useI18n() {
  return { locale, setLocale, t, locales }
}
