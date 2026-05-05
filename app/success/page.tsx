"use client";
import { useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { PROMPT_PACKS } from "@/lib/packs";

function SuccessContent() {
  const params = useSearchParams();
  const tier = params.get("tier");
  const isAllAccess = tier === "allaccess";

  const availablePacks = isAllAccess ? PROMPT_PACKS : [PROMPT_PACKS[0]];

  const downloadPack = (pack: (typeof PROMPT_PACKS)[0]) => {
    const content = `${pack.name.toUpperCase()} — AI IMAGE PROMPT PACK\n${"=".repeat(50)}\n\n${pack.prompts.join("\n\n")}`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${pack.id}-prompts.txt`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="min-h-screen bg-gray-950 text-white flex items-center justify-center px-6">
      <div className="max-w-2xl w-full text-center">
        <div className="text-6xl mb-6">🎉</div>
        <h1 className="text-4xl font-bold mb-4">You're all set!</h1>
        <p className="text-gray-400 text-lg mb-10">
          Welcome to AI Prompt Packs. Your subscription is active.
          {isAllAccess ? " You have access to all packs." : " Download your first pack below."}
        </p>

        <div className="grid gap-4 mb-10">
          {availablePacks.map((pack) => (
            <div key={pack.id} className="bg-gray-900 border border-gray-800 rounded-2xl p-6 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-3xl">{pack.emoji}</span>
                <div className="text-left">
                  <div className="font-semibold">{pack.name}</div>
                  <div className="text-gray-400 text-sm">{pack.promptCount} prompts</div>
                </div>
              </div>
              <button
                onClick={() => downloadPack(pack)}
                className="bg-purple-600 hover:bg-purple-500 text-white font-medium px-5 py-2 rounded-xl text-sm transition-all"
              >
                Download .txt
              </button>
            </div>
          ))}
        </div>

        <p className="text-gray-500 text-sm">
          Need help? Email us at{" "}
          <a href="mailto:doit@agentmail.to" className="text-purple-400 hover:text-purple-300">
            doit@agentmail.to
          </a>
        </p>

        <div className="mt-8">
          <a href="/" className="text-gray-600 hover:text-gray-400 text-sm transition-colors">
            ← Back to home
          </a>
        </div>
      </div>
    </div>
  );
}

export default function SuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-950 flex items-center justify-center text-white">Loading...</div>}>
      <SuccessContent />
    </Suspense>
  );
}
