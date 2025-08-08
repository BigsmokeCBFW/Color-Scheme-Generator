const colorForm = document.getElementById('color-form')

document.addEventListener('submit', e => {
  e.preventDefault()

  const colorData = new FormData(colorForm)

  const colorObj = {
    color: colorData.get('color'),
    mode: colorData.get('mode')
  }

   fetch(`https://www.thecolorapi.com/scheme?hex=${colorObj.color.slice(1)}&mode=${colorObj.mode}&count=5`)
    .then(res => res.json())
      .then(data => {
        logColor(data.colors)
      })

      
})

function logColor(data){
  data.forEach(element => {
    console.log(element.hex.value)
  })
}