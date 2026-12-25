// Lightward is now Lightheaded. Keeps the page, room code and sign-in reply when moving to the new address.
const page = location.pathname.split("/").pop();
location.replace("https://saahirvazirani.github.io/play-lightheaded/" + (["play.html", "host.html"].includes(page) ? page : "") + location.search + location.hash);
