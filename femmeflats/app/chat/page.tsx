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

  const active = threads.find((t) => t.profileId === openId) ?? null;

  /* Land at the newest message, the way a chat should open. */
  useEffect(() => {
    feed.current?.scrollTo({ top: feed.current.scrollHeight });
  }, [openId, active?.messages.length]);

  const open = (id: number) => {
    setOpenId(id);
    setThreads((ts) => ts.map((t) => (t.profileId === id ? { ...t, unread: 0 } : t)));
  };

  const send = () => {
    const text = draft.trim();
    if (!text || !active) return;
    const msg: Msg = {
      id: `${active.profileId}-${active.messages.length}`,
      from: "me",
      text,
      at: "now",
      day: "Today",
      read: false,
    };
    setThreads((ts) =>
      ts.map((t) => (t.profileId === active.profileId ? { ...t, messages: [...t.messages, msg] } : t))
    );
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
                  <div className="chat-bubble" data-me={m.from === "me"}>
                    <p>{m.text}</p>
                    <span className="chat-meta">
                      {m.at}
                      {m.from === "me" && <Ticks read={m.read ?? false} />}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <footer className="chat-compose">
              <input
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") send(); }}
                placeholder={`Message ${profileOf(active).name.split(" ")[0]}`}
                aria-label="Message"
              />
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
