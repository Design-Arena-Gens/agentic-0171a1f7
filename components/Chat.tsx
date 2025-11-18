"use client";

import React from "react";

type Message = {
  id: string;
  role: "user" | "assistant";
  content: string;
};

export function Chat() {
  const [messages, setMessages] = React.useState<Message[]>([
    {
      id: "m0",
      role: "assistant",
      content:
        "Hi! I am a lightweight agent. Ask me to calculate expressions like (2+3*5), or ask me to search the KB (e.g. `search: what is this app?`).",
    },
  ]);
  const [input, setInput] = React.useState("");
  const [pending, setPending] = React.useState(false);

  async function onSend(e: React.FormEvent) {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    const next: Message = { id: crypto.randomUUID(), role: "user", content: text };
    setMessages((prev) => [...prev, next]);
    setInput("");
    setPending(true);

    try {
      const res = await fetch("/api/agent", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: [...messages, next].map(({ role, content }) => ({ role, content })) }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const data = (await res.json()) as { role: "assistant"; content: string };
      const reply: Message = { id: crypto.randomUUID(), role: "assistant", content: data.content };
      setMessages((prev) => [...prev, reply]);
    } catch (err: any) {
      setMessages((prev) => [
        ...prev,
        {
          id: crypto.randomUUID(),
          role: "assistant",
          content: `Error: ${err?.message ?? "failed"}`,
        },
      ]);
    } finally {
      setPending(false);
    }
  }

  return (
    <div style={{ display: "grid", gap: 16 }}>
      <div
        style={{
          display: "grid",
          gap: 12,
          background: "#0f162e",
          border: "1px solid #1e2645",
          borderRadius: 12,
          padding: 16,
          minHeight: 360,
        }}
      >
        {messages.map((m) => (
          <div key={m.id} style={{ display: "flex", gap: 10 }}>
            <div
              style={{ width: 8, height: 8, borderRadius: 999, marginTop: 8, background: m.role === "assistant" ? "#7c3aed" : "#36d399" }}
            />
            <div style={{ whiteSpace: "pre-wrap", lineHeight: 1.5 }}>{m.content}</div>
          </div>
        ))}
        {pending && (
          <div style={{ opacity: 0.7, fontSize: 12 }}>Thinking?</div>
        )}
      </div>

      <form onSubmit={onSend} style={{ display: "flex", gap: 8 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type a message?"
          aria-label="Message"
          style={{
            flex: 1,
            background: "#0f162e",
            border: "1px solid #1e2645",
            color: "#e6e9ef",
            borderRadius: 10,
            padding: "12px 14px",
            outline: "none",
          }}
        />
        <button
          type="submit"
          disabled={pending}
          style={{
            background: pending ? "#2b335a" : "#7c3aed",
            border: 0,
            color: "white",
            borderRadius: 10,
            padding: "0 16px",
            fontWeight: 600,
            cursor: pending ? "not-allowed" : "pointer",
          }}
        >
          Send
        </button>
      </form>
    </div>
  );
}
