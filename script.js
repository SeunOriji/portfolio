// Seun Oriji portfolio: theme, menu, section highlight, stickers, playground, contact.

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

// ---------- Header border once scrolled ----------
const header = document.querySelector(".site-header");
const onScroll = () => header && header.classList.toggle("is-scrolled", window.scrollY > 8);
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
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
            const current = sections.find((section) => visible.get(section.id));
            navLinks.forEach((link) => {
                if (current && link.getAttribute("href") === `#${current.id}`) link.setAttribute("aria-current", "true");
                else link.removeAttribute("aria-current");
            });
        },
        { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
}

// ---------- Draggable hero stickers ----------
document.querySelectorAll(".sticker").forEach((sticker) => {
    let startX = 0, startY = 0, baseX = 0, baseY = 0, dragging = false;

    sticker.addEventListener("pointerdown", (event) => {
        dragging = true;
        sticker.setPointerCapture(event.pointerId);
        sticker.classList.add("is-dragging");
        startX = event.clientX;
        startY = event.clientY;
        baseX = parseFloat(sticker.style.getPropertyValue("--dx")) || 0;
        baseY = parseFloat(sticker.style.getPropertyValue("--dy")) || 0;
        sticker.style.animation = "none"; // stop the entrance pop from fighting the drag
    });

    sticker.addEventListener("pointermove", (event) => {
        if (!dragging) return;
        sticker.style.setProperty("--dx", `${baseX + event.clientX - startX}px`);
        sticker.style.setProperty("--dy", `${baseY + event.clientY - startY}px`);
    });

    const stop = () => {
        dragging = false;
        sticker.classList.remove("is-dragging");
    };
    sticker.addEventListener("pointerup", stop);
    sticker.addEventListener("pointercancel", stop);

    // Double-click puts a sticker back where it started.
    sticker.addEventListener("dblclick", () => {
        sticker.style.setProperty("--dx", "0px");
        sticker.style.setProperty("--dy", "0px");
    });
});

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
    tuner.setAttribute("data-accent", "cobalt");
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
