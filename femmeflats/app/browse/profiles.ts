export type Profile = {
  id: number;
  name: string;
  age: number;
  photo: string;
  verified: boolean;
  activeStatus: string;
  activeDot: string;
  /* Compatibility score against the viewer's rapidfire answers. The pack is
     ordered by this, so the five on show are always the five best matches. */
  match: number;
  /* Card 2 — living preferences, eventually sourced from her rapidfire answers */
  preferences: string[];
  /* Card 3 — the flat */
  locality: string;
  rent: string;
  lookingFor: string;
  moveIn: string;
  /* Card 4 — her */
  work: string;
  college: string;
  zodiac: string;
  languages: string[];
  bio: string;
  /* Card 5 — the rapidfire deal-breaker card */
  limits: string[];
};

/* One city for now. Every locality below belongs to it. */
export const CITY = "Mumbai";

export const PROFILES: Profile[] = [
  {
    id: 1, name: "Ananya S.", age: 24, photo: "https://randomuser.me/api/portraits/women/44.jpg",
    verified: true, activeStatus: "Active today", activeDot: "#4CAF50", match: 97,
    preferences: ["Non-smoker", "Pure veg", "Early riser", "WFH", "Spotless", "Quiet home"],
    locality: "Bandra West", rent: "₹12,000", lookingFor: "1BHK share", moveIn: "1 Oct",
    work: "Product designer at Swiggy", college: "NID Ahmedabad", zodiac: "Virgo",
    languages: ["Hindi", "English", "Kannada"],
    bio: "Quiet weekdays, long walks on weekends. I cook a lot and I will feed you.",
    limits: ["The kitchen stays vegetarian", "Nobody smokes indoors", "The flat stays spotless"],
  },
  {
    id: 2, name: "Kavya R.", age: 25, photo: "https://randomuser.me/api/portraits/women/55.jpg",
    verified: true, activeStatus: "Active today", activeDot: "#4CAF50", match: 94,
    preferences: ["Non-smoker", "Pure veg", "Flexible hours", "WFH", "Spotless", "Headphones"],
    locality: "Powai", rent: "₹11,000", lookingFor: "1BHK share", moveIn: "20 Sep",
    work: "Data analyst at Razorpay", college: "PSG Coimbatore", zodiac: "Capricorn",
    languages: ["Tamil", "English", "Kannada"],
    bio: "Calm flat, good wifi, filter coffee at 7am. That's the whole ask.",
    limits: ["The kitchen stays vegetarian", "Home stays quiet", "The flat stays spotless"],
  },
  {
    id: 3, name: "Nandini V.", age: 26, photo: "https://randomuser.me/api/portraits/women/12.jpg",
    verified: true, activeStatus: "Active today", activeDot: "#4CAF50", match: 92,
    preferences: ["Non-smoker", "Eggetarian", "Early riser", "Hybrid", "Tidy", "Pet lover"],
    locality: "Khar West", rent: "₹15,000", lookingFor: "2BHK share", moveIn: "1 Oct",
    work: "UX researcher at Freshworks", college: "Sir JJ School of Art", zodiac: "Libra",
    languages: ["Kannada", "English", "Hindi"],
    bio: "Plants everywhere, and I talk to all of them. Fair warning.",
    limits: ["Nobody smokes indoors", "We keep early hours"],
  },
  {
    id: 4, name: "Aditi B.", age: 23, photo: "https://randomuser.me/api/portraits/women/20.jpg",
    verified: true, activeStatus: "Active yesterday", activeDot: "#FFC107", match: 90,
    preferences: ["Non-smoker", "Pure veg", "Night owl", "Student", "Tidy", "Quiet home"],
    locality: "Dadar West", rent: "₹9,000", lookingFor: "PG / room share", moveIn: "Immediate",
    work: "MTech student, IIT Bombay", college: "IIT Bombay", zodiac: "Pisces",
    languages: ["Hindi", "English", "Bengali"],
    bio: "Thesis year. I'm either at the lab or asleep, no in-between.",
    limits: ["Home stays quiet", "No drinking at home"],
  },
  {
    id: 5, name: "Sneha P.", age: 28, photo: "https://randomuser.me/api/portraits/women/33.jpg",
    verified: true, activeStatus: "Active today", activeDot: "#4CAF50", match: 88,
    preferences: ["Non-smoker", "Non-veg", "Early riser", "Office goer", "Spotless", "Fitness first"],
    locality: "Lower Parel", rent: "₹16,500", lookingFor: "2BHK share", moveIn: "15 Oct",
    work: "Engineering manager at Cred", college: "VIT Vellore", zodiac: "Aries",
    languages: ["Hindi", "English", "Marathi"],
    bio: "5am gym, 10pm lights out. Weekends are for trekking.",
    limits: ["We keep early hours", "The flat stays spotless"],
  },
  {
    id: 6, name: "Isha M.", age: 27, photo: "https://randomuser.me/api/portraits/women/68.jpg",
    verified: true, activeStatus: "Active yesterday", activeDot: "#FFC107", match: 86,
    preferences: ["Smokes socially", "Non-veg", "Night owl", "Office goer", "Tidy", "Pet lover"],
    locality: "Andheri East", rent: "₹13,000", lookingFor: "2BHK share", moveIn: "1 Nov",
    work: "Backend engineer at Zoho", college: "COEP Pune", zodiac: "Scorpio",
    languages: ["Hindi", "English", "Marathi"],
    bio: "Late shifts, louder weekends. Looking for someone who won't mind either.",
    limits: ["I can cook non-veg here", "Guests come with notice"],
  },
  {
    id: 7, name: "Tanvi J.", age: 24, photo: "https://randomuser.me/api/portraits/women/90.jpg",
    verified: false, activeStatus: "Active 2 days ago", activeDot: "#9E9E9E", match: 84,
    preferences: ["Non-smoker", "Eggetarian", "Flexible hours", "Student", "Relaxed", "Pet-free home"],
    locality: "Malad West", rent: "₹8,500", lookingFor: "PG / room share", moveIn: "Immediate",
    work: "Final-year law student", college: "GLC Mumbai", zodiac: "Gemini",
    languages: ["Hindi", "English", "Punjabi"],
    bio: "Deep in moot season. Mostly at the library, occasionally very loud at home.",
    limits: ["No pets in the flat", "No drinking at home"],
  },
  {
    id: 8, name: "Meera T.", age: 29, photo: "https://randomuser.me/api/portraits/women/31.jpg",
    verified: true, activeStatus: "Active today", activeDot: "#4CAF50", match: 82,
    preferences: ["Non-smoker", "Non-veg", "Early riser", "Freelancer", "Tidy", "Has a pet"],
    locality: "Santacruz West", rent: "₹18,000", lookingFor: "2BHK share", moveIn: "1 Nov",
    work: "Freelance photographer", college: "Sophia College", zodiac: "Taurus",
    languages: ["Hindi", "English", "Gujarati"],
    bio: "Travel a lot for shoots. My dog Kabir is the actual tenant.",
    limits: ["My pet comes with me", "We keep early hours"],
  },
  {
    id: 9, name: "Pooja N.", age: 26, photo: "https://randomuser.me/api/portraits/women/26.jpg",
    verified: true, activeStatus: "Active today", activeDot: "#4CAF50", match: 80,
    preferences: ["Non-smoker", "Pure veg", "Early riser", "WFH", "Spotless", "Quiet home"],
    locality: "Matunga", rent: "₹10,500", lookingFor: "1BHK share", moveIn: "10 Oct",
    work: "CA at Deloitte", college: "St. Xavier's Mumbai", zodiac: "Cancer",
    languages: ["Kannada", "English", "Tulu"],
    bio: "Audit season makes me feral. Otherwise very pleasant, I promise.",
    limits: ["The kitchen stays vegetarian", "Home stays quiet"],
  },
  {
    id: 10, name: "Shreya D.", age: 25, photo: "https://randomuser.me/api/portraits/women/47.jpg",
    verified: true, activeStatus: "Active yesterday", activeDot: "#FFC107", match: 78,
    preferences: ["Non-smoker", "Non-veg", "Flexible hours", "Hybrid", "Tidy", "Speakers sometimes"],
    locality: "Goregaon East", rent: "₹14,000", lookingFor: "2BHK share", moveIn: "1 Oct",
    work: "Brand manager at Nykaa", college: "NMIMS Mumbai", zodiac: "Leo",
    languages: ["Hindi", "English", "Marathi"],
    bio: "I host dinners. You're invited, but you're also doing dishes.",
    limits: ["I can cook non-veg here", "Guests come with notice"],
  },
  {
    id: 11, name: "Neha K.", age: 22, photo: "https://randomuser.me/api/portraits/women/79.jpg",
    verified: false, activeStatus: "Active 3 days ago", activeDot: "#9E9E9E", match: 76,
    preferences: ["Non-smoker", "Pure veg", "Night owl", "Student", "Relaxed", "Pet-free home"],
    locality: "Borivali West", rent: "₹7,500", lookingFor: "PG / room share", moveIn: "Immediate",
    work: "MSc Psychology student", college: "Sophia College", zodiac: "Sagittarius",
    languages: ["Kannada", "English", "Hindi"],
    bio: "First time living away from home. Slightly nervous, mostly excited.",
    limits: ["The kitchen stays vegetarian", "No pets in the flat"],
  },
  {
    id: 12, name: "Divya S.", age: 30, photo: "https://randomuser.me/api/portraits/women/60.jpg",
    verified: true, activeStatus: "Active today", activeDot: "#4CAF50", match: 74,
    preferences: ["Non-smoker", "Non-veg", "Early riser", "Office goer", "Spotless", "Fitness first"],
    locality: "Worli", rent: "₹19,000", lookingFor: "2BHK share", moveIn: "1 Dec",
    work: "Cardiologist, Hinduja Hospital", college: "AIIMS Delhi", zodiac: "Capricorn",
    languages: ["Hindi", "English", "Malayalam"],
    bio: "Odd hours because of shifts. I sleep whenever the hospital lets me.",
    limits: ["Home stays quiet", "The flat stays spotless"],
  },
  {
    id: 13, name: "Ritika A.", age: 27, photo: "https://randomuser.me/api/portraits/women/85.jpg",
    verified: true, activeStatus: "Active yesterday", activeDot: "#FFC107", match: 72,
    preferences: ["Smokes socially", "Non-veg", "Night owl", "Office goer", "Relaxed", "Social home"],
    locality: "Chembur", rent: "₹12,500", lookingFor: "2BHK share", moveIn: "20 Oct",
    work: "AD at Ogilvy", college: "Xavier's Mumbai", zodiac: "Aquarius",
    languages: ["Hindi", "English", "Marathi"],
    bio: "Agency hours, so I'm rarely home before 9. People over most weekends.",
    limits: ["Home stays social", "Guests are always welcome"],
  },
  {
    id: 14, name: "Anjali R.", age: 24, photo: "https://randomuser.me/api/portraits/women/17.jpg",
    verified: true, activeStatus: "Active today", activeDot: "#4CAF50", match: 70,
    preferences: ["Non-smoker", "Eggetarian", "Flexible hours", "WFH", "Tidy", "Headphones"],
    locality: "Versova", rent: "₹11,500", lookingFor: "1BHK share", moveIn: "5 Oct",
    work: "Frontend dev at Postman", college: "Manipal Institute", zodiac: "Virgo",
    languages: ["Hindi", "English", "Konkani"],
    bio: "Remote job, so the flat is my whole world. I keep it nice.",
    limits: ["Weekday quiet while I work", "We keep it tidy"],
  },
  {
    id: 15, name: "Swati G.", age: 28, photo: "https://randomuser.me/api/portraits/women/52.jpg",
    verified: true, activeStatus: "Active 2 days ago", activeDot: "#9E9E9E", match: 68,
    preferences: ["Non-smoker", "Pure veg", "Early riser", "Hybrid", "Spotless", "Quiet home"],
    locality: "Mulund West", rent: "₹10,000", lookingFor: "2BHK share", moveIn: "1 Nov",
    work: "Schoolteacher", college: "Mumbai University", zodiac: "Taurus",
    languages: ["Kannada", "English", "Hindi"],
    bio: "Up at 5:30 for school. In bed by 10. Genuinely happy about it.",
    limits: ["We keep early hours", "The kitchen stays vegetarian"],
  },
  {
    id: 16, name: "Megha L.", age: 26, photo: "https://randomuser.me/api/portraits/women/63.jpg",
    verified: false, activeStatus: "Active 4 days ago", activeDot: "#9E9E9E", match: 66,
    preferences: ["Non-smoker", "Non-veg", "Night owl", "Office goer", "Relaxed", "Speakers sometimes"],
    locality: "Vashi", rent: "₹8,000", lookingFor: "PG / room share", moveIn: "Immediate",
    work: "QA engineer at Infosys", college: "SRM Chennai", zodiac: "Gemini",
    languages: ["Tamil", "English", "Hindi"],
    bio: "Night shifts for the US team. I'm the ghost of the flat.",
    limits: ["Late nights are fine here", "I can cook non-veg here"],
  },
  {
    id: 17, name: "Lakshmi N.", age: 25, photo: "https://randomuser.me/api/portraits/women/72.jpg",
    verified: true, activeStatus: "Active today", activeDot: "#4CAF50", match: 64,
    preferences: ["Non-smoker", "Pure veg", "Early riser", "WFH", "Tidy", "Pet-free home"],
    locality: "Ghatkopar East", rent: "₹9,800", lookingFor: "1BHK share", moveIn: "15 Oct",
    work: "Content writer, freelance", college: "Stella Maris Chennai", zodiac: "Cancer",
    languages: ["Tamil", "English", "Telugu"],
    bio: "Books, filter coffee, and absolutely no surprises on a weekday.",
    limits: ["The kitchen stays vegetarian", "No pets in the flat"],
  },
  {
    id: 18, name: "Priya M.", age: 27, photo: "https://randomuser.me/api/portraits/women/41.jpg",
    verified: true, activeStatus: "Active yesterday", activeDot: "#FFC107", match: 62,
    preferences: ["Smokes socially", "Non-veg", "Night owl", "Office goer", "Tidy", "Pet lover"],
    locality: "Thane West", rent: "₹9,500", lookingFor: "2BHK share", moveIn: "15 Sep",
    work: "Product analyst at Meesho", college: "COEP Pune", zodiac: "Scorpio",
    languages: ["Hindi", "English", "Marathi"],
    bio: "Two cats, one very small balcony garden. Both are thriving.",
    limits: ["My pet comes with me", "I can cook non-veg here"],
  },
  {
    id: 19, name: "Diya P.", age: 23, photo: "https://randomuser.me/api/portraits/women/78.jpg",
    verified: false, activeStatus: "Active 2 days ago", activeDot: "#9E9E9E", match: 60,
    preferences: ["Smokes socially", "Non-veg", "Night owl", "Office goer", "Relaxed", "Social home"],
    locality: "Kandivali East", rent: "₹14,500", lookingFor: "2BHK share", moveIn: "1 Oct",
    work: "Junior copywriter at Dentsu", college: "Symbiosis Pune", zodiac: "Leo",
    languages: ["Hindi", "English", "Marathi"],
    bio: "New to the city and trying to meet everyone in it. Come along.",
    limits: ["Home stays social", "Guests are always welcome"],
  },
  {
    id: 20, name: "Riya K.", age: 22, photo: "https://randomuser.me/api/portraits/women/95.jpg",
    verified: false, activeStatus: "Active 5 days ago", activeDot: "#9E9E9E", match: 58,
    preferences: ["Non-smoker", "Pure veg", "Flexible hours", "Student", "Relaxed", "Quiet home"],
    locality: "Vikhroli West", rent: "₹7,000", lookingFor: "PG / room share", moveIn: "Immediate",
    work: "BDes student, Sir JJ", college: "Sir JJ School of Art", zodiac: "Pisces",
    languages: ["Hindi", "English", "Punjabi"],
    bio: "Studio all-nighters, then I disappear for two days. Sorry in advance.",
    limits: ["Home stays quiet", "The kitchen stays vegetarian"],
  },
];
