// Visitor analytics with PostHog (EU), cookie-free.
// - Runs only on the live site, so local testing doesn't count as visits.
// - persistence "memory": no cookies and nothing saved in the browser, so no cookie banner is needed.
// - Requests go through /ingest on this site (a Vercel rewrite to PostHog's EU servers),
//   so the Content-Security-Policy can stay at 'self'.
// The project key below is PostHog's public key: it is meant to be in the page.
(function () {
    var POSTHOG_KEY = "phc_pQ9ymm2SAzZAx5A3LdC7VFaAFPXj8RzxpeivEk4ATTJD";
    var LIVE_HOST = "seun-oriji-portfolio.vercel.app";
    if (location.hostname !== LIVE_HOST || POSTHOG_KEY.indexOf("phc_") !== 0) return;

    // PostHog's standard loader: queues calls until /ingest/static/array.js arrives.
    !function(t,e){var o,n,p,r;e.__SV||(window.posthog=e,e._i=[],e.init=function(i,s,a){function g(t,e){var o=e.split(".");2==o.length&&(t=t[o[0]],e=o[1]),t[e]=function(){t.push([e].concat(Array.prototype.slice.call(arguments,0)))}}(p=t.createElement("script")).type="text/javascript",p.crossOrigin="anonymous",p.async=!0,p.src=s.api_host+"/static/array.js",(r=t.getElementsByTagName("script")[0]).parentNode.insertBefore(p,r);var u=e;for(void 0!==a?u=e[a]=[]:a="posthog",u.people=u.people||[],u.toString=function(t){var e="posthog";return"posthog"!==a&&(e+="."+a),t||(e+=" (stub)"),e},u.people.toString=function(){return u.toString(1)+".people (stub)"},o="init capture register register_once unregister opt_out_capturing has_opted_out_capturing opt_in_capturing reset".split(" "),n=0;n<o.length;n++)g(u,o[n]);e._i.push([i,s,a])},e.__SV=1)}(document,window.posthog||[]);

    window.posthog.init(POSTHOG_KEY, {
        api_host: "/ingest",
        ui_host: "https://eu.posthog.com",
        persistence: "memory",
        person_profiles: "identified_only",
        capture_pageview: true,
        capture_pageleave: true,
        autocapture: true,
        disable_session_recording: true,
        disable_surveys: true,
        advanced_disable_feature_flags: true
    });

    // A few named events, so the important moments are easy to find in PostHog.
    document.addEventListener("click", function (event) {
        var link = event.target.closest("a, .door");
        if (!link) return;
        if (link.classList.contains("door")) {
            window.posthog.capture("door_opened", { door: link.id.replace("door-", "") });
        } else if (link.hasAttribute("download")) {
            window.posthog.capture("cv_downloaded");
        } else if (/vercel\.app|github\.com/.test(link.href) && link.closest(".tile")) {
            var project = link.closest(".tile").querySelector("h3");
            window.posthog.capture("project_link_clicked", {
                project: project ? project.textContent.trim() : "",
                destination: /github\.com/.test(link.href) ? "code" : "live site"
            });
        } else if (link.href.indexOf("mailto:") === 0) {
            window.posthog.capture("email_link_clicked");
        }
    });
})();
