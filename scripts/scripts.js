// Part 1

const mainEl = document.querySelector("main");
mainEl.style.backgroundColor = "var(--main-bg)";
mainEl.innerHTML = "<h1>DOM Manipulation</h1>";
mainEl.classList.add("flex-ctr");

// Part 2

const topMenuEl = document.querySelector("#top-menu");
topMenuEl.style.height = "100%";
topMenuEl.style.backgroundColor = "var(--top-menu-bg)";
topMenuEl.classList.add("flex-around");

const subMenuEl = document.querySelector("#sub-menu");
subMenuEl.style.height = "100%";
subMenuEl.style.backgroundColor = "var(--sub-menu-bg)";
subMenuEl.classList.add("flex-around");

// changed subMenuEl for user interaction
subMenuEl.style.position = "absolute";
subMenuEl.style.top = "0";

// Menu data structure
var menuLinks = [
  { text: "about", href: "/about" },
  {
    text: "catalog",
    href: "#",
    subLinks: [
      { text: "all", href: "/catalog/all" },
      { text: "top selling", href: "/catalog/top" },
      { text: "search", href: "/catalog/search" },
    ],
  },
  {
    text: "orders",
    href: "#",
    subLinks: [
      { text: "new", href: "/orders/new" },
      { text: "pending", href: "/orders/pending" },
      { text: "history", href: "/orders/history" },
    ],
  },
  {
    text: "account",
    href: "#",
    subLinks: [
      { text: "profile", href: "/account/profile" },
      { text: "sign out", href: "/account/signout" },
    ],
  },
];

menuLinks.forEach(function (link) {
  const menuEl = document.createElement("a");
  menuEl.setAttribute("href", link.href);
  menuEl.textContent = link.text;
  topMenuEl.appendChild(menuEl);
});

const topMenuLinks = topMenuEl.querySelectorAll("a");
function buildSubmenu(subLinks) {
  // Clear existing submenu content
  subMenuEl.innerHTML = "";

  // Loop through each subLink object
  subLinks.forEach(function (link) {
    const subMenuLink = document.createElement("a");

    subMenuLink.setAttribute("href", link.href);
    subMenuLink.textContent = link.text;

    subMenuEl.appendChild(subMenuLink);
  });
}

// addEventListener

topMenuEl.addEventListener("click", function (event) {
  event.preventDefault();

  if (event.target.tagName !== "A") return;

  console.log(event.target.textContent);

  const clickedLinkText = event.target.textContent;

  const linkObj = menuLinks.find((link) => link.text === clickedLinkText);

  const wasInactive = !event.target.classList.contains("active");

  topMenuLinks.forEach((link) => link.classList.remove("active"));
  event.target.classList.toggle("active");

  if (wasInactive && linkObj.subLinks) {
    buildSubmenu(linkObj.subLinks);
    subMenuEl.style.top = "100%";
  } else {
    subMenuEl.style.top = "0";
  }

  // Update main content to change the about text
  mainEl.innerHTML = `<h1>${event.target.textContent}</h1>`;
});

// Add event listener to subMenuEl
subMenuEl.addEventListener("click", function (event) {
  event.preventDefault();

  if (event.target.tagName !== "A") return;

  console.log(event.target.textContent);

  // Hide the submenu
  subMenuEl.style.top = "0";

  // Remove active class from top menu links
  topMenuLinks.forEach((link) => link.classList.remove("active"));
});
