import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.SUPABASE_SERVICE_ROLE_KEY!
);

export async function POST(request: Request) {
    try {
        const body = await request.json();

        const {
            full_name,
            email,
            phone,
            designation,
            department,
            college,
            program_id,
        } = body;

        if (!email) {
            return NextResponse.json(
                {
                    success: false,
                    message: "Email is required",
                },
                { status: 400 }
            );
        }

        const { data, error } = await supabase
            .from("registration_leads")
            .upsert(
                {
                    full_name,
                    email,
                    phone,
                    designation,
                    department,
                    college,
                    program_id,
                    source: "google_form",
                    synced: false,
                },
                {
                    onConflict: "email,program_id",
                }
            )
            .select();

        if (error) {
            console.error(error);

            return NextResponse.json(
                {
                    success: false,
                    message: error.message,
                },
                { status: 500 }
            );
        }

        return NextResponse.json({
            success: true,
            data,
        });
    } catch (err) {
        console.error(err);

        return NextResponse.json(
            {
                success: false,
                message: "Invalid request",
            },
            { status: 400 }
        );
    }
}