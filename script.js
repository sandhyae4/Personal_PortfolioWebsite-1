function showSidebar() {
  document.getElementById("sidebar").classList.remove("hidden");
  document.getElementById("home").scrollIntoView({ behavior: "smooth" });
}

function openSection(id) {
  document.querySelectorAll(".section").forEach(sec => sec.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}
