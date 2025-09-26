;(function () {
  const track = document.getElementById('track')
  if (!track) return

  const prevBtn = document.getElementById('prev')
  const nextBtn = document.getElementById('next')
  const slides = Array.from(track.children)
  const total = slides.length

  let index = 0

  function getSlideWidth() {
    const first = track.children[0]
    if (!first) return 0
    const rect = first.getBoundingClientRect()
  
    const next = track.children[1]
    if (!next) return rect.width
    const gap = next.getBoundingClientRect().left - rect.right
    return rect.width + (gap > 0 ? gap : 0)
  }

  function update(animate = true) {
    const slideWidth = getSlideWidth()
    if (animate) {
      track.style.transition = 'transform 0.5s ease'
    }
    track.style.transform = `translateX(${-index * slideWidth}px)`
  }

  function next() {
    index++
    update(true)
    if (index >= total - 2) {
      setTimeout(() => {
        track.style.transition = 'none'
        index = 0
        update(false)
      }, 500)
    }
  }

  function prev() {
    if (index <= 0) {
      track.style.transition = 'none'
      index = Math.max(0, total - 3)
      update(false)
      setTimeout(() => {
        index = Math.max(0, total - 3)
        update(true)
      }, 10)
      return
    }
    index--
    update(true)
  }

  nextBtn && nextBtn.addEventListener('click', next)
  prevBtn && prevBtn.addEventListener('click', prev)


  window.addEventListener('resize', () => {
    track.style.transition = 'none'
    update(false)
  })

 
  update(false)
})()


