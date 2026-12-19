document.documentElement.classList.add("js");
const b = document.querySelector(".burger"),
  m = document.getElementById("menu");
function setMenu(o) {
  b.setAttribute("aria-expanded", o);
  m.classList.toggle("open", o);
}
b.onclick = () => setMenu(b.getAttribute("aria-expanded") !== "true");
m.addEventListener("click", (e) => {
  if (e.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});
document.addEventListener("click", (e) => {
  if (!e.target.closest("header")) setMenu(false);
});
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver(
    (es) =>
      es.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.1 },
  );
  document.querySelectorAll("section h2,.group,.more,.cg>div").forEach((el) => {
    el.classList.add("reveal");
    io.observe(el);
  });
}
