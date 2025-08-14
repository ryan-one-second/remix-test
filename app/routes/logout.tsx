import { sessionStorage } from '@app/services/session.server'
import { redirect, type ActionFunctionArgs } from 'react-router'

export async function action({ request }: ActionFunctionArgs) {
    const referer = request.headers.get("referer") || "/";

    const session = await sessionStorage.getSession(request.headers.get('Cookie'))

    // Remove user auth data
    session.unset("user");

    // Store callback URL
    session.set("callbackUrl", referer);

    return redirect('/login', {
        headers: {
            'Set-Cookie': await sessionStorage.commitSession(session),
        },
    })
}