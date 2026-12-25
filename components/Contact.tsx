"use client";

import { useState } from "react";
import Icon from "@/components/Icon";
import { profile } from "@/lib/content";

type State = "idle" | "sending" | "sent" | "error";

export default function Contact() {
  const [state, setState] = useState<State>("idle");

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const params = new URLSearchParams();
    new FormData(form).forEach((value, key) => {
      params.append(key, typeof value === "string" ? value : "");
    });
    setState("sending");
    try {
      const res = await fetch("/__forms.html", {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: params.toString(),
      });
      if (!res.ok) throw new Error("send failed");
      setState("sent");
    } catch {
      setState("error");
    }
  }

  return (
    <footer className="ct" id="contact">
      <div>
        <h2>What is your X?</h2>
        <p>A job, a project or a fix. Tell me what you want.</p>
        <div className="a">
          <a className="ln" href={`mailto:${profile.email}`}>
            <Icon name="mail" />
            {profile.email}
          </a>
          <a className="ln" href={profile.cv} target="_blank" rel="noopener">
            <Icon name="download" />
            Download CV
          </a>
        </div>
      </div>

      {state === "sent" ? (
        <p className="sent" role="status">
          Got it. I’ll reply within a day.
        </p>
      ) : (
        // Netlify reads the form from public/__forms.html, so it is also where
        // a browser without scripts posts to.
        <form
          name="contact"
          method="POST"
          action="/__forms.html"
          data-netlify="true"
          data-netlify-honeypot="bot-field"
          onSubmit={onSubmit}
        >
          <input type="hidden" name="form-name" value="contact" />
          <input type="text" name="bot-field" tabIndex={-1} autoComplete="off" hidden aria-hidden />
          <label>
            Your name
            <input type="text" name="name" autoComplete="name" required />
          </label>
          <label>
            Email
            <input type="email" name="email" autoComplete="email" required />
          </label>
          <label>
            What do you want?
            <textarea name="message" rows={4} required />
          </label>
          <button type="submit" className="bt" disabled={state === "sending"}>
            {state === "sending" ? "Sending" : "Send"}
          </button>
          {state === "error" && (
            <p role="alert">It did not send. Please email me at {profile.email}.</p>
          )}
        </form>
      )}

      <div className="ft">
        <span>{profile.status}</span>
        <span>{profile.place}</span>
      </div>
    </footer>
  );
}
