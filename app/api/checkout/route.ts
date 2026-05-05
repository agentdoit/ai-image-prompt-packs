import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

const PRICES = {
  starter: {
    name: "AI Prompt Packs – Starter",
    amount: 700,
    description: "50+ curated AI image prompts per month – 1 niche pack",
  },
  allaccess: {
    name: "AI Prompt Packs – All Access",
    amount: 1500,
    description: "150+ curated AI image prompts per month – all niche packs",
  },
};

export async function POST(req: NextRequest) {
  try {
    const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, {
      apiVersion: "2026-04-22.dahlia",
    });

    const { tier } = await req.json();

    if (!tier || !PRICES[tier as keyof typeof PRICES]) {
      return NextResponse.json({ error: "Invalid tier" }, { status: 400 });
    }

    const price = PRICES[tier as keyof typeof PRICES];
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || "https://ai-prompt-packs.vercel.app";

    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card"],
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: price.name,
              description: price.description,
            },
            unit_amount: price.amount,
            recurring: {
              interval: "month",
            },
          },
          quantity: 1,
        },
      ],
      mode: "subscription",
      success_url: `${baseUrl}/success?session_id={CHECKOUT_SESSION_ID}&tier=${tier}`,
      cancel_url: `${baseUrl}/cancel`,
      metadata: { tier },
    });

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Checkout error:", error);
    return NextResponse.json({ error: "Failed to create checkout session" }, { status: 500 });
  }
}
