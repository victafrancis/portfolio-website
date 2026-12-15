export interface Volunteer {
  role: string
  organizations: {
    name: string
    url?: string
  }[]
  location: string
  period: string
  description: string
  focusAreas: string[]
}

export const volunteerExperiences: Volunteer[] = [
  {
    role: 'Tech Lead (Non-Profit Organization)',
    organizations: [
      {
        name: 'GIFT Canada',
        url: 'https://www.giftcanada.org/'
      },
      {
        name: 'Camp Moses',
        url: 'https://www.campmoses.org/'
      }
    ],
    location: 'Toronto, ON',
    period: '2020–Present',
    description:
      'I am the volunteer tech lead for GIFT Canada, a Toronto charity, and its family camp in the Philippines, Camp Moses. I built and maintain both websites (Camp Moses on Next.js), manage the domains and DNS, and run the email newsletter. In 2026 I moved their mailing list from MailerLite to Sender: cleaned and imported the subscriber lists, set up email authentication (SPF, DKIM and DMARC) so newsletters reach inboxes, and connected the Camp Moses sign-up form straight to Sender. I keep helping because they make a real difference for kids and families in remote parts of the Philippines, and as long as they need technical help I will keep offering it.',
    focusAreas: [
      'Technical Leadership',
      'Next.js Modernization',
      'Website Maintenance',
      'DNS Management',
      'UI',
      'Content Management',
      'Process Improvement',
      'Email migration (MailerLite to Sender)',
      'Email deliverability (SPF, DKIM, DMARC)'
    ]
  }
]