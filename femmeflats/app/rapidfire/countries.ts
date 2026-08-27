export type Country = {
  iso: string;
  name: string;
  dial: string;
  /* Digits in a national number, used to size the placeholder and the check. */
  len: number;
  sample: string;
};

/* Not the full ISO list — India first, then where Indian renters actually come
   from and go. Enough that nobody is stuck, short enough to scan. */
export const COUNTRIES: Country[] = [
  { iso: "IN", name: "India", dial: "+91", len: 10, sample: "98765 43210" },
  { iso: "AE", name: "United Arab Emirates", dial: "+971", len: 9, sample: "50 123 4567" },
  { iso: "SA", name: "Saudi Arabia", dial: "+966", len: 9, sample: "50 123 4567" },
  { iso: "QA", name: "Qatar", dial: "+974", len: 8, sample: "3312 3456" },
  { iso: "KW", name: "Kuwait", dial: "+965", len: 8, sample: "5012 3456" },
  { iso: "OM", name: "Oman", dial: "+968", len: 8, sample: "9212 3456" },
  { iso: "BH", name: "Bahrain", dial: "+973", len: 8, sample: "3600 1234" },
  { iso: "US", name: "United States", dial: "+1", len: 10, sample: "201 555 0123" },
  { iso: "CA", name: "Canada", dial: "+1", len: 10, sample: "416 555 0123" },
  { iso: "GB", name: "United Kingdom", dial: "+44", len: 10, sample: "7400 123456" },
  { iso: "IE", name: "Ireland", dial: "+353", len: 9, sample: "85 123 4567" },
  { iso: "AU", name: "Australia", dial: "+61", len: 9, sample: "412 345 678" },
  { iso: "NZ", name: "New Zealand", dial: "+64", len: 9, sample: "21 123 4567" },
  { iso: "SG", name: "Singapore", dial: "+65", len: 8, sample: "8123 4567" },
  { iso: "MY", name: "Malaysia", dial: "+60", len: 9, sample: "12 345 6789" },
  { iso: "HK", name: "Hong Kong", dial: "+852", len: 8, sample: "5123 4567" },
  { iso: "DE", name: "Germany", dial: "+49", len: 11, sample: "1512 3456789" },
  { iso: "FR", name: "France", dial: "+33", len: 9, sample: "6 12 34 56 78" },
  { iso: "NL", name: "Netherlands", dial: "+31", len: 9, sample: "6 12345678" },
  { iso: "CH", name: "Switzerland", dial: "+41", len: 9, sample: "78 123 45 67" },
  { iso: "SE", name: "Sweden", dial: "+46", len: 9, sample: "70 123 45 67" },
  { iso: "ES", name: "Spain", dial: "+34", len: 9, sample: "612 34 56 78" },
  { iso: "IT", name: "Italy", dial: "+39", len: 10, sample: "312 345 6789" },
  { iso: "JP", name: "Japan", dial: "+81", len: 10, sample: "90 1234 5678" },
  { iso: "LK", name: "Sri Lanka", dial: "+94", len: 9, sample: "71 234 5678" },
  { iso: "NP", name: "Nepal", dial: "+977", len: 10, sample: "984 123 4567" },
  { iso: "BD", name: "Bangladesh", dial: "+880", len: 10, sample: "1812 345678" },
];

export const DEFAULT_COUNTRY = COUNTRIES[0];

export const findCountry = (iso: string) =>
  COUNTRIES.find((c) => c.iso === iso) ?? DEFAULT_COUNTRY;
