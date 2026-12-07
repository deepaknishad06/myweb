"use client";

import { FormEvent, useEffect, useRef, useState } from "react";
import { brand } from "@/lib/brand-config";

type Message = { role: "user" | "assistant"; content: string };

export function AssistantWidget() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(
    () => endRef.current?.scrollIntoView({ behavior: "smooth", block: "end" }),
    [messages, open],
  );

  async function sendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const text = input.trim();
    if (!text || busy) return;
    const nextMessages: Message[] = [...messages, { role: "user", content: text }];
    setMessages([...nextMessages, { role: "assistant", content: "" }]);
    setInput("");
    setBusy(true);
    setError("");

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages }),
      });
      if (!response.ok || !response.body) {
        const result: { message?: string } = await response.json();
        throw new Error(result.message ?? "The portfolio assistant is unavailable right now.");
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      let buffer = "";
      let answer = "";

      while (true) {
        const { value, done } = await reader.read();
        if (done) break;
        buffer += decoder.decode(value, { stream: true });
        const events = buffer.split("\n\n");
        buffer = events.pop() ?? "";
        for (const eventText of events) {
          const dataLine = eventText.split("\n").find((line) => line.startsWith("data: "));
          if (!dataLine) continue;
          const payload: unknown = JSON.parse(dataLine.slice(6));
          if (
            typeof payload === "object" &&
            payload !== null &&
            "type" in payload &&
            payload.type === "content_block_delta" &&
            "delta" in payload &&
            typeof payload.delta === "object" &&
            payload.delta !== null &&
            "text" in payload.delta &&
            typeof payload.delta.text === "string"
          ) {
            answer += payload.delta.text;
            setMessages([...nextMessages, { role: "assistant", content: answer }]);
          }
        }
      }
      if (!answer) setError(`I didn't get a reply. Email ${brand.email} and Deepak will help.`);
    } catch (caught) {
      setMessages(nextMessages);
      setError(
        caught instanceof Error ? caught.message : `Please try again or email ${brand.email}.`,
      );
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="assistant">
      {open && (
        <section className="assistant-panel" aria-label="Ask Deepak's portfolio assistant">
          <div className="assistant-head">
            <div>
              <span className="assistant-pulse" />
              <strong>A little help?</strong>
              <small>Deepak&apos;s portfolio assistant</small>
            </div>
            <button type="button" aria-label="Close assistant" onClick={() => setOpen(false)}>
              ×
            </button>
          </div>
          <div className="assistant-messages" aria-live="polite">
            {messages.length === 0 && (
              <p className="assistant-welcome">
                Ask about Deepak&apos;s skills, projects or services. For a project conversation,
                <a href={`mailto:${brand.email}`}> email Deepak</a>.
              </p>
            )}
            {messages.map((message, index) => (
              <p className={`chat-message chat-${message.role}`} key={`${index}-${message.role}`}>
                {message.content || (busy && message.role === "assistant" ? "Thinking..." : "")}
              </p>
            ))}
            {error && (
              <p className="assistant-error" role="alert">
                {error}
              </p>
            )}
            <div ref={endRef} />
          </div>
          <form className="assistant-form" onSubmit={sendMessage}>
            <label className="visually-hidden" htmlFor="assistant-question">
              Your question
            </label>
            <input
              id="assistant-question"
              value={input}
              onChange={(event) => setInput(event.target.value)}
              maxLength={2000}
              placeholder="Ask about a project..."
              disabled={busy}
            />
            <button type="submit" aria-label="Send question" disabled={busy || !input.trim()}>
              ↗
            </button>
          </form>
          <p className="assistant-footnote">
            Please don&apos;t share sensitive information. Messages are processed by our AI
            provider.
          </p>
        </section>
      )}
      <button
        className="assistant-launch"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        <span className="assistant-launch-icon" aria-hidden="true">
          {open ? "×" : "✳"}
        </span>
        <span>{open ? "Close" : "Ask Deepak's AI"}</span>
      </button>
    </div>
  );
}
