export async function signOut() {
    console.log('signOut')
    const res = await fetch('/logout', {
        method: 'POST',
    })

    if (res.redirected) {
        window.location.href = res.url
    }
}