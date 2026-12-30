
export async function POST(request) {
    try {
        const credentials = await request.json();

        const djangoResponse = await fetch(
            `${process.env.DJANGO_API_URL}/api/accounts/register/`,
            {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(credentials),
                cache: "no-store",
            }
        );

        const data = await djangoResponse.json();

        return Response.json(data, {
            status: djangoResponse.status,
        });

    } catch (error) {
        console.error("Registration error:", error);

        return Response.json(
            { message: "Unable to connect to the authentication service." },
            { status: 502 }
        );
    }
}
