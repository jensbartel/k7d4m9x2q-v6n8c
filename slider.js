const slider = document.querySelector('.slider-container'),
  slides = Array.from(document.querySelectorAll('.slide'))

let isDragging = false,
  startPos = 0,
  currentTranslate = 0,
  prevTranslate = 0,
  animationID = 0,
  currentIndex = 0

slides.forEach((slide, index) => {
    const slideImage = slide.querySelector('img')
    slideImage.addEventListener('dragstart', (e) => e.preventDefault())

    // Touch events
    slide.addEventListener('touchstart', touchStart(index))
    slide.addEventListener('touchend', touchEnd)
    slide.addEventListener('touchmove', touchMove)

    // Mouse events
    slide.addEventListener('mousedown', touchStart(index))
    slide.addEventListener('mouseup', touchEnd)
    slide.addEventListener('mouseleave', touchEnd)
    slide.addEventListener('mousemove', touchMove)

})

// Disable context menu
window.oncontextmenu = function (e) {
    e.preventDefault()
    e.stopPropagation()
    return false
}

function touchStart(index) {
    return function(event) {
        currentIndex = index
        startPos = getPositionX(event)
        animationID = requestAnimationFrame(animation)
        slider.classList.add('grabbing')
        isDragging = true

        // console.log("currentIndex", currentIndex)
        
        // correct currentIndex if user taps the image not in the center
        // this is to avoid that it slides one too much
        const posX = slides[currentIndex].getBoundingClientRect().x
        // console.log("posX", posX, (window.innerWidth*.82))
        if (posX > window.innerWidth * 0.16) {
            currentIndex -= 1
            // console.log('1st', currentIndex)
        }
        if (posX > window.innerWidth * 0.82) {
            currentIndex -= 1
            // console.log('2nd', currentIndex)
        }
        // if (posX < 0) {
        //     currentIndex -= 2
        // } 
        // else {currentIndex -= 1}
        // console.log("currentIndex adjusted", currentIndex)        
    }
}

function touchEnd() {
    isDragging = false
    cancelAnimationFrame(animationID)

    const movedBy = currentTranslate - prevTranslate

    if (movedBy < -100 && currentIndex < slides.length - 2) {
        currentIndex += 1
        // console.log('first')
    }
  
    if (movedBy > 100 && currentIndex > 0) {
        currentIndex -= 1
        // console.log('second')
    }
    else if (movedBy > 100 && currentIndex == 0) {
        currentIndex -= 1
        // console.log('third')
    }
    setPositionByIndex()

    slider.classList.remove('grabbing')
}

function touchMove(event) {
    if(isDragging) {
        const currentPosition = getPositionX(event)
        currentTranslate = prevTranslate + currentPosition - startPos
    }
}

function getPositionX(event) {
    return event.type.includes('mouse') ? event.pageX : event.touches[0].clientX
}

function animation() {
    setSliderPosition()
    if (isDragging) requestAnimationFrame(animation) 
    // creates a loop as long as isDragging is true, each time called resets the slider position
}

function setSliderPosition() {
    slider.style.transform = `translateX(${currentTranslate}px)`
}

function setPositionByIndex() {
    currentTranslate = currentIndex * -((window.innerWidth*0.66))
    prevTranslate = currentTranslate
    setSliderPosition()
}