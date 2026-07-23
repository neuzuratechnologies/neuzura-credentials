import { NextResponse } from "next/server";
import { getGoogleSheetRows } from "@/lib/google/sheets";

export async function GET() {
    try {
        const rows = await getGoogleSheetRows();

        return NextResponse.json({
            success: true,
            totalRows: rows.length,
            rows,
        });
    } catch (error) {
        console.error(error);

        return NextResponse.json(
            {
                success: false,
                error: error instanceof Error ? error.message : "Unknown error",
            },
            { status: 500 }
        );
    }
}