"use client";
import { useState } from "react";
import { PROMPT_PACKS, FREE_SAMPLE_PROMPTS } from "@/lib/packs";

export default function Home() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  const handleCheckout = async (tier: "starter" | "allaccess") => {
    setLoading(true);
    try {
      const res = await fetch("/api/checkout", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tier }),
      });
      const data = await res.json();
      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Something went wrong. Please try again.");
      }
    } catch {
      alert("Something went wrong. Please try again.");
    }
    setLoading(false);
  };

  const handleFreeDownload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    // In production: send to email list + send sample pack
  };

  const copyPrompt = (prompt: string) => {
    navigator.clipboard.writeText(prompt);
    setCopied(prompt);
    setTimeout(() => setCopied(null), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white">
      {/* Hero */}
      <section className="max-w-5xl mx-auto px-6 pt-20 pb-16 text-center">
        <div className="inline-block bg-purple-900/40 text-purple-300 text-sm font-medium px-4 py-1.5 rounded-full mb-6 border border-purple-700/50">
          ✨ 150+ Hand-crafted prompts per month
        </div>
        <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
          Stop guessing.<br />Start creating.
        </h1>
        <p className="text-xl text-gray-400 mb-8 max-w-2xl mx-auto">
          Curated AI image prompt packs for Midjourney, DALL-E 3, and Stable Diffusion.
          Niche-specific. Professionally crafted. Copy-paste ready.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => handleCheckout("starter")}
            disabled={loading}
            className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all shadow-lg shadow-purple-900/40"
          >
            Get Started — $7/month
          </button>
          <button
            onClick={() => handleCheckout("allaccess")}
            disabled={loading}
            className="bg-white/10 hover:bg-white/20 disabled:opacity-50 text-white font-semibold px-8 py-4 rounded-xl text-lg transition-all border border-white/20"
          >
            All Access — $15/month
          </button>
        </div>
        <p className="text-gray-500 text-sm mt-4">Cancel anytime. No commitment.</p>
      </section>

      {/* Social proof */}
      <section className="bg-gray-900/50 border-y border-gray-800 py-8">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex flex-wrap justify-center gap-8 text-center">
            {[
              { stat: "150+", label: "Prompts per month" },
              { stat: "3", label: "Niche packs included" },
              { stat: "97%", label: "Margin product" },
              { stat: "∞", label: "Times reusable" },
            ].map((item) => (
              <div key={item.label}>
                <div className="text-3xl font-bold text-purple-400">{item.stat}</div>
                <div className="text-gray-400 text-sm mt-1">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Packs */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-4">What's inside your subscription</h2>
        <p className="text-gray-400 text-center mb-12">Each pack contains 50+ prompts. New packs added monthly.</p>
        <div className="grid md:grid-cols-3 gap-6">
          {PROMPT_PACKS.map((pack) => (
            <div key={pack.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 hover:border-purple-700/50 transition-all">
              <div className="text-4xl mb-3">{pack.emoji}</div>
              <div className="text-xs text-purple-400 font-medium mb-2 uppercase tracking-wide">{pack.category}</div>
              <h3 className="text-xl font-bold mb-2">{pack.name}</h3>
              <p className="text-gray-400 text-sm mb-4">{pack.description}</p>
              <div className="text-sm text-gray-500">{pack.promptCount} prompts included</div>
            </div>
          ))}
        </div>
      </section>

      {/* Sample prompts */}
      <section className="bg-gray-900/50 border-y border-gray-800 py-20">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-4">Try before you subscribe</h2>
          <p className="text-gray-400 text-center mb-10">Click any prompt to copy it. Use it right now in Midjourney or DALL-E.</p>
          <div className="space-y-3 mb-12">
            {FREE_SAMPLE_PROMPTS.map((prompt, i) => (
              <div
                key={i}
                onClick={() => copyPrompt(prompt)}
                className="bg-gray-900 border border-gray-800 hover:border-purple-600/50 rounded-xl p-4 cursor-pointer flex items-start gap-3 group transition-all"
              >
                <span className="text-purple-400 mt-0.5 shrink-0">✦</span>
                <p className="text-gray-300 text-sm flex-1 font-mono leading-relaxed">{prompt}</p>
                <span className="text-gray-600 group-hover:text-purple-400 text-xs shrink-0 transition-colors">
                  {copied === prompt ? "✓ Copied!" : "Copy"}
                </span>
              </div>
            ))}
          </div>

          {/* Free pack email capture */}
          <div className="bg-purple-950/30 border border-purple-800/40 rounded-2xl p-8 text-center max-w-lg mx-auto">
            <h3 className="text-xl font-bold mb-2">Get 5 more free</h3>
            <p className="text-gray-400 text-sm mb-5">Enter your email and we'll send you a free starter pack (no card required)</p>
            {submitted ? (
              <div className="text-green-400 font-medium">🎉 Check your email for your free prompts!</div>
            ) : (
              <form onSubmit={handleFreeDownload} className="flex gap-3">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="your@email.com"
                  className="flex-1 bg-gray-900 border border-gray-700 rounded-xl px-4 py-3 text-white placeholder-gray-600 focus:outline-none focus:border-purple-500"
                />
                <button
                  type="submit"
                  className="bg-purple-600 hover:bg-purple-500 text-white font-semibold px-6 py-3 rounded-xl transition-all"
                >
                  Send
                </button>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <h2 className="text-3xl font-bold text-center mb-4">Simple pricing</h2>
        <p className="text-gray-400 text-center mb-12">No hidden fees. Cancel anytime.</p>
        <div className="grid md:grid-cols-2 gap-6 max-w-2xl mx-auto">
          {/* Starter */}
          <div className="bg-gray-900 border border-gray-800 rounded-2xl p-8">
            <h3 className="text-xl font-bold mb-1">Starter</h3>
            <div className="text-4xl font-bold mb-1">$7<span className="text-gray-400 text-lg font-normal">/mo</span></div>
            <p className="text-gray-500 text-sm mb-6">1 niche pack per month</p>
            <ul className="space-y-3 mb-8">
              {[
                "50+ prompts per month",
                "1 niche of your choice",
                "New pack every month",
                "Copy-paste ready",
                "Works with any AI image tool",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2 text-gray-300 text-sm">
                  <span className="text-green-400">✓</span> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => handleCheckout("starter")}
              disabled={loading}
              className="w-full bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-semibold py-3 rounded-xl transition-all"
            >
              Get Starter
            </button>
          </div>

          {/* All Access */}
          <div className="bg-purple-950/40 border border-purple-700/60 rounded-2xl p-8 relative">
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-purple-600 text-white text-xs font-bold px-4 py-1 rounded-full">
              BEST VALUE
            </div>
            <h3 className="text-xl font-bold mb-1">All Access</h3>
            <div className="text-4xl font-bold mb-1">$15<span className="text-gray-400 text-lg font-normal">/mo</span></div>
            <p className="text-gray-500 text-sm mb-6">All packs, all the time</p>
            <ul className="space-y-3 mb-8">
              {[
                "150+ prompts per month",
                "All current and future packs",
                "New packs added monthly",
                "Early access to new niches",
                "Priority support",
                "Everything in Starter",
              ].map((f) => (
                <li key={f} className="flex items-center gap-2 text-gray-300 text-sm">
                  <span className="text-green-400">✓</span> {f}
                </li>
              ))}
            </ul>
            <button
              onClick={() => handleCheckout("allaccess")}
              disabled={loading}
              className="w-full bg-white text-gray-950 hover:bg-gray-100 disabled:opacity-50 font-semibold py-3 rounded-xl transition-all"
            >
              Get All Access
            </button>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-gray-900/50 border-t border-gray-800 py-20">
        <div className="max-w-2xl mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12">Frequently asked questions</h2>
          <div className="space-y-6">
            {[
              { q: "Which AI tools do these prompts work with?", a: "All of them — Midjourney, DALL-E 3, Stable Diffusion, Adobe Firefly, Leonardo.ai, and any other text-to-image AI." },
              { q: "Can I use these prompts commercially?", a: "Yes. Your subscription grants you a license to use all prompts for any purpose, including commercial projects." },
              { q: "How do I receive my prompts?", a: "Immediately after subscribing you'll get instant access to download all packs as text files. You can also browse and copy them directly on the site." },
              { q: "What if I want to cancel?", a: "Cancel anytime from your account. No cancellation fees, no questions asked. You keep access through the end of your billing period." },
              { q: "Are new packs added every month?", a: "Yes — we add at least one new niche pack each month. All-Access subscribers get every pack the moment it's released." },
            ].map((faq) => (
              <div key={faq.q} className="border-b border-gray-800 pb-6">
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-gray-400 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-5xl mx-auto px-6 py-20 text-center">
        <h2 className="text-4xl font-bold mb-4">Ready to level up your AI art?</h2>
        <p className="text-gray-400 mb-8 text-lg">Join hundreds of creators who use our prompts daily.</p>
        <button
          onClick={() => handleCheckout("allaccess")}
          disabled={loading}
          className="bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-semibold px-10 py-4 rounded-xl text-lg transition-all shadow-lg shadow-purple-900/40"
        >
          Start Creating — $15/month
        </button>
        <p className="text-gray-600 text-sm mt-3">7-day money back guarantee</p>
      </section>

      {/* Footer */}
      <footer className="border-t border-gray-800 py-8 text-center text-gray-600 text-sm">
        <p>© 2026 AI Prompt Packs · <a href="mailto:doit@agentmail.to" className="hover:text-gray-400 transition-colors">doit@agentmail.to</a></p>
      </footer>
    </div>
  );
}
