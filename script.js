
/* =====================================
   1. GET HTML ELEMENTS
===================================== */

const navbar = document.getElementById("navbar");

const navLinks = document.querySelectorAll(".nav-link");

const navLinksContainer = document.getElementById("navLinks");

const navIndicator = document.getElementById("navIndicator");

const menuToggle = document.getElementById("menuToggle");

const sections = document.querySelectorAll(".section");


/* =====================================
   2. MOVE THE UNDERLINE
===================================== */

function moveIndicator(activeLink) {

    // Do not show underline on mobile
    if (window.innerWidth <= 650) {
        return;
    }

    // Get link position and width
    const linkPosition = activeLink.offsetLeft;

    const linkWidth = activeLink.offsetWidth;

    // Move underline to active link
    navIndicator.style.transform =
        `translateX(${linkPosition}px)`;

    // Match underline width with link width
    navIndicator.style.width = `${linkWidth}px`;
}


/* =====================================
   3. CHANGE ACTIVE NAVIGATION LINK
===================================== */

function setActiveLink(sectionId) {

    navLinks.forEach(link => {

        const isActive =
            link.getAttribute("href") === `#${sectionId}`;

        link.classList.toggle("active", isActive);

        // Update underline
        if (isActive) {
            moveIndicator(link);
        }

    });

    // Update URL without jumping or adding history
    if (window.location.hash !== `#${sectionId}`) {

        history.replaceState(
            null,
            "",
            `#${sectionId}`
        );

    }

}


/* =====================================
   4. INTERSECTION OBSERVER
===================================== */

const observerOptions = {

    root: null,

    // Observe a horizontal area in the viewport
    rootMargin: "-20% 0px -60% 0px",

    threshold: 0

};


// Create observer
const sectionObserver = new IntersectionObserver(
    (entries) => {

        // Find sections currently intersecting
        const visibleSections = entries.filter(
            entry => entry.isIntersecting
        );

        if (visibleSections.length > 0) {

            // Choose the section closest to the top
            const currentSection = visibleSections.reduce(
                (closest, current) => {

                    return current.boundingClientRect.top <
                           closest.boundingClientRect.top
                        ? current
                        : closest;

                }
            );

            // Update active navigation
            setActiveLink(currentSection.target.id);

        }

    },

    observerOptions
);


// Observe all six sections
sections.forEach(section => {

    sectionObserver.observe(section);

});


/* =====================================
   5. NAVBAR SHADOW
===================================== */

// Separate observer for Home section
const homeObserver = new IntersectionObserver(

    (entries) => {

        entries.forEach(entry => {

            // Add shadow after leaving Home
            navbar.classList.toggle(
                "scrolled",
                !entry.isIntersecting
            );

        });

    },

    {
        threshold: 0
    }

);


homeObserver.observe(document.getElementById("home"));


/* =====================================
   6. MOBILE MENU TOGGLE
===================================== */

menuToggle.addEventListener("click", () => {

    const isOpen = navLinksContainer.classList.toggle("open");

    menuToggle.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

    menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation menu" : "Open navigation menu"
    );

});


/* =====================================
   7. CLOSE MENU AFTER CLICKING LINK
===================================== */

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navLinksContainer.classList.remove("open");

        menuToggle.classList.remove("open");

        menuToggle.setAttribute("aria-expanded", "false");

        menuToggle.setAttribute(
            "aria-label",
            "Open navigation menu"
        );

    });

});


/* =====================================
   8. UPDATE UNDERLINE ON RESIZE
===================================== */

window.addEventListener("resize", () => {

    const activeLink = document.querySelector(
        ".nav-link.active"
    );

    if (activeLink) {
        moveIndicator(activeLink);
    }

});


/* =====================================
   9. INITIAL ACTIVE LINK
===================================== */

const initialSection =
    window.location.hash.substring(1);

const validInitialSection = Array.from(sections).some(
    section => section.id === initialSection
);

if (validInitialSection) {

    setActiveLink(initialSection);

} else {

    setActiveLink("home");

}
