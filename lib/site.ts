export const site = {
  name: 'High Premium',
  phone: '(22) 99213-5394',
  phone2: '(22) 99263-3502',
  // CRM URL — preserva a integração existente do CRM Bravo Oficinas
  whatsappUrl: 'https://crm.bravooficinas.com.br/api/public/r/590832f3',
  // Números diretos usados na distribuição por serviço (sessão do visitante)
  whatsappNumbers: ['5522992135394', '5522992633502'] as const,
  address: 'R. Poeta Vitorino Carriço, 100 - Jardim Olinda, Cabo Frio - RJ',
  city: 'Cabo Frio',
  state: 'RJ',
  region: 'Cabo Frio, Búzios e região',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=R.+Poeta+Vitorino+Carri%C3%A7o,+100,+Jardim+Olinda,+Cabo+Frio',
  mapsEmbed: 'https://www.google.com/maps?q=R.+Poeta+Vitorino+Carri%C3%A7o,+100,+Jardim+Olinda,+Cabo+Frio&output=embed',
  instagramUrl: 'https://instagram.com/',
  googleReviewsUrl: 'https://www.google.com/maps',
  promoEndsAt: '2026-10-28T23:59:59-03:00',
  yearsExperience: 5,
  yearsBrand: 3,
}

export const navLinks = [
  { href: '#inicio', label: 'Início' },
  { href: '#servicos', label: 'Serviços' },
  { href: '#sobre', label: 'Sobre nós' },
  { href: '#clientes', label: 'Avaliações' },
  { href: '#contato', label: 'Localização' },
]

export const serviceMessages: Record<string, string> = {
  'revisao-preventiva':
    'Olá! Acessei o site da High Premium e gostaria de solicitar um orçamento para revisão preventiva.',
  'troca-oleo-cambio':
    'Olá! Acessei o site da High Premium e gostaria de solicitar um orçamento para troca de óleo de câmbio.',
  'retoque-expresso':
    'Olá! Acessei o site da High Premium e gostaria de solicitar uma avaliação de retoque expresso.',
  'suspensao-automotiva':
    'Olá! Acessei o site da High Premium e gostaria de agendar uma avaliação de suspensão.',
  'amassado-expresso':
    'Olá! Acessei o site da High Premium e gostaria de solicitar uma avaliação de amassado expresso.',
  'revisao-eletrica':
    'Olá! Acessei o site da High Premium e gostaria de agendar um diagnóstico elétrico.',
  default:
    'Olá! Acessei o site da High Premium e gostaria de solicitar um orçamento.',
}
