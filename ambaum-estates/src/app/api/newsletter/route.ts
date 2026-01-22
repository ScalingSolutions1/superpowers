import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
// import prisma from "@/lib/db/prisma";

const newsletterSchema = z.object({
  email: z.string().email("Invalid email address"),
  name: z.string().optional(),
  language: z.enum(["en", "nl", "de", "es"]).default("en"),
  interests: z.array(z.string()).default([]),
  source: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validatedData = newsletterSchema.parse(body);

    // Check if email already exists
    // const existingSubscriber = await prisma.newsletter.findUnique({
    //   where: { email: validatedData.email },
    // });

    // if (existingSubscriber) {
    //   if (existingSubscriber.isActive) {
    //     return NextResponse.json(
    //       {
    //         success: false,
    //         message: "This email is already subscribed to our newsletter",
    //       },
    //       { status: 409 }
    //     );
    //   }
    //   // Reactivate subscription
    //   await prisma.newsletter.update({
    //     where: { email: validatedData.email },
    //     data: {
    //       isActive: true,
    //       unsubscribedAt: null,
    //       language: validatedData.language,
    //       interests: validatedData.interests,
    //     },
    //   });
    // } else {
    //   await prisma.newsletter.create({
    //     data: {
    //       email: validatedData.email,
    //       name: validatedData.name,
    //       language: validatedData.language,
    //       interests: validatedData.interests,
    //       source: validatedData.source || "Website",
    //     },
    //   });
    // }

    // Mock response
    const subscriber = {
      id: `sub_${Date.now()}`,
      email: validatedData.email,
      createdAt: new Date().toISOString(),
    };

    // TODO: Trigger webhook
    // await triggerWebhook("newsletter.subscribed", subscriber);

    // TODO: Send welcome email
    // await sendEmail({ type: "newsletter-welcome", data: subscriber });

    // TODO: Add to Mailchimp/SendGrid list
    // await addToMailingList(subscriber);

    return NextResponse.json(
      {
        success: true,
        message: "Successfully subscribed to newsletter",
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error subscribing to newsletter:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: "Invalid email address",
          errors: error.issues,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Failed to subscribe. Please try again.",
      },
      { status: 500 }
    );
  }
}

// Unsubscribe endpoint
export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const email = searchParams.get("email");
    const token = searchParams.get("token");

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Email is required" },
        { status: 400 }
      );
    }

    // TODO: Verify unsubscribe token
    // const isValidToken = await verifyUnsubscribeToken(email, token);

    // await prisma.newsletter.update({
    //   where: { email },
    //   data: {
    //     isActive: false,
    //     unsubscribedAt: new Date(),
    //   },
    // });

    return NextResponse.json({
      success: true,
      message: "Successfully unsubscribed",
    });
  } catch (error) {
    console.error("Error unsubscribing:", error);
    return NextResponse.json(
      { success: false, message: "Failed to unsubscribe" },
      { status: 500 }
    );
  }
}
