const getSchemeBtn = document.getElementById('get-scheme-btn')
const pickedColor = document.getElementById("color-picker")
const mode = document.getElementById("modes")
const colorOneColumn = document.getElementById("color-one")
const colorTwoColumn = document.getElementById("color-two")
const colorThreeColumn = document.getElementById("color-three")
const colorFourColumn = document.getElementById("color-four")
const colorFiveColumn = document.getElementById("color-five")
const hexValueOne = document.getElementById("hex-value-one")
const hexValueTwo = document.getElementById("hex-value-two")
const hexValueThree = document.getElementById("hex-value-three")
const hexValueFour = document.getElementById("hex-value-four")
const hexValueFive = document.getElementById("hex-value-five")
const columnsArray = [
    colorOneColumn,
    colorTwoColumn,
    colorThreeColumn,
    colorFourColumn,
    colorFiveColumn
]
const hexValues = [
    hexValueOne,
    hexValueTwo,
    hexValueThree,
    hexValueFour,
    hexValueFive
]



getSchemeBtn.addEventListener('click', () => {
    if (pickedColor.value && mode.value) {
        const hexValue = pickedColor.value.replace("#", "")
        fetch(`https://www.thecolorapi.com/scheme?hex=${hexValue}&mode=${mode.value}&count=5`)
            .then(res => res.json())
            .then(data => getColorsArray(data)) 
                   
    }
})

const getColorsArray = (data) => {
    let colorsArray = []
    for (let i=0; i<data.colors.length; i++) {
        
        colorsArray.push(data.colors[i].hex.value)
        
    }
    mapColors(colorsArray) 
}

const mapColors = (array) => {
        for (let i=0; i<columnsArray.length; i++) {
            columnsArray[i].style.backgroundColor = array[i]
            hexValues[i].textContent = array[i]
        }
    }
    