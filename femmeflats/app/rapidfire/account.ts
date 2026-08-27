/* Stand-in for the Google OAuth profile. Replace with the real session once
   auth is wired: `given_name`, `family_name` and `email` come straight off the
   ID token. Google has no middle-name claim, so that field always starts empty. */
import { findCountry } from "./countries";

export const ACCOUNT = {
  firstName: "Ananya",
  lastName: "Sharma",
  email: "ananya.sharma@gmail.com",
};

export type Details = {
  first: string;
  middle: string;
  last: string;
  dob: string;
  /* ISO code of the dialling country, kept apart from the digits. */
  phoneIso: string;
  phone: string;
};

export const EMPTY_DETAILS: Details = {
  first: ACCOUNT.firstName,
  middle: "",
  last: ACCOUNT.lastName,
  dob: "",
  phoneIso: "IN",
  phone: "",
};

/* The four identity cards that follow the preference flow. */
export const DETAIL_CARDS = ["name", "dob", "phone", "email"] as const;
export type DetailCard = (typeof DETAIL_CARDS)[number];

export const MIN_AGE = 18;

export function ageFrom(dob: string): number | null {
  if (!dob) return null;
  const b = new Date(dob);
  if (Number.isNaN(b.getTime())) return null;
  const now = new Date();
  let age = now.getFullYear() - b.getFullYear();
  const m = now.getMonth() - b.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < b.getDate())) age--;
  return age;
}

/* Which fields have to be filled before Continue lights up. Middle name is
   deliberately absent — plenty of people don't have one. */
export function detailValid(card: DetailCard, d: Details): boolean {
  switch (card) {
    case "name":
      return d.first.trim().length > 0 && d.last.trim().length > 0;
    case "dob": {
      const age = ageFrom(d.dob);
      return age !== null && age >= MIN_AGE && age < 120;
    }
    case "phone": {
      const digits = d.phone.replace(/\D/g, "");
      const c = findCountry(d.phoneIso);
      /* Indian mobiles are a known series; elsewhere only the length is
         worth asserting without a full numbering-plan library. */
      if (c.iso === "IN") return /^[6-9]\d{9}$/.test(digits);
      return digits.length === c.len;
    }
    case "email":
      return true; // comes from the account, nothing to fill in
  }
}
