import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
// import prisma from "@/lib/db/prisma";

// Validation schema
const inquirySchema = z.object({
  type: z.enum(["GENERAL", "VIEWING", "VALUATION", "RENTAL", "INVESTMENT", "CALLBACK"]),
  name: z.string().min(2),
  email: z.string().email(),
  phone: z.string().optional(),
  preferredContact: z.enum(["EMAIL", "PHONE", "WHATSAPP"]).default("EMAIL"),
  message: z.string().min(10),
  propertyId: z.string().optional(),
  propertyReference: z.string().optional(),
  budget: z.number().optional(),
  timeline: z.string().optional(),
  preferredDate: z.string().optional(),
  utmSource: z.string().optional(),
  utmMedium: z.string().optional(),
  utmCampaign: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    // Validate request body
    const validatedData = inquirySchema.parse(body);

    // Create inquiry in database
    // const inquiry = await prisma.inquiry.create({
    //   data: {
    //     type: validatedData.type,
    //     name: validatedData.name,
    //     email: validatedData.email,
    //     phone: validatedData.phone,
    //     preferredContact: validatedData.preferredContact,
    //     message: validatedData.message,
    //     propertyId: validatedData.propertyId,
    //     budget: validatedData.budget ? new Decimal(validatedData.budget) : undefined,
    //     timeline: validatedData.timeline,
    //     source: "Website",
    //     utmSource: validatedData.utmSource,
    //     utmMedium: validatedData.utmMedium,
    //     utmCampaign: validatedData.utmCampaign,
    //   },
    // });

    // Mock response for now
    const inquiry = {
      id: `inq_${Date.now()}`,
      ...validatedData,
      status: "NEW",
      createdAt: new Date().toISOString(),
    };

    // TODO: Trigger webhook for n8n/Zapier
    // await triggerWebhook("inquiry.created", inquiry);

    // TODO: Send email notification to admin
    // await sendEmail({ type: "new-inquiry", data: inquiry });

    // TODO: Send confirmation email to user
    // await sendEmail({ type: "inquiry-confirmation", data: inquiry });

    return NextResponse.json(
      {
        success: true,
        message: "Inquiry submitted successfully",
        data: { id: inquiry.id },
      },
      { status: 201 }
    );
  } catch (error) {
    console.error("Error creating inquiry:", error);

    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          message: "Validation error",
          errors: error.issues,
        },
        { status: 400 }
      );
    }

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}

export async function GET(request: NextRequest) {
  // This endpoint would be protected in production
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    const page = parseInt(searchParams.get("page") || "1");
    const limit = parseInt(searchParams.get("limit") || "20");

    // const inquiries = await prisma.inquiry.findMany({
    //   where: status ? { status: status as any } : undefined,
    //   include: {
    //     property: { select: { id: true, reference: true, title: true } },
    //     agent: { select: { id: true, name: true } },
    //   },
    //   orderBy: { createdAt: "desc" },
    //   skip: (page - 1) * limit,
    //   take: limit,
    // });

    // Mock response
    const inquiries = {
      items: [],
      total: 0,
      page,
      limit,
      totalPages: 0,
    };

    return NextResponse.json({
      success: true,
      data: inquiries,
    });
  } catch (error) {
    console.error("Error fetching inquiries:", error);
    return NextResponse.json(
      { success: false, message: "Internal server error" },
      { status: 500 }
    );
  }
}
