import { NextResponse } from "next/server";

export async function POST(request: Request) {
    try {
        const body = await request.json();

        console.log(body);

        return NextResponse.json({
            success: true,
            received: body,
        });
    } catch (error) {
        return NextResponse.json(
            {
                success: false,
                message: "Invalid request",
            },
            { status: 400 }
        );
    }
}