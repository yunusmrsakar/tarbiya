import { NextRequest, NextResponse } from "next/server";
import Stripe from "stripe";

export async function POST(request: NextRequest) {
  const stripeKey = process.env.STRIPE_SECRET_KEY;

  if (!stripeKey) {
    return NextResponse.json(
      {
        error:
          "Stripe is not configured. Please set STRIPE_SECRET_KEY in your environment variables.",
      },
      { status: 500 }
    );
  }

  const stripe = new Stripe(stripeKey);

  try {
    const body = await request.json();
    const { studentName, parentName, email, amount } = body;

    if (!studentName || !parentName || !email || !amount) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    // Create a Stripe Checkout Session for a subscription
    const session = await stripe.checkout.sessions.create({
      payment_method_types: ["card", "us_bank_account"],
      mode: "subscription",
      customer_email: email,
      line_items: [
        {
          price_data: {
            currency: "usd",
            product_data: {
              name: `Tarbiya Institute - Monthly Tuition`,
              description: `Student: ${studentName} | Parent: ${parentName}`,
            },
            unit_amount: amount * 100, // Stripe uses cents
            recurring: {
              interval: "month",
            },
          },
          quantity: 1,
        },
      ],
      success_url: `${request.nextUrl.origin}/payments?success=true`,
      cancel_url: `${request.nextUrl.origin}/payments?cancelled=true`,
      metadata: {
        studentName,
        parentName,
      },
    });

    return NextResponse.json({ url: session.url });
  } catch (err) {
    console.error("Stripe error:", err);
    return NextResponse.json(
      { error: "Failed to create payment session" },
      { status: 500 }
    );
  }
}
