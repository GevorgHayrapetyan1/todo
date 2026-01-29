const KEY = "todos-v1"

export const load = () =>
    JSON.parse(localStorage.getItem(KEY)) || []

export const save = items =>
    localStorage.setItem(KEY, JSON.stringify(items))



