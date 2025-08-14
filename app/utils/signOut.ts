export async function signOut() {
    const res = await fetch('/logout', {
        method: 'POST',
    })

    if (res.redirected) {
        window.location.href = res.url
    }
}