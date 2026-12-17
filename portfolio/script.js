// Show a friendly greeting based on the visitor's local time.
function showGreeting() {
  const hour = new Date().getHours();
  let greeting = "Good evening";

  if (hour < 12) {
    greeting = "Good morning";
  } else if (hour < 18) {
    greeting = "Good afternoon";
  }

  document.getElementById("greeting").textContent = greeting;
}

// Type each role, pause, and then move to the next role in the array.
function startTyping() {
  const roles = ["Student", "Developer", "Tech Enthusiast"];
  const roleElement = document.getElementById("typedRole");
  let roleIndex = 0;
  let letterIndex = 0;
  let deleting = false;

  function typeLetter() {
    const currentRole = roles[roleIndex];

    if (deleting) {
      letterIndex--;
    } else {
      letterIndex++;
    }

    roleElement.textContent = currentRole.substring(0, letterIndex);
    let delay = deleting ? 55 : 105;

    if (!deleting && letterIndex === currentRole.length) {
      deleting = true;
      delay = 1100;
    } else if (deleting && letterIndex === 0) {
      deleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      delay = 300;
    }

    setTimeout(typeLetter, delay);
  }

  typeLetter();
}

// Switch between the light and dark colour themes.
function toggleTheme() {
  const themeButton = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const isDark = document.body.classList.toggle("dark-mode");

  themeIcon.textContent = isDark ? "☀" : "☾";
  themeButton.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

// Open or close the small-screen navigation menu.
function toggleMenu() {
  const menuButton = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const isOpen = navLinks.classList.toggle("open");

  menuButton.setAttribute("aria-expanded", isOpen);
  menuButton.setAttribute("aria-label", isOpen ? "Close navigation menu" : "Open navigation menu");
}

// Show only the project cards that match the selected category.
function filterProjects(event) {
  const selectedFilter = event.currentTarget.dataset.filter;
  const filterButtons = document.querySelectorAll(".filter-button");
  const projectCards = document.querySelectorAll(".project-card");

  for (let i = 0; i < filterButtons.length; i++) {
    const isActive = filterButtons[i] === event.currentTarget;
    filterButtons[i].classList.toggle("active", isActive);
    filterButtons[i].setAttribute("aria-pressed", isActive);
  }

  for (let i = 0; i < projectCards.length; i++) {
    const categories = projectCards[i].dataset.category;
    const shouldShow = selectedFilter === "all" || categories.includes(selectedFilter);
    projectCards[i].hidden = !shouldShow;
  }
}

// Check the form fields and show a helpful message without sending data.
function validateForm(event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const feedback = document.getElementById("formFeedback");
  const atPosition = email.indexOf("@");
  const dotPosition = email.lastIndexOf(".");

  feedback.classList.remove("success");

  if (name === "" || email === "" || message === "") {
    feedback.textContent = "Please fill in your name, email and message.";
  } else if (atPosition < 1 || dotPosition < atPosition + 2 || dotPosition === email.length - 1) {
    feedback.textContent = "Please enter a valid email address.";
  } else {
    feedback.textContent = "Thanks, " + name + "! Your demo message is ready.";
    feedback.classList.add("success");
    event.currentTarget.reset();
  }
}

// Expand or collapse the extra introduction.
function toggleAbout() {
  const extraInfo = document.getElementById("aboutExtra");
  const toggleButton = document.getElementById("aboutToggle");
  const isHidden = extraInfo.hidden;

  extraInfo.hidden = !isHidden;
  toggleButton.setAttribute("aria-expanded", isHidden);
  toggleButton.innerHTML = isHidden ? "Show less <span>−</span>" : "More about me <span>＋</span>";
}

// Update the date, local time, scroll progress and back-to-top button.
function updatePageDetails() {
  const now = new Date();
  const timeOptions = { hour: "2-digit", minute: "2-digit", second: "2-digit" };
  const dateOptions = { weekday: "short", month: "short", day: "numeric", year: "numeric" };
  const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
  const scrollPercent = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
  const backToTop = document.getElementById("backToTop");

  document.getElementById("currentTime").textContent = now.toLocaleTimeString([], timeOptions);
  document.getElementById("currentDate").textContent = now.toLocaleDateString([], dateOptions);
  document.getElementById("scrollProgress").style.width = scrollPercent + "%";
  backToTop.classList.toggle("visible", window.scrollY > 420);
}

// Scroll to the link destination smoothly and close the mobile menu.
function handleSmoothLinks(event) {
  const link = event.currentTarget;
  const targetId = link.getAttribute("href");

  if (targetId && targetId.charAt(0) === "#") {
    const target = document.querySelector(targetId);
    if (target) {
      event.preventDefault();
      target.scrollIntoView({ behavior: "smooth" });
      history.replaceState(null, "", targetId);
    }
  }

  const navLinks = document.getElementById("navLinks");
  const menuButton = document.getElementById("menuToggle");
  navLinks.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
  menuButton.setAttribute("aria-label", "Open navigation menu");
}

// Connect the page controls and start the time-based animations.
function startPortfolio() {
  showGreeting();
  startTyping();
  updatePageDetails();
  setInterval(updatePageDetails, 1000);

  document.getElementById("themeToggle").addEventListener("click", toggleTheme);
  document.getElementById("menuToggle").addEventListener("click", toggleMenu);
  document.getElementById("aboutToggle").addEventListener("click", toggleAbout);
  document.getElementById("contactForm").addEventListener("submit", validateForm);
  document.getElementById("backToTop").addEventListener("click", function () {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
  window.addEventListener("scroll", updatePageDetails);

  const filterButtons = document.querySelectorAll(".filter-button");
  for (let i = 0; i < filterButtons.length; i++) {
    filterButtons[i].addEventListener("click", filterProjects);
  }

  const smoothLinks = document.querySelectorAll('a[href^="#"]');
  for (let i = 0; i < smoothLinks.length; i++) {
    smoothLinks[i].addEventListener("click", handleSmoothLinks);
  }
}

startPortfolio();
