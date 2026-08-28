import { PROFILES, type Profile } from "../browse/profiles";

export type Msg = {
  id: string;
  from: "me" | "her";
  text: string;
  /* Fixed strings rather than Date objects: a timestamp formatted at render
     would be baked into the prerendered HTML and recomputed on the client. */
  at: string;
  day: "Today" | "Yesterday";
  read?: boolean;
  reacted?: boolean;
  /* Object URL for a picked photo. Images only — no files, no video. */
  image?: string;
};

export type Thread = {
  profileId: number;
  unread: number;
  messages: Msg[];
};

/* Real conversations about flats rather than filler, each at a different
   stage, so the list shows what the states actually look like. */
export const THREADS: Thread[] = [
  {
    profileId: 1,
    unread: 2,
    messages: [
      { id: "1a", from: "me", day: "Yesterday", at: "6:12 pm", text: "Hi Ananya! Saw your profile, the Bandra place looks lovely.", read: true },
      { id: "1b", from: "her", day: "Yesterday", at: "6:40 pm", text: "Hi! Thank you. It's a 1BHK, the second room is the one going." },
      { id: "1c", from: "me", day: "Yesterday", at: "6:44 pm", text: "Is the kitchen strictly veg? I saw that on your card.", read: true },
      { id: "1d", from: "her", day: "Today", at: "9:02 am", text: "Yes, that one I can't budge on. Everything else is flexible." },
      { id: "1e", from: "her", day: "Today", at: "9:03 am", text: "Would you want to see it this weekend? I'm free Saturday morning." },
    ],
  },
  {
    profileId: 2,
    unread: 0,
    messages: [
      { id: "2a", from: "her", day: "Yesterday", at: "11:20 am", text: "Hey! We're two of us looking together, Powai or Andheri East." },
      { id: "2b", from: "me", day: "Yesterday", at: "12:05 pm", text: "That works, my budget is around ₹12k. Are you both okay with a 2BHK?", read: true },
      { id: "2c", from: "her", day: "Yesterday", at: "12:31 pm", text: "Perfect. I'll send the two listings we shortlisted." },
      { id: "2d", from: "me", day: "Today", at: "8:15 am", text: "Sounds good, send them across.", read: false },
    ],
  },
  {
    profileId: 3,
    unread: 1,
    messages: [
      { id: "3a", from: "me", day: "Yesterday", at: "4:02 pm", text: "Hi Nandini, is the Khar West room still available?", read: true },
      { id: "3b", from: "her", day: "Today", at: "10:48 am", text: "It is! Move-in is flexible from next month." },
    ],
  },
  {
    profileId: 5,
    unread: 0,
    messages: [
      { id: "5a", from: "her", day: "Yesterday", at: "7:55 pm", text: "Hi! I saw we matched on almost everything except the gym thing." },
      { id: "5b", from: "me", day: "Yesterday", at: "8:30 pm", text: "Ha! I promise not to make you come along.", read: true },
    ],
  },
];

export const profileOf = (t: Thread): Profile =>
  PROFILES.find((p) => p.id === t.profileId)!;

export const lastMessage = (t: Thread) => t.messages[t.messages.length - 1];
