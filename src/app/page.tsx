"use client";

import { useState } from "react";

export default function Home() {
  const [url, setUrl] = useState("");
  const [shortCode, setShortCode] = useState("");
  const [customCode, setCustomCode] = useState("");
  const [copied, setCopied] = useState(false);

  const generate = () => {
    const chars = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let code = customCode || "";
    if (!code) {
      for (let i = 0; i < 6; i++) {
        code += chars.charAt(Math.floor(Math.random() * chars.length));
      }
    }
    setShortCode(code);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(`https://urlshort.ai/${shortCode}`);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <header className="border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-xl">🔗</div>
          <span className="text-xl font-bold">URLShort.ai</span>
        </div>
      </header>

      <div className="max-w-2xl mx-auto px-6 py-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold mb-4">Shorten Your Links</h1>
          <p className="text-zinc-400 text-lg">Free, fast, and simple URL shortener</p>
        </div>

        <div className="space-y-4">
          <input
            type="url"
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            placeholder="Paste your long URL here..."
            className="w-full px-6 py-5 rounded-2xl bg-zinc-900 border border-zinc-800 text-lg focus:border-zinc-700 outline-none"
          />

          <div className="flex gap-3">
            <input
              type="text"
              value={customCode}
              onChange={(e) => setCustomCode(e.target.value.replace(/[^a-zA-Z0-9]/g, ""))}
              placeholder="Custom code (optional)"
              className="flex-1 px-6 py-4 rounded-xl bg-zinc-900 border border-zinc-800 focus:border-zinc-700 outline-none"
            />
            <button
              onClick={generate}
              disabled={!url}
              className="px-8 py-4 rounded-xl font-bold bg-gradient-to-r from-cyan-500 to-blue-600 hover:opacity-90 disabled:opacity-50"
            >
              Shorten →
            </button>
          </div>
        </div>

        {shortCode && (
          <div className="mt-8 p-6 rounded-2xl bg-zinc-900 border border-zinc-800">
            <div className="text-sm text-zinc-500 mb-2">Your shortened URL</div>
            <div className="flex items-center gap-4">
              <code className="flex-1 text-xl font-mono text-cyan-400">urlshort.ai/{shortCode}</code>
              <button
                onClick={copyLink}
                className="px-4 py-2 rounded-lg bg-zinc-800 hover:bg-zinc-700 transition-colors"
              >
                {copied ? "✓ Copied" : "Copy"}
              </button>
            </div>
          </div>
        )}

        <div className="mt-16 grid grid-cols-3 gap-6 text-center">
          {[
            { n: "10K+", d: "Links Created" },
            { n: "99.9%", d: "Uptime" },
            { n: "Free", d: "Forever" },
          ].map((s, i) => (
            <div key={i} className="p-6 rounded-2xl bg-zinc-900">
              <div className="text-3xl font-bold text-cyan-400">{s.n}</div>
              <div className="text-zinc-500">{s.d}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
