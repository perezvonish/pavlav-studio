import type { LegalDoc } from '../types'

const doc: LegalDoc = {
  title: 'Cookie Policy',
  lead: 'Which cookies the website uses, why, and how to manage them',
  edition: 'Version of 6 December 2026',
  sections: [
    {
      title: 'General provisions',
      paragraphs: [
        '1.1 This Cookie Policy explains which cookies the Pavlav Studio website (the “Site”) uses, for what purposes, and how the User can manage them. This Policy forms part of the Privacy Policy',
        '1.2 Cookies are small text files that the Site stores in the User’s browser. They enable the Site to function properly and to remember the User’s choices',
      ],
    },
    {
      title: 'Cookies used',
      paragraphs: [
        '2.1 Necessary cookies. They ensure the operation of the Site and store the User’s choice in the cookie notice. They are set without consent, as the Site cannot function properly without them. Retention period: up to 12 months',
        '2.2 Google Analytics analytics cookies (_ga, _ga_<identifier>). They collect depersonalised statistics on visits and clicks: number of visitors, pages viewed, device type. They are set only with the User’s consent. Retention period: up to 2 years',
        '2.3 Advertising cookies and cross-site tracking cookies are not used',
      ],
    },
    {
      title: 'Consent',
      paragraphs: [
        '3.1 On the first visit, the Site displays a cookie notice. By clicking “OK”, the User consents to the use of analytics cookies. By clicking “Decline”, the User allows only necessary cookies',
        '3.2 Until the User makes a choice, analytics cookies are not set',
      ],
    },
    {
      title: 'Managing cookies',
      paragraphs: [
        '4.1 The User can change their choice by deleting the Site’s cookies in the browser settings; the notice will appear again on the next visit',
        '4.2 The User can block cookies in the browser settings. In this case, some functions of the Site may not work properly',
      ],
    },
    {
      title: 'Final provisions',
      paragraphs: [
        '5.1 The Operator may amend the Cookie Policy. A new version takes effect upon its publication on the Site',
        '5.2 Questions about cookies: +998 90 333 70 26, Telegram and Instagram @pavlav.st',
      ],
    },
  ],
}

export default doc
