export const $ = s => document.querySelector(s)

export const uid = () =>
    crypto.randomUUID?.() || Date.now() + Math.random()

export const esc = s =>
    s.replace(/[&<>"']/g, m =>
        ({ "&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;" }[m])
    )
