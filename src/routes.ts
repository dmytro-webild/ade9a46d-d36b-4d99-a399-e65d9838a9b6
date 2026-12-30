export interface Route {
  path: string;
  label: string;
  pageFile: string;
}

export const routes: Route[] = [
  { path: '/', label: 'Home', pageFile: 'HomePage' },
  { path: '/privacy-policy', label: 'Privacy Policy', pageFile: 'PrivacyPolicyPage' },
  { path: '/terms', label: 'Terms & Conditions', pageFile: 'TermsPage' },
  { path: '/cookie-policy', label: 'Cookie Policy', pageFile: 'CookiePolicyPage' },
  { path: '/refund-policy', label: 'Refund Policy', pageFile: 'RefundPolicyPage' },
  { path: '/legal-notice', label: 'Legal Notice & Credits', pageFile: 'LegalNoticePage' },
];
