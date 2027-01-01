// The language travels in links. No cookie, local identifier or third-party call.
const requested = new URLSearchParams(location.search).get("lang");
const locale = ["tr", "en"].includes(requested) ? requested :
    navigator.language.toLowerCase().startsWith("tr") ? "tr" : "en";
document.documentElement.lang = locale;
document.title = document.querySelector("title").dataset[locale];
document.addEventListener("DOMContentLoaded", () => {
    for (const link of document.querySelectorAll("a[data-page]")) {
        const dest = new URL(link.href);
        dest.searchParams.set("lang", locale);
        link.href = dest.href;
    }
    for (const button of document.querySelectorAll("[data-swap]")) {
        button.href = "?lang=" + (locale === "en" ? "tr" : "en");
    }
});
