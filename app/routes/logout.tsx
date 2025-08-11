import { sessionStorage } from '@app/services/session.server'
import { redirect, type ActionFunctionArgs } from 'react-router'

export async function action({ request }: ActionFunctionArgs) {
    const session = await sessionStorage.getSession(request.headers.get('Cookie'))

    return redirect('/login', {
        headers: {
            'Set-Cookie': await sessionStorage.destroySession(session),
        },
    })
}