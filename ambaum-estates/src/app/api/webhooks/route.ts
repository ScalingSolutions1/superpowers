import { NextRequest, NextResponse } from "next/server";
import crypto from "crypto";

// Webhook events
type WebhookEvent =
  | "property.created"
  | "property.updated"
  | "property.published"
  | "property.sold"
  | "property.rented"
  | "inquiry.created"
  | "inquiry.updated"
  | "viewing.scheduled"
  | "user.created"
  | "newsletter.subscribed";

interface WebhookPayload {
  event: WebhookEvent;
  timestamp: string;
  data: Record<string, unknown>;
  signature: string;
}

// Generate HMAC signature for webhook payload
function generateSignature(payload: object, secret: string): string {
  const hmac = crypto.createHmac("sha256", secret);
  hmac.update(JSON.stringify(payload));
  return hmac.digest("hex");
}

// Verify webhook signature
function verifySignature(
  payload: object,
  signature: string,
  secret: string
): boolean {
  const expectedSignature = generateSignature(payload, secret);
  return crypto.timingSafeEqual(
    Buffer.from(signature),
    Buffer.from(expectedSignature)
  );
}

// Trigger webhooks for an event
export async function triggerWebhook(
  event: WebhookEvent,
  data: Record<string, unknown>
) {
  // In production, fetch registered webhooks from database
  // const webhooks = await prisma.webhook.findMany({
  //   where: {
  //     isActive: true,
  //     events: { has: event },
  //   },
  // });

  // Mock webhooks for development
  const webhooks = [
    {
      id: "webhook_n8n",
      name: "n8n Integration",
      url: process.env.N8N_WEBHOOK_URL,
      secret: process.env.N8N_WEBHOOK_SECRET || "default_secret",
      events: ["inquiry.created", "property.created"],
    },
    {
      id: "webhook_zapier",
      name: "Zapier Integration",
      url: process.env.ZAPIER_WEBHOOK_URL,
      secret: process.env.ZAPIER_WEBHOOK_SECRET || "default_secret",
      events: ["inquiry.created"],
    },
  ].filter(
    (w) =>
      w.url && (w.events.includes(event) || w.events.includes("*" as WebhookEvent))
  );

  const results = await Promise.allSettled(
    webhooks.map(async (webhook) => {
      const payload = {
        event,
        timestamp: new Date().toISOString(),
        data,
      };

      const signature = generateSignature(payload, webhook.secret);

      try {
        const response = await fetch(webhook.url!, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "X-Ambaum-Signature": signature,
            "X-Ambaum-Event": event,
          },
          body: JSON.stringify({ ...payload, signature }),
        });

        // Log webhook delivery
        // await prisma.webhookLog.create({
        //   data: {
        //     webhookId: webhook.id,
        //     event,
        //     payload,
        //     statusCode: response.status,
        //     success: response.ok,
        //   },
        // });

        return {
          webhookId: webhook.id,
          success: response.ok,
          status: response.status,
        };
      } catch (error) {
        console.error(`Webhook delivery failed for ${webhook.name}:`, error);
        return {
          webhookId: webhook.id,
          success: false,
          error: error instanceof Error ? error.message : "Unknown error",
        };
      }
    })
  );

  return results;
}

// Incoming webhook handler (for receiving webhooks from external services)
export async function POST(request: NextRequest) {
  try {
    const signature = request.headers.get("X-Webhook-Signature");
    const source = request.headers.get("X-Webhook-Source");

    const body = await request.json();

    // Verify webhook signature based on source
    let secret: string | undefined;
    if (source === "n8n") {
      secret = process.env.N8N_WEBHOOK_SECRET;
    } else if (source === "zapier") {
      secret = process.env.ZAPIER_WEBHOOK_SECRET;
    }

    if (secret && signature && !verifySignature(body.data || body, signature, secret)) {
      return NextResponse.json(
        { success: false, message: "Invalid webhook signature" },
        { status: 401 }
      );
    }

    // Process webhook based on event type
    const event = body.event || body.type;

    switch (event) {
      case "crm.contact.created":
        // Handle CRM contact creation
        console.log("CRM contact created:", body.data);
        break;
      case "crm.deal.updated":
        // Handle CRM deal update
        console.log("CRM deal updated:", body.data);
        break;
      default:
        console.log("Received webhook:", event, body);
    }

    return NextResponse.json({
      success: true,
      message: "Webhook processed successfully",
    });
  } catch (error) {
    console.error("Error processing webhook:", error);
    return NextResponse.json(
      { success: false, message: "Webhook processing failed" },
      { status: 500 }
    );
  }
}

// Get registered webhooks (admin only)
export async function GET(request: NextRequest) {
  // TODO: Add authentication check
  try {
    // const webhooks = await prisma.webhook.findMany({
    //   select: {
    //     id: true,
    //     name: true,
    //     url: true,
    //     events: true,
    //     isActive: true,
    //     lastTriggered: true,
    //     failureCount: true,
    //   },
    // });

    const webhooks: unknown[] = [];

    return NextResponse.json({
      success: true,
      data: webhooks,
    });
  } catch (error) {
    return NextResponse.json(
      { success: false, message: "Failed to fetch webhooks" },
      { status: 500 }
    );
  }
}
