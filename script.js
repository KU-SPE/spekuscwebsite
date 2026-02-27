const textEl = document.getElementById('text')
const text = 'Society of Petroleum Engineers'
const announcements = document.querySelectorAll('.announcement')
let currentAnnouncement = 0

let idx = 0
let done = false

writeText()

function writeText() {
    if (done) return        // stop completely once finished — no further calls

    idx++
    textEl.innerText = text.slice(0, idx)

    if (idx === text.length) {
        done = true         // reached the end — set flag and stop
        return
    }

    setTimeout(writeText, 100)
}

function rotateAnnouncement() {
    // Remove active from current
    announcements[currentAnnouncement].classList.remove('active')

    // Move to next, loop back to 0 at the end
    currentAnnouncement = (currentAnnouncement + 1) % announcements.length

    // Add active to next
    announcements[currentAnnouncement].classList.add('active')
}

// Rotate every 4 seconds
setInterval(rotateAnnouncement, 4000)

// ─── WORD OF THE DAY ───
const words = [
    {
        word: 'Porosity',
        pronunciation: '/pɒˈrɒsɪti/',
        category: 'Noun — Reservoir Engineering',
        definition: 'The ratio of void space to the total volume of a rock, expressed as a percentage. A key parameter in determining a reservoir\'s capacity to store hydrocarbons.'
    },
    {
        word: 'Permeability',
        pronunciation: '/ˌpɜːmɪəˈbɪlɪti/',
        category: 'Noun — Reservoir Engineering',
        definition: 'The measure of a rock\'s ability to transmit fluids through its pore spaces. High permeability means fluids flow easily; low permeability restricts flow.'
    },
    {
        word: 'Viscosity',
        pronunciation: '/vɪˈskɒsɪti/',
        category: 'Noun — Fluid Mechanics',
        definition: 'A measure of a fluid\'s resistance to flow. High viscosity fluids like heavy crude oil flow slowly; low viscosity fluids like natural gas flow easily.'
    },
    {
        word: 'Hydrostatic Pressure',
        pronunciation: '/ˌhaɪdrəˈstætɪk ˈprɛʃə/',
        category: 'Noun — Drilling Engineering',
        definition: 'The pressure exerted by a static column of fluid due to gravity. Critical in well control — it must balance formation pressure to prevent blowouts.'
    },
    {
        word: 'Wellbore',
        pronunciation: '/ˈwɛlbɔː/',
        category: 'Noun — Drilling Engineering',
        definition: 'The drilled hole that forms a well, from the surface down to the target formation. Can be vertical, directional, or horizontal depending on the reservoir geometry.'
    },
    {
        word: 'Enhanced Oil Recovery',
        pronunciation: '/ɪnˈhɑːnst ɔɪl rɪˈkʌvəri/',
        category: 'Noun — Production Engineering',
        definition: 'Techniques used to extract oil beyond what primary and secondary recovery methods can achieve. Includes thermal, gas injection, and chemical flooding methods.'
    },
    {
        word: 'Stratigraphic Trap',
        pronunciation: '/ˌstrætɪˈɡræfɪk træp/',
        category: 'Noun — Geology',
        definition: 'A hydrocarbon trap formed by variations in rock type or porosity rather than structural deformation. Common in ancient river delta and reef deposits.'
    },
    {
        word: 'Christmas Tree',
        pronunciation: '/ˈkrɪsməs triː/',
        category: 'Noun — Production Engineering',
        definition: 'The assembly of valves, spools and fittings at the top of a completed well used to control production flow, not to be confused with a festive decoration.'
    },
    {
        word: 'Mud Weight',
        pronunciation: '/mʌd weɪt/',
        category: 'Noun — Drilling Engineering',
        definition: 'The density of drilling fluid, measured in pounds per gallon or kilograms per litre. Controls formation pressure and prevents wellbore collapse during drilling.'
    },
    {
        word: 'Gas Cap',
        pronunciation: '/ɡæs kæp/',
        category: 'Noun — Reservoir Engineering',
        definition: 'A free gas zone that forms above the oil zone in a reservoir when gas comes out of solution. Expands as reservoir pressure drops, helping to drive oil production.'
    },
    {
        word: 'Completion',
        pronunciation: '/kəmˈpliːʃən/',
        category: 'Noun — Production Engineering',
        definition: 'The process of making a drilled well ready for production. Involves casing, cementing, perforating and installing downhole equipment to allow hydrocarbons to flow.'
    },
    {
        word: 'Anticline',
        pronunciation: '/ˈæntɪklaɪn/',
        category: 'Noun — Geology',
        definition: 'An arch-shaped fold in rock layers where the oldest rocks are at the core. One of the most common structural traps for oil and gas accumulations.'
    }
]

// Pick word based on the current day — same word all day, changes at midnight
const dayIndex = Math.floor(Date.now() / 86400000) % words.length
const todaysWord = words[dayIndex]

// Inject into the DOM
document.getElementById('wotd-word').innerText = todaysWord.word
document.getElementById('wotd-pronunciation').innerText = todaysWord.pronunciation
document.getElementById('wotd-category').innerText = todaysWord.category
document.getElementById('wotd-definition').innerText = todaysWord.definition

// ─── NAV BAR ───
const navBar = document.getElementById('nav-bar')
const navOverlay = document.getElementById('nav-overlay')
const navClose = document.getElementById('nav-close')
const hamburger = document.querySelector('.fa-bars')
const navItems = document.querySelectorAll('.nav-item')
const sections = document.querySelectorAll('section[id], div[id]')

// ── Open nav
function openNav() {
    navBar.classList.add('open')
    navOverlay.classList.add('active')
    document.body.style.overflow = 'hidden'   // prevent page scroll when nav is open
}

// ── Close nav
function closeNav() {
    navBar.classList.remove('open')
    navOverlay.classList.remove('active')
    document.body.style.overflow = ''         // restore page scroll
}

// ── Hamburger click
hamburger.addEventListener('click', openNav)

// ── Close button inside nav
navClose.addEventListener('click', closeNav)

// ── Clicking overlay closes nav
navOverlay.addEventListener('click', closeNav)

// ── Clicking a nav link closes nav on mobile
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        if (window.innerWidth <= 768) closeNav()
    })
})

// ─── DROPDOWN TOGGLE ───
document.querySelectorAll('.has-dropdown').forEach(item => {
    item.querySelector('.nav-link').addEventListener('click', function(e) {
        e.preventDefault()                    // stop the href from firing
        const isOpen = item.classList.contains('open')

        // Close all open dropdowns first
        document.querySelectorAll('.has-dropdown.open').forEach(openItem => {
            openItem.classList.remove('open')
            openItem.querySelector('.dropdown').classList.remove('open')
        })

        // If it wasn't open, open it
        if (!isOpen) {
            item.classList.add('open')
            item.querySelector('.dropdown').classList.add('open')
        }
    })
})

// ─── ACTIVE LINK ON SCROLL ───
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.4             // section must be 40% visible to be considered active
}

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Remove active from all items
            navItems.forEach(item => item.classList.remove('active'))

            // Find matching nav item and mark it active
            const id = entry.target.getAttribute('id')
            const matchingLink = document.querySelector(`.nav-link[href="#${id}"]`)
            if (matchingLink) {
                matchingLink.closest('.nav-item').classList.add('active')
            }
        }
    })
}, observerOptions)

// Observe all sections
sections.forEach(section => observer.observe(section))

// ─── CIRCULAR IMAGE CAROUSEL ───
const imageTrack = document.getElementById('image-track')
const imageSlides = document.querySelectorAll('.image-slide')
const slideWidth = 340
let currentImage = 0
let imageCarouselInterval

function goToImage(index) {
    // When we reach the last slide, snap back to first
    if (index >= imageSlides.length) {
        // First: slide to a cloned last position (already at end)
        currentImage = 0
        imageTrack.style.transform = `translateX(0px)`
        return
    }

    currentImage = index
    imageTrack.style.transform = `translateX(-${slideWidth * currentImage}px)`
}

function nextImage() {
    const next = currentImage + 1

    if (next >= imageSlides.length) {
        // Reached end — smoothly slide to last, then snap back to start
        goToImage(imageSlides.length - 1)

        // After transition completes (0.8s), silently snap to first
        setTimeout(() => {
            imageTrack.style.transition = 'none'          // disable transition temporarily
            imageTrack.style.transform = 'translateX(0px)' // snap to start invisibly
            currentImage = 0

            // Re-enable transition after snap
            setTimeout(() => {
                imageTrack.style.transition = 'transform 0.8s cubic-bezier(0.77, 0, 0.175, 1)'
            }, 50)
        }, 800)  // matches the 0.8s CSS transition duration
        return
    }

    goToImage(next)
}

function startImageCarousel() {
    imageCarouselInterval = setInterval(nextImage, 8000)  // every 8 seconds
}

// Start on page load
startImageCarousel()

// ─── COUNTER ANIMATION ───

function easeOutQuad(t) {
    return t * (2 - t)
}
// t is a value between 0 and 1 representing progress
// At t=0 (start): returns 0
// At t=0.5 (halfway): returns 0.75 (moves fast early)
// At t=1 (end): returns 1
// This makes the counter rush up quickly then slow near the target

function animateCounter(element) {
    const target = parseInt(element.dataset.target)   // read target from data attribute
    const suffix = element.dataset.suffix             // read suffix from data attribute
    const duration = 2000                             // animation runs for 2 seconds
    const startTime = performance.now()               // precise timestamp at start

    function tick(currentTime) {
        const elapsed = currentTime - startTime       // how many ms have passed
        const rawProgress = elapsed / duration        // 0 to 1 linear progress
        const easedProgress = easeOutQuad(Math.min(rawProgress, 1))  
        // Math.min caps progress at 1 so it never overshoots

        const currentValue = Math.floor(easedProgress * target)
        // floor so we always show whole numbers, never decimals

        element.innerText = currentValue + suffix     // update the visible number

        if (rawProgress < 1) {
            requestAnimationFrame(tick)               // keep going until duration is reached
        } else {
            element.innerText = target + suffix       // snap to exact target at the end
        }
    }

    requestAnimationFrame(tick)                       // kick off the animation loop
}

// ─── INTERSECTION OBSERVER — only animate when visible ───
const statsBar = document.querySelector('.stats-bar')
const statNumbers = document.querySelectorAll('.stat-number')

const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            // Stats bar is visible — animate all counters
            statNumbers.forEach(number => animateCounter(number))

            // Disconnect after first trigger — never replays
            statsObserver.disconnect()
        }
    })
}, {
    threshold: 0.5    // stats bar must be 50% visible before triggering
})

statsObserver.observe(statsBar)

// ─── RESPONSIVE SLIDE WIDTH ───
function getSlideWidth() {
    if (window.innerWidth <= 768) {
        return window.innerWidth    /* 100% of screen width in pixels */
    }
    return 340
}

function nextImage() {
    const slideWidth = getSlideWidth()    // get correct width for current screen size
    const next = currentImage + 1

    if (next >= imageSlides.length) {
        goToImage(imageSlides.length - 1, slideWidth)
        setTimeout(() => {
            imageTrack.style.transition = 'none'
            imageTrack.style.transform = 'translateX(0px)'
            currentImage = 0
            setTimeout(() => {
                imageTrack.style.transition = 'transform 0.8s cubic-bezier(0.77, 0, 0.175, 1)'
            }, 50)
        }, 800)
        return
    }

    goToImage(next, slideWidth)
}

function goToImage(index, slideWidth) {
    slideWidth = slideWidth || getSlideWidth()
    currentImage = index
    imageTrack.style.transform = `translateX(-${slideWidth * currentImage}px)`
}