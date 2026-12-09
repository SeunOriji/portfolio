// Seun Oriji portfolio: menu, current-section highlight, copy email, contact form.

const CONTACT_EMAIL = "seunoriji66@gmail.com";

// ---------- Mobile menu ----------
const menuToggle = document.querySelector(".menu-toggle");
const siteNav = document.querySelector("#site-nav");

function setMenu(open) {
    menuToggle.setAttribute("aria-expanded", String(open));
    siteNav.classList.toggle("is-open", open);
}

if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", () => {
        setMenu(menuToggle.getAttribute("aria-expanded") !== "true");
    });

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
        if (siteNav.classList.contains("is-open") && !event.target.closest(".site-header")) {
            setMenu(false);
        }
    });
}

// ---------- Highlight the section in view ----------
const navLinks = [...document.querySelectorAll(".site-nav a[href^='#']")];
const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

if ("IntersectionObserver" in window && sections.length) {
    const visible = new Map();
    const observer = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => visible.set(entry.target.id, entry.isIntersecting));
            const current = sections.find((section) => visible.get(section.id));
            navLinks.forEach((link) => {
                const isCurrent = current && link.getAttribute("href") === `#${current.id}`;
                if (isCurrent) link.setAttribute("aria-current", "true");
                else link.removeAttribute("aria-current");
            });
        },
        { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((section) => observer.observe(section));
}

// ---------- Copy email ----------
document.querySelectorAll(".copy-btn").forEach((button) => {
    const status = button.parentElement.querySelector(".copy-status");
    button.addEventListener("click", async () => {
        const text = button.dataset.copy;
        let copied = false;
        try {
            await navigator.clipboard.writeText(text);
            copied = true;
        } catch {
            // Fallback for browsers that block the clipboard API (e.g. pages opened from file://).
            const field = document.createElement("textarea");
            field.value = text;
            field.setAttribute("readonly", "");
            field.style.position = "fixed";
            field.style.opacity = "0";
            document.body.appendChild(field);
            field.select();
            copied = document.execCommand("copy");
            field.remove();
        }
        if (status) {
            status.textContent = copied ? "Copied" : "Copy failed: select the address instead";
            clearTimeout(button._timer);
            button._timer = setTimeout(() => (status.textContent = ""), 2500);
        }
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
