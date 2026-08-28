"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Nav from "../components/Nav";
import { CITY } from "../browse/profiles";
import { THREADS, profileOf, lastMessage, type Msg, type Thread } from "./threads";

/* Two panes on desktop, one at a time on mobile — the shape Telegram and
   WhatsApp both settled on, because a conversation list and a conversation
   want completely different amounts of room. */
export default function ChatPage() {
  const [threads, setThreads] = useState<Thread[]>(THREADS);
  const [openId, setOpenId] = useState<number | null>(THREADS[0].profileId);
  const [draft, setDraft] = useState("");
  const feed = useRef<HTMLDivElement>(null);
  /* Object URLs outlive the picker, so they're released when the page goes. */
  const blobs = useRef<string[]>([]);
  useEffect(() => () => blobs.current.forEach(URL.revokeObjectURL), []);

  const active = threads.find((t) => t.profileId === openId) ?? null;

  /* Land at the newest message, the way a chat should open. */
  useEffect(() => {
    feed.current?.scrollTo({ top: feed.current.scrollHeight });
  }, [openId, active?.messages.length]);

  const open = (id: number) => {
    setOpenId(id);
    setThreads((ts) => ts.map((t) => (t.profileId === id ? { ...t, unread: 0 } : t)));
  };

  const react = (msgId: string) =>
    setThreads((ts) =>
      ts.map((t) =>
        t.profileId !== openId
          ? t
          : { ...t, messages: t.messages.map((m) => (m.id === msgId ? { ...m, reacted: !m.reacted } : m)) }
      )
    );

  const push = (msg: Omit<Msg, "id">) => {
    if (!active) return;
    setThreads((ts) =>
      ts.map((t) =>
        t.profileId !== active.profileId
          ? t
          : { ...t, messages: [...t.messages, { ...msg, id: `${t.profileId}-${t.messages.length}-${msg.at}` }] }
      )
    );
  };

  const pickPhotos = (e: React.ChangeEvent<HTMLInputElement>) => {
    /* accept="image/*" is only a hint to the picker — it can be overridden
       there and ignored by a drop — so the type is checked again here. */
    const images = Array.from(e.target.files ?? []).filter((f) => f.type.startsWith("image/"));
    images.forEach((file) => {
      const url = URL.createObjectURL(file);
      blobs.current.push(url);
      push({ from: "me", text: "", image: url, at: "now", day: "Today", read: false });
    });
    /* Cleared so picking the same photo twice fires change again. */
    e.target.value = "";
  };

  const send = () => {
    const text = draft.trim();
    if (!text || !active) return;
    push({ from: "me", text, at: "now", day: "Today", read: false });
    setDraft("");
  };

  return (
    <div className="chat-shell">
      <Nav />

      <div className="chat" data-open={active !== null}>
        {/* ── Conversations ── */}
        <aside className="chat-list">
          <header>
            <h1 className="font-display">Chats</h1>
            <span>{threads.filter((t) => t.unread > 0).length} unread</span>
          </header>

          <div className="chat-rows">
            {threads.map((t) => {
              const p = profileOf(t);
              const last = lastMessage(t);
              return (
                <button
                  key={t.profileId}
                  className="chat-row"
                  data-on={t.profileId === openId}
                  onClick={() => open(t.profileId)}
                >
                  {/* eslint-disable-next-line @next/next/no-img-element -- remote mock avatars, and images.unoptimized is on, so next/image buys nothing here */}
                  <img src={p.photo} alt="" />
                  <div className="chat-row-body">
                    <div className="chat-row-top">
                      <span className="chat-row-name">{p.name}</span>
                      <span className="chat-row-time">{last.at}</span>
                    </div>
                    <div className="chat-row-bottom">
                      <span className="chat-row-preview">
                        {last.from === "me" && <i>You: </i>}
                        {last.text}
                      </span>
                      {t.unread > 0 && <span className="chat-badge">{t.unread}</span>}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </aside>

        {/* ── The conversation ── */}
        {active ? (
          <section className="chat-thread">
            <header className="chat-head">
              <button className="chat-back" onClick={() => setOpenId(null)} aria-label="Back to chats">
                <Chevron />
              </button>
              {/* eslint-disable-next-line @next/next/no-img-element -- remote mock avatars, and images.unoptimized is on, so next/image buys nothing here */}
              <img src={profileOf(active).photo} alt="" />
              <div>
                <span className="chat-head-name font-display">{profileOf(active).name}</span>
                <span className="chat-head-sub">
                  {profileOf(active).locality}, {CITY} · Last seen {profileOf(active).lastSeen}
                </span>
              </div>
              <Link href={`/browse?profile=${active.profileId}`} className="chat-head-view">View profile</Link>
            </header>

            <div className="chat-feed" ref={feed}>
              {active.messages.map((m, i) => (
                <div key={m.id}>
                  {(i === 0 || active.messages[i - 1].day !== m.day) && (
                    <div className="chat-day"><span>{m.day}</span></div>
                  )}
                  <div className="chat-line" data-me={m.from === "me"} data-reacted={!!m.reacted}>
                    <div className="chat-bubble" data-me={m.from === "me"} data-image={!!m.image}>
                      {m.image ? (
                        /* eslint-disable-next-line @next/next/no-img-element -- an object URL from the file picker, which next/image can't take */
                        <img src={m.image} alt="Photo sent in this chat" />
                      ) : (
                        <p>{m.text}</p>
                      )}
                      <span className="chat-meta">
                        {m.at}
                        {m.from === "me" && <Ticks read={m.read ?? false} />}
                      </span>
                      {m.reacted && (
                        <span className="chat-react-chip"><Thumb /> 1</span>
                      )}
                    </div>
                    <button
                      className="chat-react"
                      onClick={() => react(m.id)}
                      aria-pressed={!!m.reacted}
                      aria-label={m.reacted ? "Remove reaction" : "Like this message"}
                    >
                      <Thumb />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            <footer className="chat-compose">
              <div className="chat-field">
                <input
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  onKeyDown={(e) => { if (e.key === "Enter") send(); }}
                  placeholder={`Message ${profileOf(active).name.split(" ")[0]}`}
                  aria-label="Message"
                />
                <label className="chat-attach" title="Send a photo">
                  <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
                  </svg>
                  <input type="file" accept="image/*" multiple onChange={pickPhotos} aria-label="Send a photo" />
                </label>
              </div>
              <button onClick={send} disabled={!draft.trim()} aria-label="Send">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.9}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M20 12L4 4l6 8-6 8z" />
                </svg>
              </button>
            </footer>
          </section>
        ) : (
          <section className="chat-empty">
            <p>Pick a conversation to read it.</p>
          </section>
        )}
      </div>
    </div>
  );
}

function Thumb() {
  return (
    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.7}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 10.5V20H4.5A1.5 1.5 0 013 18.5v-6.5A1.5 1.5 0 014.5 10.5zM7 10.5l3.8-7.2a1.6 1.6 0 013 .9l-.7 4.3h4.6a2 2 0 012 2.4l-1.3 6.5a2 2 0 01-2 1.6H7z" />
    </svg>
  );
}

/* One tick sent, two read — the convention both apps trained everyone on. */
function Ticks({ read }: { read: boolean }) {
  return (
    <span className="chat-ticks" data-read={read}>
      <svg width="15" height="10" viewBox="0 0 20 12" fill="none" stroke="currentColor" strokeWidth={1.9}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M2 6.5l3.2 3.2L11.5 3" />
        {read && <path strokeLinecap="round" strokeLinejoin="round" d="M8.5 6.5l3.2 3.2L18 3" />}
      </svg>
    </span>
  );
}

function Chevron() {
  return (
    <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  );
}
