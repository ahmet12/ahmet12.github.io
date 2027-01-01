const catalogue = [
    ["steam-message", "Çay Buharı", "Steam Message", "İnce belli bardaktan yükselen buhara bir günaydın mesajı yaz.", "Write a good morning note in the steam above a glass of tea."],
    ["marble-print", "Ebruya Düştüm", "Marble Print", "Renkleri parmağınla dağıt, portren desenlerin arasından çıksın.", "Swirl the colours with your finger to reveal a portrait in marbled ink."],
    ["match-ticket", "Maç Bileti", "Match Ticket", "Topa dokunduğun anı işaretle, üç kareden maç biletin çıksın.", "Mark the moment you kick the ball and turn three frames into a souvenir ticket."],
    ["three-moods", "Üç Mimik", "Three Moods", "Üç farklı ifade yap. Kaşların, gözlerin ve ağzın tek yüzde buluşsun.", "Pull three faces. Combine your eyebrows, eyes and mouth into a single expression."],
    ["beat-my-reflection", "Hileci Ayna", "Beat My Reflection", "Taş, kâğıt, makasta aynadaki rakibine karşı şansını dene.", "Play rock, paper, scissors against a reflection with a trick up its sleeve."],
    ["stuck-snack", "Otomatta Kaldım", "Stuck Snack", "Otomatta sıkışan paketin üstüne kendi fotoğrafını koy.", "Put your picture on a snack bag stuck in a vending machine."],
    ["time-zipper", "Zaman Fermuarı", "Time Zipper", "İki fotoğrafı hizala, fermuarı açınca zaman değişsin.", "Line up two pictures and unzip the first to reveal the second."],
    ["guess-the-zoom", "Bil Bakalım", "Guess the Zoom", "Fotoğrafın bir köşesini büyüt. Bakalım kim bilecek?", "Zoom in on a tiny detail. Can your friends guess what it is?"],
    ["again", "Yine mi?", "Again?!", "En iyi anı seç, her tekrarda biraz daha yakından izle.", "Pick the best moment and watch it replay a little closer each time."],
    ["one-person-crowd", "Tek Kişilik Tribün", "One-Person Crowd", "Üç poz ver, bütün tribünü tek başına doldur.", "Strike three poses and fill the stands all by yourself."]
];
const langIndex = locale === "tr" ? 1 : 2;
const pictures = [...document.querySelectorAll(".stack img")];
const count = catalogue.length;
let active = 0;
function show(step) {
    active = (active + count + step) % count;
    const [key] = catalogue[active];
    pictures.forEach((img, n) => {
        const item = catalogue[(active + [count - 1, 1, 0][n]) % count];
        const suffix = locale === "en" && ["steam-message", "three-moods", "beat-my-reflection", "match-ticket"].includes(item[0]) ? "-en" : "";
        img.src = "assets/" + item[0] + suffix + ".webp";
    });
    const current = catalogue[active];
    document.querySelector("#now").textContent = current[langIndex];
    document.querySelector("#idea").textContent = current[langIndex + 2];
    document.querySelector("#count").textContent = String(active + 1).padStart(2, "0") + " / " + count;
    document.querySelector(".stack").dataset.effect = key;
}
for (const button of document.querySelectorAll("[data-step]")) {
    button.addEventListener("click", () => show(Number(button.dataset.step)));
}
show(0);
