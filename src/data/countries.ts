export interface CountryOption {
  name: string;
  code: string;
  flag: string;
  currencySymbol: string;
  currencyCode: string;
}

export const COUNTRY_OPTIONS: CountryOption[] = [
  { name: 'India', code: 'IN', flag: '🇮🇳', currencySymbol: '₹', currencyCode: 'INR' },
  { name: 'United States', code: 'US', flag: '🇺🇸', currencySymbol: '$', currencyCode: 'USD' },
  { name: 'United Kingdom', code: 'GB', flag: '🇬🇧', currencySymbol: '£', currencyCode: 'GBP' },
  { name: 'Eurozone (Europe)', code: 'EU', flag: '🇪🇺', currencySymbol: '€', currencyCode: 'EUR' },
  { name: 'United Arab Emirates', code: 'AE', flag: '🇦🇪', currencySymbol: 'AED', currencyCode: 'AED' },
  { name: 'Saudi Arabia', code: 'SA', flag: '🇸🇦', currencySymbol: 'SAR', currencyCode: 'SAR' },
  { name: 'Canada', code: 'CA', flag: '🇨🇦', currencySymbol: 'CA$', currencyCode: 'CAD' },
  { name: 'Australia', code: 'AU', flag: '🇦🇺', currencySymbol: 'A$', currencyCode: 'AUD' },
  { name: 'Singapore', code: 'SG', flag: '🇸🇬', currencySymbol: 'S$', currencyCode: 'SGD' },
  { name: 'Nepal', code: 'NP', flag: '🇳🇵', currencySymbol: 'रू', currencyCode: 'NPR' },
  { name: 'Bangladesh', code: 'BD', flag: '🇧🇩', currencySymbol: '৳', currencyCode: 'BDT' },
  { name: 'Pakistan', code: 'PK', flag: '🇵🇰', currencySymbol: '₨', currencyCode: 'PKR' },
  { name: 'Sri Lanka', code: 'LK', flag: '🇱🇰', currencySymbol: 'Rs', currencyCode: 'LKR' },
  { name: 'Japan', code: 'JP', flag: '🇯🇵', currencySymbol: '¥', currencyCode: 'JPY' },
  { name: 'China', code: 'CN', flag: '🇨🇳', currencySymbol: '¥', currencyCode: 'CNY' },
  { name: 'South Africa', code: 'ZA', flag: '🇿🇦', currencySymbol: 'R', currencyCode: 'ZAR' },
  { name: 'Malaysia', code: 'MY', flag: '🇲🇾', currencySymbol: 'RM', currencyCode: 'MYR' },
  { name: 'Indonesia', code: 'ID', flag: '🇮🇩', currencySymbol: 'Rp', currencyCode: 'IDR' },
  { name: 'Thailand', code: 'TH', flag: '🇹🇭', currencySymbol: '฿', currencyCode: 'THB' },
  { name: 'Philippines', code: 'PH', flag: '🇵🇭', currencySymbol: '₱', currencyCode: 'PHP' },
  { name: 'Nigeria', code: 'NG', flag: '🇳🇬', currencySymbol: '₦', currencyCode: 'NGN' },
  { name: 'Kenya', code: 'KE', flag: '🇰🇪', currencySymbol: 'KSh', currencyCode: 'KES' },
  { name: 'Brazil', code: 'BR', flag: '🇧🇷', currencySymbol: 'R$', currencyCode: 'BRL' },
  { name: 'Mexico', code: 'MX', flag: '🇲🇽', currencySymbol: 'Mex$', currencyCode: 'MXN' },
  { name: 'Kuwait', code: 'KW', flag: '🇰🇼', currencySymbol: 'KWD', currencyCode: 'KWD' },
  { name: 'Qatar', code: 'QA', flag: '🇶🇦', currencySymbol: 'QAR', currencyCode: 'QAR' },
  { name: 'Oman', code: 'OM', flag: '🇴🇲', currencySymbol: 'OMR', currencyCode: 'OMR' },
  { name: 'Bahrain', code: 'BH', flag: '🇧🇭', currencySymbol: 'BHD', currencyCode: 'BHD' },
];
