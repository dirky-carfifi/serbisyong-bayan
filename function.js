// Initialize data in localStorage if not exists
function initializeStorage() {
  if (!localStorage.getItem("announcements")) {
    localStorage.setItem("announcements", JSON.stringify(sampleAnnouncements));
  }

  if (!localStorage.getItem("requests")) {
    localStorage.setItem("requests", JSON.stringify([]));
  }
}

// Sample data for announcements
const sampleAnnouncements = [
  {
    id: 1,
    title: "Barangay General Assembly",
    date: "2023-08-15",
    content:
      "All residents are invited to attend the quarterly general assembly meeting at the barangay hall. Important community matters will be discussed.",
    time: "9:00 AM - 12:00 PM",
    location: "Barangay Covered Court",
  },
  {
    id: 2,
    title: "Medical Mission",
    date: "2023-08-20",
    content:
      "Free medical check-up, dental services, and medicines for all residents. Sponsored by the City Health Office in partnership with local NGOs.",
    time: "8:00 AM - 4:00 PM",
    location: "Barangay Health Center",
  },
  {
    id: 3,
    title: "Clean-Up Drive",
    date: "2023-08-28",
    content:
      "Help keep our barangay clean! Volunteers needed for the monthly clean-up drive. Gloves and garbage bags will be provided.",
    time: "6:00 AM - 9:00 AM",
    location: "Barangay Hall",
  },
  {
    id: 4,
    title: "Livelihood Training",
    date: "2023-09-05",
    content:
      "Free skills training on soap making and candle making. Limited slots available. Register at the barangay hall.",
    time: "1:00 PM - 4:00 PM",
    location: "Barangay Livelihood Center",
  },
  {
    id: 5,
    title: "Blood Donation Drive",
    date: "2023-09-12",
    content:
      "Help save lives by donating blood. Donors will receive snacks and a certificate of appreciation.",
    time: "8:00 AM - 3:00 PM",
    location: "Barangay Covered Court",
  },
  {
    id: 6,
    title: "Senior Citizens Meeting",
    date: "2023-09-18",
    content:
      "Monthly meeting for senior citizens. Discussion on benefits and upcoming activities.",
    time: "9:00 AM - 11:00 AM",
    location: "Barangay Hall",
  },
];

// DOM elements
const pages = document.querySelectorAll(".page");
const navLinks = document.querySelectorAll(".nav-link");
const requestBtns = document.querySelectorAll(".request-btn");
const modals = document.querySelectorAll(".modal");
const closeModalBtns = document.querySelectorAll(".close-modal");
const requestForm = document.getElementById("document-request-form");
const adminLoginBtn = document.getElementById("admin-login-btn");
const adminDashboard = document.getElementById("admin-dashboard");
const adminTabs = document.querySelectorAll(".admin-tab");
const tabContents = document.querySelectorAll(".tab-content");
const publishBtn = document.getElementById("publish-announcement");
const logoutBtn = document.getElementById("logout-btn");
const toast = document.getElementById("toast");

// Initialize storage
initializeStorage();

// Navigation
navLinks.forEach((link) => {
  link.addEventListener("click", (e) => {
    e.preventDefault();
    const pageId = link.getAttribute("data-page");

    // Update active nav link
    navLinks.forEach((nav) => nav.classList.remove("active"));
    link.classList.add("active");

    // Show selected page
    pages.forEach((page) => page.classList.remove("active"));
    if (pageId === "admin") {
      document.getElementById("admin-login").classList.add("active");
    } else {
      document.getElementById(pageId).classList.add("active");
    }

    // Load data for specific pages
    if (pageId === "home" || pageId === "announcements") {
      loadAnnouncements(pageId);
    } else if (pageId === "admin") {
      // Clear login fields
      document.getElementById("admin-username").value = "";
      document.getElementById("admin-password").value = "";
      document.getElementById("login-message").textContent = "";
    }
  });
});

// Footer links navigation
document.querySelectorAll(".footer-links a").forEach((link) => {
  link.addEventListener("click", (e) => {
    if (link.getAttribute("data-page")) {
      e.preventDefault();
      const pageId = link.getAttribute("data-page");

      // Update active nav link
      navLinks.forEach((nav) => {
        nav.classList.remove("active");
        if (nav.getAttribute("data-page") === pageId) {
          nav.classList.add("active");
        }
      });

      // Show selected page
      pages.forEach((page) => page.classList.remove("active"));
      document.getElementById(pageId).classList.add("active");
    }
  });
});

// Form request buttons
requestBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const formType = btn.getAttribute("data-form");
    document.getElementById("modal-title").textContent = `Request ${formType}`;
    document.getElementById("request-type").value = formType;
    showModal("request-modal");
  });
});

// Close modals
closeModalBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    modals.forEach((modal) => (modal.style.display = "none"));
  });
});

// Close modal when clicking outside
window.addEventListener("click", (e) => {
  modals.forEach((modal) => {
    if (e.target === modal) {
      modal.style.display = "none";
    }
  });
});

// Show modal function
function showModal(modalId) {
  modals.forEach((modal) => (modal.style.display = "none"));
  document.getElementById(modalId).style.display = "flex";
}

// Validate form
function validateForm(formData) {
  let isValid = true;

  // Clear previous errors
  document.querySelectorAll(".error-message").forEach((el) => {
    el.style.display = "none";
  });

  // Validate full name
  if (!formData.fullName.trim()) {
    showError("full-name-error", "Full name is required");
    isValid = false;
  }

  // Validate address
  if (!formData.address.trim()) {
    showError("address-error", "Address is required");
    isValid = false;
  }

  // Validate contact
  if (!formData.contact.trim()) {
    showError("contact-error", "Contact number is required");
    isValid = false;
  } else if (!/^\d{11}$/.test(formData.contact)) {
    showError("contact-error", "Please enter a valid 11-digit contact number");
    isValid = false;
  }

  // Validate email if provided
  if (formData.email && !/^\S+@\S+\.\S+$/.test(formData.email)) {
    showError("email-error", "Please enter a valid email address");
    isValid = false;
  }

  // Validate purpose
  if (!formData.purpose.trim()) {
    showError("purpose-error", "Purpose is required");
    isValid = false;
  }

  return isValid;
}

function showError(elementId, message) {
  const errorElement = document.getElementById(elementId);
  errorElement.textContent = message;
  errorElement.style.display = "block";
}

// Submit request form
requestForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const formData = {
    fullName: document.getElementById("full-name").value,
    address: document.getElementById("address").value,
    contact: document.getElementById("contact").value,
    email: document.getElementById("email").value,
    purpose: document.getElementById("purpose").value,
    documentType: document.getElementById("request-type").value,
  };

  if (!validateForm(formData)) return;

  // Save request to localStorage
  saveRequest(formData);

  // Show success toast
  showToast("Your request has been submitted successfully!", "success");

  // Close modal and reset form
  document.getElementById("request-modal").style.display = "none";
  requestForm.reset();
});

// Save request to localStorage
function saveRequest(requestData) {
  const requests = JSON.parse(localStorage.getItem("requests")) || [];
  const newRequest = {
    id: Date.now(),
    ...requestData,
    date: new Date().toISOString(),
    status: "pending",
  };
  requests.push(newRequest);
  localStorage.setItem("requests", JSON.stringify(requests));
}

// Admin login
adminLoginBtn.addEventListener("click", () => {
  const username = document.getElementById("admin-username").value;
  const password = document.getElementById("admin-password").value;
  const messageEl = document.getElementById("login-message");

  // Clear previous errors
  document.getElementById("username-error").style.display = "none";
  document.getElementById("password-error").style.display = "none";

  let isValid = true;

  if (!username) {
    showError("username-error", "Username is required");
    isValid = false;
  }

  if (!password) {
    showError("password-error", "Password is required");
    isValid = false;
  }

  if (!isValid) return;

  if (username === "admin" && password === "1234") {
    // Successful login
    pages.forEach((page) => page.classList.remove("active"));
    adminDashboard.classList.add("active");

    // Set admin nav as active
    navLinks.forEach((nav) => nav.classList.remove("active"));
    document.querySelector('[data-page="admin"]').classList.add("active");

    // Load admin data
    loadRequests();
    loadAdminAnnouncements();
  } else {
    messageEl.textContent = "Invalid username or password";
  }
});

// Logout button
logoutBtn.addEventListener("click", () => {
  pages.forEach((page) => page.classList.remove("active"));
  document.getElementById("admin-login").classList.add("active");
  navLinks.forEach((nav) => nav.classList.remove("active"));
  document.querySelector('[data-page="admin"]').classList.remove("active");
});

// Admin tabs
adminTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const tabId = tab.getAttribute("data-tab");

    // Update active tab
    adminTabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");

    // Show selected tab content
    tabContents.forEach((content) => content.classList.remove("active"));
    document.getElementById(`${tabId}-tab`).classList.add("active");
  });
});

// Publish new announcement
publishBtn.addEventListener("click", () => {
  const title = document.getElementById("announcement-title").value;
  const date = document.getElementById("announcement-date").value;
  const content = document.getElementById("announcement-content").value;

  // Clear previous errors
  document.getElementById("title-error").style.display = "none";
  document.getElementById("date-error").style.display = "none";
  document.getElementById("content-error").style.display = "none";

  let isValid = true;

  if (!title) {
    showError("title-error", "Title is required");
    isValid = false;
  }

  if (!date) {
    showError("date-error", "Date is required");
    isValid = false;
  }

  if (!content) {
    showError("content-error", "Content is required");
    isValid = false;
  }

  if (!isValid) return;

  // Add to announcements
  const announcements = JSON.parse(localStorage.getItem("announcements")) || [];
  const newId =
    announcements.length > 0
      ? Math.max(...announcements.map((a) => a.id)) + 1
      : 1;
  const newAnnouncement = {
    id: newId,
    title,
    date,
    content,
    time: "To be announced",
    location: "Barangay Hall",
  };

  announcements.unshift(newAnnouncement);
  localStorage.setItem("announcements", JSON.stringify(announcements));

  // Reload announcements in admin view
  loadAdminAnnouncements();

  // Clear form
  document.getElementById("announcement-title").value = "";
  document.getElementById("announcement-date").value = "";
  document.getElementById("announcement-content").value = "";

  showToast("Announcement published successfully!", "success");
});

// Load announcements for public view
function loadAnnouncements(pageId = "home") {
  const container = document.querySelector(`#${pageId} .announcements-grid`);
  if (!container) return;

  container.innerHTML = "";
  const announcements = JSON.parse(localStorage.getItem("announcements")) || [];

  // For home page, show only first 3 announcements
  const displayAnnouncements =
    pageId === "home" ? announcements.slice(0, 3) : announcements;

  displayAnnouncements.forEach((announcement) => {
    const formattedDate = formatDate(announcement.date);

    container.innerHTML += `
            <div class="announcement-card">
              <div class="announcement-header">
                <div class="announcement-date">${formattedDate}</div>
                <div class="announcement-title">${announcement.title}</div>
              </div>
              <div class="announcement-body">
                <p class="announcement-description">${announcement.content}</p>
                <p><strong>Time:</strong> ${
                  announcement.time || "To be announced"
                }</p>
                <p><strong>Location:</strong> ${
                  announcement.location || "Barangay Hall"
                }</p>
              </div>
            </div>
          `;
  });
}

// Load existing announcements in admin view
function loadAdminAnnouncements() {
  const container = document.getElementById("admin-announcements");
  if (!container) return;

  container.innerHTML = "";
  const announcements = JSON.parse(localStorage.getItem("announcements")) || [];

  announcements.forEach((announcement) => {
    const formattedDate = formatDate(announcement.date);

    container.innerHTML += `
            <div class="announcement-card" data-id="${announcement.id}">
              <div class="announcement-header">
                <div class="announcement-date">${formattedDate}</div>
                <div class="announcement-title">${announcement.title}</div>
              </div>
              <div class="announcement-body">
                <p>${announcement.content}</p>
                <div class="action-buttons">
                  <button class="btn btn-small edit-announcement">Edit</button>
                  <button class="btn btn-small btn-error delete-announcement">Delete</button>
                </div>
              </div>
            </div>
          `;
  });

  // Add event listeners for delete buttons
  document.querySelectorAll(".delete-announcement").forEach((btn) => {
    btn.addEventListener("click", function () {
      const announcementId =
        this.closest(".announcement-card").getAttribute("data-id");
      deleteAnnouncement(announcementId);
    });
  });
}

// Delete announcement
function deleteAnnouncement(id) {
  if (!confirm("Are you sure you want to delete this announcement?")) return;

  const announcements = JSON.parse(localStorage.getItem("announcements")) || [];
  const updated = announcements.filter((a) => a.id != id);
  localStorage.setItem("announcements", JSON.stringify(updated));

  loadAdminAnnouncements();
  loadAnnouncements("announcements");
  loadAnnouncements("home");

  showToast("Announcement deleted successfully!", "success");
}

// Load requests for admin
function loadRequests() {
  const tbody = document.getElementById("requests-body");
  if (!tbody) return;

  tbody.innerHTML = "";
  const requests = JSON.parse(localStorage.getItem("requests")) || [];

  requests.forEach((req) => {
    const formattedDate = formatDate(req.date);
    const statusClass = `status-${req.status}`;
    const statusText = req.status.charAt(0).toUpperCase() + req.status.slice(1);

    tbody.innerHTML += `
            <tr>
              <td>${req.id}</td>
              <td>${req.fullName}</td>
              <td>${req.documentType}</td>
              <td>${formattedDate}</td>
              <td class="${statusClass}">${statusText}</td>
              <td>
                <button class="btn btn-small view-request" data-id="${req.id}">View</button>
              </td>
            </tr>
          `;
  });

  // Add event listeners for view buttons
  document.querySelectorAll(".view-request").forEach((btn) => {
    btn.addEventListener("click", function () {
      const requestId = this.getAttribute("data-id");
      viewRequestDetails(requestId);
    });
  });
}

// View request details
function viewRequestDetails(id) {
  const requests = JSON.parse(localStorage.getItem("requests")) || [];
  const request = requests.find((r) => r.id == id);

  if (!request) {
    showToast("Request not found", "error");
    return;
  }

  const formattedDate = formatDate(request.date);

  document.getElementById(
    "request-details-title"
  ).textContent = `Request #${id}`;

  document.getElementById("request-details-content").innerHTML = `
          <div class="form-group">
            <label>Document Type</label>
            <p>${request.documentType}</p>
          </div>
          
          <div class="form-group">
            <label>Full Name</label>
            <p>${request.fullName}</p>
          </div>
          
          <div class="form-group">
            <label>Address</label>
            <p>${request.address}</p>
          </div>
          
          <div class="form-group">
            <label>Contact Number</label>
            <p>${request.contact}</p>
          </div>
          
          <div class="form-group">
            <label>Email</label>
            <p>${request.email || "N/A"}</p>
          </div>
          
          <div class="form-group">
            <label>Purpose</label>
            <p>${request.purpose}</p>
          </div>
          
          <div class="form-group">
            <label>Date Requested</label>
            <p>${formattedDate}</p>
          </div>
          
          <div class="form-group">
            <label>Status</label>
            <p class="status-${request.status}">${
    request.status.charAt(0).toUpperCase() + request.status.slice(1)
  }</p>
          </div>
          
          <div class="action-buttons">
            <button class="btn btn-success" id="approve-btn">Approve</button>
            <button class="btn btn-error" id="reject-btn">Reject</button>
          </div>
        `;

  // Add event listeners for action buttons
  document.getElementById("approve-btn")?.addEventListener("click", () => {
    updateRequestStatus(id, "approved");
  });

  document.getElementById("reject-btn")?.addEventListener("click", () => {
    updateRequestStatus(id, "rejected");
  });

  showModal("request-details-modal");
}

// Update request status
function updateRequestStatus(id, status) {
  const requests = JSON.parse(localStorage.getItem("requests")) || [];
  const requestIndex = requests.findIndex((r) => r.id == id);

  if (requestIndex !== -1) {
    requests[requestIndex].status = status;
    localStorage.setItem("requests", JSON.stringify(requests));
    loadRequests();
    document.getElementById("request-details-modal").style.display = "none";
    showToast(`Request ${status} successfully!`, "success");
  }
}

// Helper function to format dates
function formatDate(dateString) {
  const options = { year: "numeric", month: "long", day: "numeric" };
  return new Date(dateString).toLocaleDateString(undefined, options);
}

// Show toast notification
function showToast(message, type = "success") {
  toast.textContent = message;
  toast.className = "toast";
  if (type === "error") toast.classList.add("error");
  toast.style.display = "block";

  // Hide after 3 seconds
  setTimeout(() => {
    toast.style.display = "none";
  }, 3000);
}

// Initialize the page
document.addEventListener("DOMContentLoaded", () => {
  loadAnnouncements("home");
});
