const colorForm = document.getElementById('color-form')
const paletteEl = document.getElementById('palette')



document.addEventListener('submit', e => {
  e.preventDefault()

  const colorData = new FormData(colorForm)
  const colorObj = {
    color: colorData.get('color'),
    mode: colorData.get('mode')
  }

   fetch(`https://www.thecolorapi.com/scheme?hex=${colorObj.color.slice(1)}&mode=${colorObj.mode}&count=6`)
    .then(res => res.json())
      .then(data => {
        const paletteArray = []
        data.forEach(element => {
          paletteArray.push(element.hex.value)
        })
        renderPalette(paletteArray)
      })   
})


document.addEventListener("click", (e) => {
  if(e.target.dataset.color){
    copyToClipboard(e.target.dataset.color)
  }
})


function renderPalette(Array){

  paletteEl.innerHTML = Array.slice(1).map((color) =>{ 
    return`
    <div style="background-color: ${color};" class=
    "palette-color" data-color="${color}"
    ><span data-color="${color}">${color}</span></div>`}).join("")
}

function copyToClipboard(text){
  navigator.clipboard.writeText(text)
  console.log(`copied ${text}!`)
}