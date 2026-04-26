// Scroll to top on page load
window.onload = function () {
  window.scrollTo(0, 0);
};

document.addEventListener("DOMContentLoaded", function () {
  const sliderWrapper = document.querySelector(".slider-wrapper");
  const sliderContainer = document.querySelector(".slider-container");
  const sliderPrev = document.querySelector(".slider-prev");
  const sliderNext = document.querySelector(".slider-next");
  const cards = sliderWrapper.children;
  const cardWidth = sliderWrapper.querySelector("div").offsetWidth;
  const containerWidth = sliderContainer.offsetWidth;
  let currentPosition = 0;
  let currentIndex = 0;
  const mainNav = document.getElementById("main-nav");

  if (window.innerWidth < 1020) {
    document.getElementById("logo-container").classList.add("pos");
  }
  // Handle scroll event to change nav background
  window.addEventListener("scroll", () => {
    if (window.scrollY > 0) {
      mainNav.style.backgroundColor = "white";
      mainNav.style.height = "70px";
      mainNav.style.boxShadow = "0 4px 14px rgba(0, 0, 0, 0.1)";
      const navElements = mainNav.querySelectorAll('span, i');
      for (let span of navElements) {
        span.style.color = '#0A2641';
      }
      document.getElementById("logo-container").classList.add("scrolled");

    } else {
      mainNav.style.backgroundColor = "transparent";
      mainNav.style.boxShadow = "none";
      const navElements = mainNav.querySelectorAll('span, i');


      for (let span of navElements) {
        span.style.color = '#FFFFFF';
      }
      document.getElementById("logo-container").classList.remove("scrolled");
      if (window.innerWidth > 1020) {
        document.getElementById("logo-container").classList.remove("pos");
      } else {
        document.getElementById("logo-container").classList.add("pos");
      }
    }
  });
  const closeBtn = document.getElementById("closeBtn");
  if (closeBtn) {
    closeBtn.onclick = closePopup;
  }

  document
    .getElementById("contactForm")
    .addEventListener("submit", function (event) {
      event.preventDefault(); // Prevent the default form submission

      // Get form values
      var subject = document.getElementById("subject").value.trim();
      var message = document.getElementById("message").value.trim();

      // Check if inputs are not empty
      if (subject === "" || message === "") {
        alert("Please fill out all fields.");
        return;
      }

      // Set the recipient email (Change this to your actual email)
      var recipientEmail = "contactus@errcsf.org";

      // Construct the mailto link
      var mailtoLink =
        "mailto:" +
        recipientEmail +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(message);

      // Open the mail client
      window.location.href = mailtoLink;
    });
  // Create pagination dots
  const paginationContainer = document.querySelector(".slider-pagination");
  for (let i = 0; i < cards.length; i++) {
    const dot = document.createElement("div");
    dot.classList.add("pagination-dot");
    if (i === 0) dot.classList.add("active");
    dot.addEventListener("click", () => goToSlide(i));
    paginationContainer.appendChild(dot);
  }

  function updatePagination() {
    const dots = document.querySelectorAll(".pagination-dot");
    dots.forEach((dot, index) => {
      dot.classList.toggle("active", index === currentIndex);
    });
  }

  function goToSlide(index) {
    currentIndex = index;
    currentPosition = -cardWidth * index;

    // Ensure we don't scroll past the last card
    const maxPosition = -(sliderWrapper.scrollWidth - containerWidth);
    if (currentPosition < maxPosition) {
      currentPosition = maxPosition;
    }

    sliderWrapper.style.transform = `translateX(${currentPosition}px)`;
    updatePagination();
  }

  sliderNext.addEventListener("click", () => {
    if (currentIndex < cards.length - 1) {
      goToSlide(currentIndex + 1);
    }
  });

  sliderPrev.addEventListener("click", () => {
    if (currentIndex > 0) {
      goToSlide(currentIndex - 1);
    }
  });

  // Optional: Add keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowLeft") {
      sliderPrev.click();
    } else if (e.key === "ArrowRight") {
      sliderNext.click();
    }
  });

  // Optional: Add touch/swipe support
  let touchStartX = 0;
  let touchEndX = 0;

  sliderWrapper.addEventListener("touchstart", (e) => {
    touchStartX = e.touches[0].clientX;
  });

  sliderWrapper.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].clientX;
    const difference = touchStartX - touchEndX;

    if (Math.abs(difference) > 50) {
      // Minimum swipe distance
      if (difference > 0) {
        sliderNext.click();
      } else {
        sliderPrev.click();
      }
    }
  });

  document.getElementById("menu-toggle").addEventListener("click", function () {
    const menuIcon = this.querySelector(".menu-icon");
    const closeIcon = this.querySelector(".close-icon");
    const mobileMenu = document.getElementById("mobile-menu");

    if (!mobileMenu.classList.contains("open")) {
      menuIcon.classList.add("hidden");
      closeIcon.classList.remove("hidden");
      document.body.style.overflow = "hidden"; // Disable scrolling
      mainNav.style.backgroundColor = "white";
      closeIcon.style.color = "black";
      mobileMenu.style.margin = " 20px  0   0 0";
      document.getElementById("logo-container").classList.add("scrolled");

    } else {
      menuIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
      document.body.style.overflow = "auto";
      mobileMenu.style.margin = "0";

      if (window.scrollY > 0) {
        mainNav.style.backgroundColor = "white";
      } else {
        document.getElementById("logo-container").classList.remove("scrolled");
        mainNav.style.backgroundColor = "transparent";
      }
    }

    mobileMenu.classList.toggle("open");
  });
  const menuItems = document.querySelectorAll(
    "#mobile-menu a, #mobile-menu button"
  );

  const menuIcon = this.querySelector(".menu-icon");
  const closeIcon = this.querySelector(".close-icon");
  menuItems.forEach(function (item) {
    item.addEventListener("click", function () {
      var mobileMenu = document.getElementById("mobile-menu");
      mobileMenu.classList.remove("open");
      document.body.style.overflow = "auto";
      menuIcon.classList.remove("hidden");
      closeIcon.classList.add("hidden");
      if (window.scrollY > 0) {
        mainNav.style.backgroundColor = "#1E3DA0";
      } else {
        mainNav.style.backgroundColor = "transparent";
      }
    });
  });
});

const formData = {};

// Show the registration form
function showForm(type) {
  if (type === "register") {
    console.log("register");
    const formContainer = document.getElementById("register-form-container");
    formContainer.classList.add("show");
    goToStep(1); // Start at step 1
  } else if (type === "login") {
    const formContainer = document.getElementById("form-container");
    formContainer.classList.add("show");
  }
}

// Hide the registration form
function hideForm(type) {
  if (type === "register") {
    const formContainer = document.getElementById("register-form-container");
    formContainer.classList.remove("show");
  } else if (type === "login") {
    const formContainer = document.getElementById("form-container");
    formContainer.classList.remove("show");
  }
}

function goToStep(stepNumber) {
  // Hide all steps
  document.querySelectorAll(".step").forEach((step) => {
    step.classList.remove("active");
  });

  // Show the current step
  document.getElementById(`step-${stepNumber}`).classList.add("active");
}

// Move to the next step
function nextStep(stepNumber) {
  let isValid = true; // Assume the form is valid initially

  // Validate Step 1
  if (stepNumber === 2) {
    const firstName = document.getElementById("firstName").value.trim();
    const middelName = document.getElementById("middelName").value.trim();
    const lastName = document.getElementById("lastName").value.trim();
    const date = document.getElementById("date").value.trim();
    const gender = document.getElementById("gender").value.trim();

    // Check if required fields are empty
    if (!firstName || !lastName || !date || !gender) {
      isValid = false;
      alert("Please fill out all required fields.");
    }
  }

  // Validate Step 3
  else if (stepNumber === 3) {
    const phone = document.getElementById("PhoneNumber").value.trim();
    const email = document.getElementById("email").value.trim();
    const emergencyPhoneNumber = document.getElementById(
      "emergencyPhoneNumber"
    ).value;

    // Check if required fields are empty
    if (!phone || !email) {
      isValid = false;
      alert("Please fill out all required fields.");
    }
  }
  // Validate Step 4
  else if (stepNumber === 4) {
    const country = document.getElementById("country").value.trim();
    const nationality = document.getElementById("nationality").value.trim();
    const address = document.getElementById("address").value;
    // Check if required fields are empty
    if (!country || !nationality || !address) {
      isValid = false;
      alert("Please fill out all required fields.");
    }
  }
  // Validate Step 4
  else if (stepNumber === 5) {
    const photo = document.getElementById("photo").value.trim();
    // Check if required fields are empty
    if (!photo) {
      isValid = false;
      alert("Please fill out all required fields.");
    }
  }
  // Proceed to the next step only if the form is valid
  if (isValid) {
    goToStep(stepNumber);
  }
}

// Move to the previous step
function prevStep(stepNumber) {
  goToStep(stepNumber);
}
function disableBodyScroll() {
  document.body.style.overflow = 'hidden';
}

function enableBodyScroll() {
  document.body.style.overflow = 'auto';
}

function showPopup() {
  document.getElementById('mediaPopup').style.display = 'flex';
  disableBodyScroll();
}

function closePopup() {
  const popup = document.getElementById('mediaPopup');
  if (popup) {
    popup.style.display = 'none';
    enableBodyScroll();
  }
}

function showRulesPopup() {
  document.getElementById('rulesPopup').style.display = 'flex';
  disableBodyScroll();
}

function closeRulesPopup() {
  document.getElementById('rulesPopup').style.display = 'none';
  enableBodyScroll();
}

function showNewsPopup() {
  document.getElementById('NewsPopup').style.display = 'flex';
  disableBodyScroll();
}

function closeNewsPopup() {
  document.getElementById('NewsPopup').style.display = 'none';
  enableBodyScroll();
}

function showTermsPopup() {
  document.getElementById('TermsPopup').style.display = 'flex';
  disableBodyScroll();
}

function closeTermsPopup() {
  document.getElementById('TermsPopup').style.display = 'none';
  enableBodyScroll();
}

function showPrivacyPopup() {
  document.getElementById('Privacypopup').style.display = 'flex';
  disableBodyScroll();
}

function closePrivacyPopup() {
  document.getElementById('Privacypopup').style.display = 'none';
  enableBodyScroll();
}

function showContactPopup() {
  document.getElementById('Contactpopup').style.display = 'flex';
  disableBodyScroll();
}

function closeContactPopup() {
  document.getElementById('Contactpopup').style.display = 'none';
  enableBodyScroll();
}
