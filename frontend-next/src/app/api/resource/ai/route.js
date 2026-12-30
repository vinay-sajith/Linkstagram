
import { NextResponse } from "next/server";
import { djangoFetch } from "@/lib/django";
import { forwardCookies } from "@/lib/api-response";

export async function POST(request) {
    const data = await request.json();

    const options = {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
        cache: "no-store",
    };

    const {
        response: djangoResponse,
        setCookies
    } = await djangoFetch(
        request,
        "/resources/ai/",
        options
    );

    const responseData = await djangoResponse.json();

    const finalResponse = NextResponse.json(responseData, {
        status: djangoResponse.status,
    });

    return forwardCookies(finalResponse, setCookies);
}
