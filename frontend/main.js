import { state } from "./state.js"
import { load, save } from "./api.js"
import { render } from "./render.js"
import { $, uid } from "./utils.js"

const title = $("#title")
const status = $("#status")
const addBtn = $("#add")
const search = $("#search")
const list = $("#list")

// init
state.items = load()
render()

// add
addBtn.onclick = () => {
    if (!title.value.trim()) return

    state.items.unshift({
        id: uid(),
        title: title.value,
        status: status.value
    })

    title.value = ""
    save(state.items)
    render()
}

// search
search.oninput = e => {
    state.q = e.target.value.toLowerCase()
    render()
}

// delete
list.onclick = e => {
    if (!e.target.dataset.del) return

    const li = e.target.closest("li")
    state.items = state.items.filter(t => t.id !== li.dataset.id)

    save(state.items)
    render()
}
