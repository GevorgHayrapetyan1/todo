import { state } from "./state.js"
import { $, esc } from "./utils.js"

const list = $("#list")

export function render() {
    list.innerHTML = view().map(item).join("")
}

function view() {
    let a = [...state.items]

    if (state.q)
        a = a.filter(t =>
            t.title.toLowerCase().includes(state.q)
        )

    if (state.tab !== "All")
        a = a.filter(t => t.status === state.tab)

    return a
}

export function item(t) {
    return `
  <li data-id="${t.id}">
    <b>${esc(t.title)}</b>
    <i>${t.status}</i>
    <button data-del>✖</button>
  </li>`
}
