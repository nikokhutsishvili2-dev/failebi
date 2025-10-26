// 1. get 
// 2. put/patch



async function getData() {
    try {

        const resp = await fetch('https://68ce9cc56dc3f350777f8220.mockapi.io/musicians/')
        console.log(resp)
        if (!resp.ok) {
            throw new Error(`${resp.status}: ${resp.status}`)
        }
        console.log(resp)

        const data = await resp.json()
        console.log(data)

        4.
    } catch (error) {
        console.error(error)
    }
}

getData()

let container = document.querySelector('.container')

function generate(arr) {
    for (let el of arr) {
        let box = document.createElement('div')
        box.innerHTML = `
      <img src="${el.image}">
      <p>${el.fullName}</p>
      <button oneclick="delItem(${el.id})">Delete</button>`


        container.appendChild(box)
    }

}

async function delItem

// 1. get 
// 2. put/patch



async function getData() {
    try {

        const resp = await fetch(`https://68ce9cc56dc3f350777f8220.mockapi.io/musicians/${id}`, {
            method: 'DELETE'
        })
        console.log(resp)
        if (!resp.ok) {
            throw new Error(`${resp.status}: ${resp.status}`)
        }
        console.log(resp)

        const data = await resp.json()
        console.log(data)

        4.
    } catch (error) {
        console.error(error)
    }
}

getData()

let container = document.querySelector('.container')

function generate(arr) {
    for (let el of arr) {
        let box = document.createElement('div')
        box.innerHTML = `
      <img src="${el.image}">
      <p>${el.fullName}</p>
      <button oneclick="delItem(${el.id})">Delete</button>`


        container.appendChild(box)
    }

}

async function delItem