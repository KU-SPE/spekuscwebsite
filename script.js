document.addEventListener('DOMContentLoaded', () => {

    // ─── PAGE LOADER ───
    const pageLoader = document.getElementById('page-loader')
    const loaderBarFill = document.querySelector('.loader-bar-fill')

    function hideLoader() {
        if (!pageLoader) return
        setTimeout(() => {
            pageLoader.classList.add('hidden')
            setTimeout(() => {
                if (pageLoader && pageLoader.parentNode) pageLoader.remove()
            }, 600)
        }, 300)
    }

    if (pageLoader && loaderBarFill) {
        let loadProgress = 0
        const progressInterval = setInterval(() => {
            loadProgress += 2.5
            loaderBarFill.style.width = `${Math.min(loadProgress, 100)}%`
            if (loadProgress >= 100) {
                clearInterval(progressInterval)
                hideLoader()
            }
        }, 50)

        // Safety net — hide after 5 seconds no matter what
        setTimeout(() => {
            clearInterval(progressInterval)
            hideLoader()
        }, 5000)
    }

    // ─── TYPEWRITER ───
    const textEl = document.getElementById('text')
    const text = 'Society of Petroleum Engineers'
    let idx = 0
    let done = false

    function writeText() {
        if (done) return
        idx++
        textEl.innerText = text.slice(0, idx)
        if (idx === text.length) {
            done = true
            return
        }
        setTimeout(writeText, 100)
    }

    if (textEl) writeText()

    // ─── ANNOUNCEMENT ROTATOR ───
    const announcements = document.querySelectorAll('.announcement')
    let currentAnnouncement = 0

    if (announcements.length) {
        setInterval(() => {
            announcements[currentAnnouncement].classList.remove('active')
            currentAnnouncement = (currentAnnouncement + 1) % announcements.length
            announcements[currentAnnouncement].classList.add('active')
        }, 4000)
    }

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

    const dayIndex = Math.floor(Date.now() / 86400000) % words.length
    const todaysWord = words[dayIndex]

    const wotdWord = document.getElementById('wotd-word')
    const wotdPronunciation = document.getElementById('wotd-pronunciation')
    const wotdCategory = document.getElementById('wotd-category')
    const wotdDefinition = document.getElementById('wotd-definition')

    if (wotdWord) wotdWord.innerText = todaysWord.word
    if (wotdPronunciation) wotdPronunciation.innerText = todaysWord.pronunciation
    if (wotdCategory) wotdCategory.innerText = todaysWord.category
    if (wotdDefinition) wotdDefinition.innerText = todaysWord.definition

    // ─── IMAGE CAROUSEL ───
    const imageTrack = document.getElementById('image-track')
    const imageSlides = document.querySelectorAll('.image-slide')
    let currentImage = 0

    function getSlideWidth() {
        return window.innerWidth <= 768 ? window.innerWidth : 340
    }

    function goToImage(index) {
        currentImage = index
        imageTrack.style.transform = `translateX(-${getSlideWidth() * currentImage}px)`
    }

    function nextImage() {
        const next = currentImage + 1
        if (next >= imageSlides.length) {
            // Slide to last frame
            goToImage(imageSlides.length - 1)
            // Then silently snap back to first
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
        goToImage(next)
    }

    if (imageTrack && imageSlides.length) {
        setInterval(nextImage, 8000)

        window.addEventListener('resize', () => {
            imageTrack.style.transition = 'none'
            imageTrack.style.transform = `translateX(-${getSlideWidth() * currentImage}px)`
        })
    }

    // ─── COUNTER ANIMATION ───
    function easeOutQuad(t) {
        return t * (2 - t)
    }

    function animateCounter(element) {
        const target = parseInt(element.dataset.target)
        const suffix = element.dataset.suffix
        const duration = 2000
        const startTime = performance.now()

        function tick(currentTime) {
            const elapsed = currentTime - startTime
            const rawProgress = elapsed / duration
            const easedProgress = easeOutQuad(Math.min(rawProgress, 1))
            const currentValue = Math.floor(easedProgress * target)
            element.innerText = currentValue + suffix
            if (rawProgress < 1) {
                requestAnimationFrame(tick)
            } else {
                element.innerText = target + suffix
            }
        }

        requestAnimationFrame(tick)
    }

    const statsBar = document.querySelector('.stats-bar')
    const statNumbers = document.querySelectorAll('.stat-number')

    if (statsBar && statNumbers.length) {
        const statsObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    statNumbers.forEach(number => animateCounter(number))
                    statsObserver.disconnect()
                }
            })
        }, { threshold: 0.5 })

        statsObserver.observe(statsBar)
    }

    // ─── NAV BAR ───
    const navBar = document.getElementById('nav-bar')
    const navOverlay = document.getElementById('nav-overlay')
    const navClose = document.getElementById('nav-close')
    const hamburger = document.querySelector('.fa-bars')
    const navItems = document.querySelectorAll('.nav-item')
    const sections = document.querySelectorAll('section[id], div[id]')

    function openNav() {
        if (navBar) navBar.classList.add('open')
        if (navOverlay) navOverlay.classList.add('active')
        document.body.style.overflow = 'hidden'
    }

    function closeNav() {
        if (navBar) navBar.classList.remove('open')
        if (navOverlay) navOverlay.classList.remove('active')
        document.body.style.overflow = ''
    }

    if (hamburger) hamburger.addEventListener('click', openNav)
    if (navClose) navClose.addEventListener('click', closeNav)
    if (navOverlay) navOverlay.addEventListener('click', closeNav)

    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (window.innerWidth <= 768) closeNav()
        })
    })

    // ─── DROPDOWN ───
    document.querySelectorAll('.has-dropdown').forEach(item => {
        const link = item.querySelector('.nav-link')
        if (link) {
            link.addEventListener('click', function(e) {
                e.preventDefault()
                const isOpen = item.classList.contains('open')
                document.querySelectorAll('.has-dropdown.open').forEach(openItem => {
                    openItem.classList.remove('open')
                    const openDropdown = openItem.querySelector('.dropdown')
                    if (openDropdown) openDropdown.classList.remove('open')
                })
                if (!isOpen) {
                    item.classList.add('open')
                    const dropdown = item.querySelector('.dropdown')
                    if (dropdown) dropdown.classList.add('open')
                }
            })
        }
    })

    // ─── ACTIVE NAV ON SCROLL ───
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navItems.forEach(item => item.classList.remove('active'))
                const id = entry.target.getAttribute('id')
                const matchingLink = document.querySelector(`.nav-link[href="#${id}"]`)
                if (matchingLink) {
                    matchingLink.closest('.nav-item').classList.add('active')
                }
            }
        })
    }, { root: null, rootMargin: '0px', threshold: 0.4 })

    sections.forEach(section => observer.observe(section))

    // ─── SCROLL TO TOP BUTTON ───
    const scrollTopBtn = document.getElementById('scroll-top-btn')

    if (scrollTopBtn) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 300) {
                scrollTopBtn.classList.add('visible')
            } else {
                scrollTopBtn.classList.remove('visible')
            }
        })

        scrollTopBtn.addEventListener('click', () => {
            window.scrollTo({ top: 0, behavior: 'smooth' })
        })
    }

})