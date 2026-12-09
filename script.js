// Seun Oriji portfolio: theme, menu, section highlight, playground, contact.

const CONTACT_EMAIL = "seunoriji66@gmail.com";
const root = document.documentElement;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Clipboard helper ----------
async function copyText(text) {
    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch {
        // Fallback for browsers that block the clipboard API (e.g. pages opened from file://).
        const field = document.createElement("textarea");
        field.value = text;
        field.setAttribute("readonly", "");
        field.style.position = "fixed";
        field.style.opacity = "0";
        document.body.appendChild(field);
        field.select();
        const ok = document.execCommand("copy");
        field.remove();
        return ok;
    }
}

function flash(el, message, ms = 2500) {
    if (!el) return;
    el.textContent = message;
    clearTimeout(el._timer);
    el._timer = setTimeout(() => (el.textContent = ""), ms);
}

// ---------- Theme toggle ----------
const themeToggle = document.querySelector(".theme-toggle");

function applyTheme(theme, save) {
    root.setAttribute("data-theme", theme);
    if (themeToggle) themeToggle.setAttribute("aria-pressed", String(theme === "dark"));
    if (save) {
        try { localStorage.setItem("theme", theme); } catch {}
    }
}

if (themeToggle) {
    applyTheme(root.getAttribute("data-theme") || "light", false);
    themeToggle.addEventListener("click", () => {
        applyTheme(root.getAttribute("data-theme") === "dark" ? "light" : "dark", true);
    });
}

// ---------- Header: border once scrolled, dark while over the dark stage ----------
const header = document.querySelector(".site-header");
let headerFrame = 0;
const onScroll = () => {
    if (!header || headerFrame) return;
    headerFrame = requestAnimationFrame(() => {
        headerFrame = 0;
        header.classList.toggle("is-scrolled", window.scrollY > 8);
        const below = document.elementFromPoint(window.innerWidth / 2, header.offsetHeight + 2);
        header.classList.toggle("on-stage", Boolean(below && below.closest(".stage")));
    });
};
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// ---------- Mobile menu ----------
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

function setMenu(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    siteNav.classList.toggle("is-open", open);
}

if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => setMenu(menuToggle.getAttribute("aria-expanded") !== "true"));
    siteNav.addEventListener("click", (event) => {
        if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
            setMenu(false);
            menuToggle.focus();
        }
    });
    document.addEventListener("click", (event) => {
        if (siteNav.classList.contains("is-open") && !event.target.closest(".site-header")) setMenu(false);
    });
}

// ---------- Highlight the section in view ----------
const navLinks = [...document.querySelectorAll(".site-nav a[href^='#']")];
const sections = navLinks.map((link) => document.querySelector(link.getAttribute("href"))).filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
    const visible = new Map();
    const watched = [document.querySelector("#intro"), ...sections].filter(Boolean);
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
            // The hero is watched too, so nothing is highlighted while you're on the intro.
            const current = watched.find((section) => visible.get(section.id));
            navLinks.forEach((link) => {
                if (current && link.getAttribute("href") === `#${current.id}`) link.setAttribute("aria-current", "true");
                else link.removeAttribute("aria-current");
            });
        },
        { rootMargin: "-45% 0px -50% 0px" }
    );
    watched.forEach((section) => observer.observe(section));
}

// ---------- Hero: flip through job titles ----------
const roles = [...document.querySelectorAll("#role-flip .role")];
if (roles.length > 1 && !reduceMotion) {
    let current = 0;
    setInterval(() => {
        if (document.hidden) return;
        const leaving = roles[current];
        current = (current + 1) % roles.length;
        leaving.classList.remove("is-active");
        leaving.classList.add("is-leaving");
        roles[current].classList.add("is-active");
        setTimeout(() => leaving.classList.remove("is-leaving"), 550);
    }, 2600);
}

// ---------- What I do: doors work as tabs ----------
const doors = [...document.querySelectorAll(".door[role='tab']")];

function openDoor(door, focus) {
    doors.forEach((other) => {
        const selected = other === door;
        other.setAttribute("aria-selected", String(selected));
        other.tabIndex = selected ? 0 : -1;
        document.getElementById(other.getAttribute("aria-controls")).hidden = !selected;
    });
    if (focus) door.focus();
}

doors.forEach((door, index) => {
    door.addEventListener("click", () => openDoor(door, false));
    door.addEventListener("keydown", (event) => {
        const moves = { ArrowRight: index + 1, ArrowLeft: index - 1, Home: 0, End: doors.length - 1 };
        if (!(event.key in moves)) return;
        event.preventDefault();
        openDoor(doors[(moves[event.key] + doors.length) % doors.length], true);
    });
});

// ---------- Journey: the year follows the chapter in view ----------
const dial = document.querySelector("#year-dial");
const chapters = [...document.querySelectorAll(".chapter[data-year]")];

if (dial && chapters.length) {
    let shown = Number(chapters[0].dataset.year);
    let frame = 0;

    const showYear = (target) => {
        cancelAnimationFrame(frame);
        if (reduceMotion) {
            shown = target;
            dial.textContent = String(target);
            return;
        }
        const from = shown;
        const start = performance.now();
        const step = (now) => {
            const t = Math.min((now - start) / 600, 1);
            shown = Math.round(from + (target - from) * (1 - Math.pow(1 - t, 3)));
            dial.textContent = String(shown);
            if (t < 1) frame = requestAnimationFrame(step);
        };
        frame = requestAnimationFrame(step);
    };

    // The active chapter is the last one whose top has passed the middle of the screen.
    let active = null;
    let chapterFrame = 0;
    const update = () => {
        chapterFrame = 0;
        const line = window.innerHeight * 0.55;
        const chapter = chapters.filter((c) => c.getBoundingClientRect().top < line).pop() || chapters[0];
        if (chapter === active) return;
        active = chapter;
        chapters.forEach((other) => other.classList.toggle("is-active", other === chapter));
        showYear(Number(chapter.dataset.year));
    };
    const queue = () => { if (!chapterFrame) chapterFrame = requestAnimationFrame(update); };
    window.addEventListener("scroll", queue, { passive: true });
    window.addEventListener("resize", queue);
    update();
}

// ---------- Noise canceller tile ----------
const noiseSwitch = document.querySelector("#noise-switch");
if (noiseSwitch) {
    const tile = noiseSwitch.closest(".tile-noise");
    noiseSwitch.addEventListener("change", () => tile.classList.toggle("is-clean", noiseSwitch.checked));
}

// ---------- Playground: card tuner ----------
const tuner = document.querySelector("#tuner-preview");
const radius = document.querySelector("#radius-range");
const radiusOut = document.querySelector("#radius-out");

if (tuner && radius) {
    const setRadius = () => {
        tuner.style.setProperty("--r", `${radius.value}px`);
        radiusOut.textContent = `${radius.value}px`;
    };
    radius.addEventListener("input", setRadius);
    setRadius();

    document.querySelectorAll("input[name='accent']").forEach((input) => {
        input.addEventListener("change", () => tuner.setAttribute("data-accent", input.value));
    });
    tuner.setAttribute("data-accent", "teal");
}

// ---------- Playground: save button ----------
const saveBtn = document.querySelector("#save-btn");
const saveStatus = document.querySelector("#save-status");

if (saveBtn) {
    const label = saveBtn.querySelector(".save-label");
    saveBtn.addEventListener("click", () => {
        if (saveBtn.classList.contains("is-loading")) return;
        saveBtn.classList.remove("is-done");
        saveBtn.classList.add("is-loading");
        saveBtn.setAttribute("aria-busy", "true");
        label.textContent = "Saving";
        setTimeout(() => {
            saveBtn.classList.remove("is-loading");
            saveBtn.classList.add("is-done");
            saveBtn.removeAttribute("aria-busy");
            label.textContent = "Saved";
            flash(saveStatus, "Changes saved.");
            setTimeout(() => {
                saveBtn.classList.remove("is-done");
                label.textContent = "Save changes";
            }, 2200);
        }, 1300);
    });
}

// ---------- Playground: like button ----------
const likeBtn = document.querySelector("#like-btn");
const likeCount = document.querySelector("#like-count");

if (likeBtn) {
    likeBtn.addEventListener("click", () => {
        const liked = likeBtn.getAttribute("aria-pressed") !== "true";
        likeBtn.setAttribute("aria-pressed", String(liked));
        likeCount.textContent = String(Number(likeCount.textContent) + (liked ? 1 : -1));
        if (liked && !reduceMotion) {
            likeBtn.classList.remove("is-bursting");
            void likeBtn.offsetWidth; // restart the animation
            likeBtn.classList.add("is-bursting");
        }
    });
}

// ---------- Playground: colour tokens ----------
const tokenStatus = document.querySelector("#token-status");
document.querySelectorAll(".token").forEach((token) => {
    token.addEventListener("click", async () => {
        const ok = await copyText(token.dataset.hex);
        flash(tokenStatus, ok ? `Copied ${token.dataset.name} ${token.dataset.hex}` : "Copy failed: select the code instead");
    });
});

// ---------- Copy email ----------
document.querySelectorAll(".copy-btn").forEach((button) => {
    const status = button.parentElement.querySelector(".copy-status");
    button.addEventListener("click", async () => {
        const ok = await copyText(button.dataset.copy);
        flash(status, ok ? "Copied" : "Copy failed: select the address instead");
    });
});

// ---------- Contact form: validate, then open the visitor's email app ----------
const form = document.querySelector("#contact-form");

if (form) {
    const fields = {
        name: { input: form.querySelector("#cf-name"), message: "Enter your name." },
        email: { input: form.querySelector("#cf-email"), message: "Enter an email address like name@example.com." },
        message: { input: form.querySelector("#cf-message"), message: "Write a message before sending." },
    };
    const note = form.querySelector("#form-note");

    function check(field) {
        const { input, message } = field;
        const error = form.querySelector(`#${input.id}-error`);
        const value = input.value.trim();
        const ok = value !== "" && (input.type !== "email" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value));
        input.setAttribute("aria-invalid", String(!ok));
        if (ok) input.removeAttribute("aria-describedby");
        else input.setAttribute("aria-describedby", error.id);
        error.textContent = ok ? "" : message;
        return ok;
    }

    Object.values(fields).forEach((field) => {
        field.input.addEventListener("blur", () => {
            if (field.input.value.trim() !== "") check(field);
        });
        field.input.addEventListener("input", () => {
            if (field.input.getAttribute("aria-invalid") === "true") check(field);
        });
    });

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        const results = Object.values(fields).map(check);
        if (results.includes(false)) {
            Object.values(fields).find((field) => field.input.getAttribute("aria-invalid") === "true").input.focus();
            return;
        }

        const name = fields.name.input.value.trim();
        const email = fields.email.input.value.trim();
        const message = fields.message.input.value.trim();
        const subject = `Portfolio enquiry from ${name}`;
        const body = `${message}\n\n${name}\n${email}`;

        window.location.href =
            `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

        note.textContent =
            `Your email app should now be open with the message ready. If nothing opened, email ${CONTACT_EMAIL} directly.`;
    });
}

// ---------- Footer year ----------
const year = document.querySelector("#year");
if (year) year.textContent = new Date().getFullYear();
