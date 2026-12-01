"use strict";

/* VIBE SOCIETY — shared configuration and application logic */
window.VIBE_SOCIETY_CONFIG = Object.freeze({
  registeredMembers: 128,
  activitiesOrganised: 24,
  charityInitiatives: 6,
  successfulEvents: 18
});

window.VIBE_SOCIETY_UI = Object.freeze({
  clubName: "Vibe Society",
  institution: "Chuka University",
  email: "vibeclub@gmail.com"
});

const DEMO_STATS = Object.freeze(window.VIBE_SOCIETY_CONFIG || {
  registeredMembers: 128,
  activitiesOrganised: 24,
  charityInitiatives: 6,
  successfulEvents: 18
});

const STORAGE_KEYS = {
  members: "vibeSociety.members.v1",
  session: "vibeSociety.session.v1",
  testimonials: "vibeSociety.testimonials.v1",
  contactMessages: "vibeSociety.contactMessages.v1"
};

const SEEDED_MEMBERS = Object.freeze([
  Object.freeze({
    id: "member-evans-kiprono",
    name: "Evans Kiprono",
    admission: "EB1/74389/24",
    course: "Ordinary member",
    year: "",
    seeded: true
  })
]);

const ROUTES = ["home", "activities", "members", "about", "join", "reviews-contact"];
const PAGE_TITLES = {
  home: "Vibe Society | Chuka University Student Social Club",
  activities: "Activities | Vibe Society",
  members: "Members & Leadership | Vibe Society",
  about: "About Us | Vibe Society",
  join: "Join or Log In | Vibe Society",
  "reviews-contact": "Reviews & Contact | Vibe Society"
};

const SEED_TESTIMONIALS = [
  {
    id: "sample-review-01",
    name: "Wanjiku M.",
    photo: "images/testimonials/portrait-01.jpg",
    photoRemote: "https://images.pexels.com/photos/6311668/pexels-photo-6311668.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=320&w=260",
    photoFallback: "images/testimonials/portrait-01.svg",
    course: "Vibe Society member",
    admission: "SAMPLE/01",
    rating: 5,
    review: "I showed up to my first activity knowing almost nobody. By the end of the afternoon I had a group chat, plans for the next hike and people who actually remembered my name. That is the Vibe Society difference for me.",
    date: "2026-03-12",
    status: "approved",
    sample: true
  },
  {
    id: "sample-review-02",
    name: "Brian O.",
    photo: "images/testimonials/portrait-02.jpg",
    photoRemote: "https://images.pexels.com/photos/6140710/pexels-photo-6140710.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=320&w=260",
    photoFallback: "images/testimonials/portrait-02.svg",
    course: "Vibe Society member",
    admission: "SAMPLE/02",
    rating: 5,
    review: "What I appreciate most is how easy it is to be yourself here. There is no pressure to perform or pretend you have it all together. People are simply glad you came, and that makes community feel possible.",
    date: "2026-02-21",
    status: "approved",
    sample: true
  },
  {
    id: "sample-review-03",
    name: "Mercy A.",
    photo: "images/testimonials/portrait-03.jpg",
    photoRemote: "https://images.pexels.com/photos/18500483/pexels-photo-18500483.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=320&w=260",
    photoFallback: "images/testimonials/portrait-03.svg",
    course: "Vibe Society member",
    admission: "SAMPLE/03",
    rating: 4,
    review: "The charity and outreach side of the club changed how I see my time at university. We worked together, shared a few laughs and left knowing we had contributed something beyond ourselves.",
    date: "2026-01-30",
    status: "approved",
    sample: true
  },
  {
    id: "sample-review-04",
    name: "Kevin N.",
    photo: "images/testimonials/portrait-04.jpg",
    photoRemote: "https://images.pexels.com/photos/2559675/pexels-photo-2559675.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=320&w=260",
    photoFallback: "images/testimonials/portrait-04.svg",
    course: "Vibe Society member",
    admission: "SAMPLE/04",
    rating: 5,
    review: "Team building reminded me that leadership can be playful. The group challenges were fun, but they also showed us how much stronger we are when we listen to each other properly.",
    date: "2026-03-18",
    status: "pending",
    sample: true
  }
];

const memoryStore = new Map();

function storageGet(key) {
  try { return window.localStorage.getItem(key); }
  catch (error) { return memoryStore.has(key) ? memoryStore.get(key) : null; }
}

function storageSet(key, value) {
  try { window.localStorage.setItem(key, value); }
  catch (error) { memoryStore.set(key, value); }
}

function storageRemove(key) {
  try { window.localStorage.removeItem(key); }
  catch (error) { memoryStore.delete(key); }
  memoryStore.delete(key);
}

function readJson(key, fallback) {
  const raw = storageGet(key);
  if (raw === null) return fallback;
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : fallback;
  } catch (error) { return fallback; }
}

function normalizeAdmission(value) {
  return String(value || "").trim().toUpperCase();
}

function getMembers() {
  return readJson(STORAGE_KEYS.members, []);
}

function getDirectoryMembers() {
  const reserved = SEEDED_MEMBERS.map(function (member) { return normalizeAdmission(member.admission); });
  const registered = getMembers()
    .filter(function (member) { return !reserved.includes(normalizeAdmission(member.admission)); })
    .sort(function (a, b) { return new Date(b.joinedAt || 0) - new Date(a.joinedAt || 0); });
  return SEEDED_MEMBERS.map(function (member) { return Object.assign({}, member); }).concat(registered);
}

function saveMembers(members) {
  storageSet(STORAGE_KEYS.members, JSON.stringify(members));
}

function getSessionAdmission() {
  return normalizeAdmission(storageGet(STORAGE_KEYS.session) || "");
}

function getCurrentMember() {
  const admission = getSessionAdmission();
  if (!admission) return null;
  return getMembers().find((member) => normalizeAdmission(member.admission) === admission) || null;
}

function setSession(admission) {
  storageSet(STORAGE_KEYS.session, normalizeAdmission(admission));
}

function clearSession() {
  storageRemove(STORAGE_KEYS.session);
}

function escapeHtml(value) {
  return String(value == null ? "" : value).replace(/[&<>"']/g, function (character) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" }[character];
  });
}

function initials(name) {
  const parts = String(name || "Vibe Society").trim().split(/\s+/).filter(Boolean);
  return parts.slice(0, 2).map(function (part) { return part.charAt(0); }).join("").toUpperCase() || "VS";
}

function firstName(name) {
  return String(name || "Member").trim().split(/\s+/)[0] || "Member";
}

function handlePortraitImageError(image) {
  if (!image) return;
  if (image.dataset.remote && image.dataset.triedRemote !== "1") {
    image.dataset.triedRemote = "1";
    image.src = image.dataset.remote;
    return;
  }
  if (image.dataset.fallback && image.dataset.triedFallback !== "1") {
    image.dataset.triedFallback = "1";
    image.src = image.dataset.fallback;
    return;
  }
  image.hidden = true;
  if (image.nextElementSibling) image.nextElementSibling.hidden = false;
}

function generateId(prefix) {
  const base = prefix || "record";
  if (window.crypto && typeof window.crypto.randomUUID === "function") return base + "-" + window.crypto.randomUUID();
  return base + "-" + Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 8);
}

function formatDate(value) {
  const date = new Date(value);
  if (!value || Number.isNaN(date.getTime())) return "Date not recorded";
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}

function starMarkup(rating) {
  const safeRating = Math.max(0, Math.min(5, Number(rating) || 0));
  let markup = "";
  for (let index = 1; index <= 5; index += 1) {
    markup += '<span class="' + (index <= safeRating ? "" : "star-empty") + '" aria-hidden="true">★</span>';
  }
  return markup;
}

function showToast(message, type) {
  const region = document.getElementById("toastRegion");
  if (!region) return;
  const toast = document.createElement("div");
  toast.className = "toast" + (type ? " toast-" + type : "");
  toast.textContent = message;
  region.appendChild(toast);
  while (region.children.length > 3) region.removeChild(region.firstElementChild);
  window.setTimeout(function () { if (toast.parentNode) toast.parentNode.removeChild(toast); }, 4800);
}

function setAlert(elementId, message, type) {
  const element = typeof elementId === "string" ? document.getElementById(elementId) : elementId;
  if (!element) return;
  element.hidden = false;
  element.className = "alert alert-" + (type || "info");
  const textTarget = element.querySelector("span");
  if (textTarget) textTarget.textContent = message;
  else element.textContent = message;
}

function hideAlert(elementId) {
  const element = typeof elementId === "string" ? document.getElementById(elementId) : elementId;
  if (element) element.hidden = true;
}

function setFieldError(fieldId, message) {
  const field = document.getElementById(fieldId);
  const error = document.querySelector('[data-error-for="' + fieldId + '"]');
  const wrapper = field ? field.closest(".form-field") : null;
  if (error) { error.textContent = message || ""; error.hidden = !message; }
  if (wrapper) wrapper.classList.toggle("has-error", Boolean(message));
  if (field) {
    if (message) field.setAttribute("aria-invalid", "true");
    else field.removeAttribute("aria-invalid");
  }
}

function clearErrors(fieldIds) {
  fieldIds.forEach(function (fieldId) { setFieldError(fieldId, ""); });
}

function renderStats() {
  Object.keys(DEMO_STATS).forEach(function (key) {
    const value = Number(DEMO_STATS[key]);
    const formatted = Number.isFinite(value) ? value.toLocaleString("en-US") : String(DEMO_STATS[key]);
    document.querySelectorAll('[data-stat="' + key + '"]').forEach(function (element) { element.textContent = formatted; });
  });
}

let requestedAuthTab = null;
let selectedReviewRating = 0;

function renderAuthUI() {
  const member = getCurrentMember();
  const headerAuth = document.getElementById("headerAuth");
  const mobileAuth = document.getElementById("mobileAuth");
  const headerJoin = document.getElementById("headerJoin");
  if (headerAuth) {
    headerAuth.innerHTML = member
      ? '<a class="user-pill" href="#members" title="View the member directory"><span class="avatar-mini" aria-hidden="true">' + escapeHtml(initials(member.name)) + '</span><span class="user-pill-name">' + escapeHtml(firstName(member.name)) + '</span></a><button class="logout-mini" type="button" data-logout>Logout</button>'
      : "";
  }
  if (mobileAuth) {
    mobileAuth.innerHTML = member
      ? '<div class="mobile-user"><span class="mobile-user-name"><span class="avatar-mini" aria-hidden="true">' + escapeHtml(initials(member.name)) + "</span>Signed in as " + escapeHtml(member.name) + '</span><span class="mobile-user-actions"><a class="btn btn-secondary" href="#members">My member area</a><button class="btn btn-secondary" type="button" data-logout>Log out</button></span></div>'
      : '<a class="btn btn-primary" href="#join" data-join-tab="register">Join Us</a>';
  }
  if (headerJoin) headerJoin.hidden = Boolean(member);
}

function renderJoinAccountPanel() {
  const panel = document.getElementById("joinAccountPanel");
  if (!panel) return;
  const member = getCurrentMember();
  if (!member) {
    panel.innerHTML = '<div class="notice"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg><span><strong>Visitor mode.</strong> You can browse every public area. Register above to unlock member-only review submission.</span></div>';
    return;
  }
  panel.innerHTML = '<div class="session-card"><div class="session-id"><span class="avatar" aria-hidden="true">' + escapeHtml(initials(member.name)) + '</span><div><small>Signed in as</small><strong>' + escapeHtml(member.name) + '</strong><small>' + escapeHtml(member.admission) + ' · ' + escapeHtml(member.year || "Member") + '</small></div></div><div class="session-actions"><a class="btn btn-secondary" href="#reviews-contact">Write a review</a><button class="btn btn-secondary" type="button" data-logout>Log out</button></div></div>';
}

function setAuthTab(tab, options) {
  const settings = options || {};
  const activeTab = tab === "login" ? "login" : "register";
  const registerTab = document.getElementById("registerTab");
  const loginTab = document.getElementById("loginTab");
  const registerPanel = document.getElementById("registerPanel");
  const loginPanel = document.getElementById("loginPanel");
  if (!registerTab || !loginTab || !registerPanel || !loginPanel) return;
  const loginActive = activeTab === "login";
  registerTab.setAttribute("aria-selected", String(!loginActive));
  loginTab.setAttribute("aria-selected", String(loginActive));
  registerTab.tabIndex = loginActive ? -1 : 0;
  loginTab.tabIndex = loginActive ? 0 : -1;
  registerPanel.hidden = loginActive;
  loginPanel.hidden = !loginActive;
  if (!settings.preserveMessages) ["registerError", "registerSuccess", "loginError", "loginSuccess"].forEach(hideAlert);
  if (settings.focusFirst !== false) {
    const target = document.getElementById(loginActive ? "loginAdmission" : "fullName");
    if (target) target.focus({ preventScroll: true });
  }
}

function refreshAuthState() {
  renderAuthUI();
  renderJoinAccountPanel();
  renderReviewForm();
}

function findDuplicateMember(admission) {
  const normalized = normalizeAdmission(admission);
  return getDirectoryMembers().some(function (member) { return normalizeAdmission(member.admission) === normalized; });
}

function validateRegistration(form) {
  const errors = {};
  const values = {
    fullName: form.fullName.value.trim().replace(/\s+/g, " "),
    admissionNumber: form.admissionNumber.value.trim(),
    phoneNumber: form.phoneNumber.value.trim(),
    course: form.course.value.trim().replace(/\s+/g, " "),
    yearOfStudy: form.yearOfStudy.value.trim(),
    password: form.password.value,
    confirmPassword: form.confirmPassword.value
  };
  if (values.fullName.length < 3) errors.fullName = "Please enter your full name (at least 3 characters).";
  else if (values.fullName.length > 80) errors.fullName = "Your name is too long (maximum 80 characters).";
  const admissionPattern = /^[A-Za-z]{2,4}\d?\/\d{4,6}\/\d{2}$/;
  if (!values.admissionNumber) errors.admissionNumber = "Enter your registration number.";
  else if (!admissionPattern.test(values.admissionNumber)) errors.admissionNumber = "Use the format EB1/12345/24 — letters, number, slash, digits and year.";
  else if (findDuplicateMember(values.admissionNumber)) errors.admissionNumber = "This registration number is already registered in this demo. Try logging in instead.";
  const cleanedPhone = values.phoneNumber.replace(/[\s()\-]/g, "");
  if (!cleanedPhone) errors.phoneNumber = "Enter your phone number.";
  else if (!/^(?:\+254|254|0)7\d{8}$/.test(cleanedPhone)) errors.phoneNumber = "Enter a valid Kenyan mobile number, e.g. 0712 345 678 or +2547 1234 5678.";
  if (values.course.length < 2) errors.course = "Tell us what course you are studying.";
  if (!values.yearOfStudy) errors.yearOfStudy = "Select your year of study.";
  if (!values.password) errors.password = "Create a password for your account.";
  else if (values.password.length < 8) errors.password = "Use at least 8 characters.";
  else if (!/^(?=.*[A-Za-z])(?=.*\d).+/.test(values.password)) errors.password = "Include at least one letter and one number.";
  if (!values.confirmPassword) errors.confirmPassword = "Confirm your password.";
  else if (values.password !== values.confirmPassword) errors.confirmPassword = "The passwords do not match.";
  return { errors: errors, values: values, cleanedPhone: cleanedPhone };
}

function handleRegistration(event) {
  event.preventDefault();
  const form = event.target;
  const fieldIds = ["fullName", "admissionNumber", "phoneNumber", "course", "yearOfStudy", "password", "confirmPassword"];
  clearErrors(fieldIds);
  hideAlert("registerError");
  hideAlert("registerSuccess");
  const result = validateRegistration(form);
  const errorKeys = Object.keys(result.errors);
  if (errorKeys.length > 0) {
    errorKeys.forEach(function (key) { setFieldError(key, result.errors[key]); });
    setAlert("registerError", "Please check " + (errorKeys.length === 1 ? "the highlighted field" : errorKeys.length + " highlighted fields") + " and try again.", "error");
    const firstInvalid = form.querySelector(".form-field.has-error input, .form-field.has-error select");
    if (firstInvalid) firstInvalid.focus();
    return;
  }
  const member = {
    id: generateId("member"),
    name: result.values.fullName,
    admission: result.values.admissionNumber,
    phone: result.cleanedPhone,
    course: result.values.course,
    year: result.values.yearOfStudy,
    password: result.values.password,
    joinedAt: new Date().toISOString(),
    demo: true
  };
  const members = getMembers();
  members.push(member);
  saveMembers(members);
  renderMembers();
  setAlert("registerSuccess", "Your account has been created. You can now log in with " + member.admission + ".", "success");
  form.reset();
  clearErrors(fieldIds);
  const loginAdmission = document.getElementById("loginAdmission");
  if (loginAdmission) loginAdmission.value = member.admission;
  hideAlert("loginError");
  setAuthTab("login", { preserveMessages: true, focusFirst: false });
  setAlert("loginSuccess", "Welcome, " + member.name + "! Enter your password below to log in.", "success");
  const loginPassword = document.getElementById("loginPassword");
  if (loginPassword) loginPassword.focus({ preventScroll: true });
  showToast("Account created. You can log in now.", "success");
}

function handleLogin(event) {
  event.preventDefault();
  const form = event.target;
  clearErrors(["loginAdmission", "loginPassword"]);
  hideAlert("loginError");
  hideAlert("loginSuccess");
  const admission = normalizeAdmission(form.loginAdmission.value);
  const password = form.loginPassword.value;
  let hasError = false;
  if (!admission) { setFieldError("loginAdmission", "Enter your registration number."); hasError = true; }
  if (!password) { setFieldError("loginPassword", "Enter your password."); hasError = true; }
  if (hasError) {
    setAlert("loginError", "Please complete both fields before logging in.", "error");
    const firstInvalid = form.querySelector(".form-field.has-error input");
    if (firstInvalid) firstInvalid.focus();
    return;
  }
  const member = getMembers().find(function (record) { return normalizeAdmission(record.admission) === admission; });
  if (!member || member.password !== password) {
    setAlert("loginError", "Incorrect registration number or password. Check your details and try again.", "error");
    const passwordInput = document.getElementById("loginPassword");
    if (passwordInput) passwordInput.focus();
    return;
  }
  setSession(member.admission);
  refreshAuthState();
  form.reset();
  setAlert("loginSuccess", "You are logged in as " + member.name + ". Member-only review submission is now available.", "success");
  showToast("You are logged in as " + member.name + ".", "success");
}

function logoutMember() {
  clearSession();
  refreshAuthState();
  hideAlert("loginSuccess");
  hideAlert("loginError");
  closeMobileNav();
  showToast("You have been logged out.", "success");
}

const OFFICIAL_MEMBER_COUNT = 4;

function renderMembers() {
  const list = document.getElementById("ordinaryMembersList");
  if (!list) return;
  const members = getDirectoryMembers();
  const registeredCount = document.getElementById("registeredCount");
  const ordinaryCount = document.getElementById("ordinaryCount");
  const totalCount = document.getElementById("totalRecordCount");
  const officialCount = document.getElementById("officialCount");
  if (registeredCount) registeredCount.textContent = String(members.length);
  if (ordinaryCount) ordinaryCount.textContent = String(members.length);
  if (officialCount) officialCount.textContent = String(OFFICIAL_MEMBER_COUNT);
  if (totalCount) totalCount.textContent = String(OFFICIAL_MEMBER_COUNT + members.length);
  if (members.length === 0) {
    list.innerHTML = '<div class="empty-directory"><div class="empty-directory-icon" aria-hidden="true">✦</div><strong>Member directory</strong><p>Registered members will appear here.</p><a class="directory-cta" href="#join" data-join-tab="register">Register as a new member →</a></div>';
    return;
  }
  list.innerHTML = members.map(function (member) {
    const course = member.course || "Vibe Society member";
    const year = member.year || "Member";
    const detail = member.seeded ? "Ordinary member" : year + " · " + course;
    const memberTag = member.seeded ? "Member" : "Registered member";
    return '<article class="directory-card"><div class="directory-top"><span class="directory-avatar" aria-hidden="true">' + escapeHtml(initials(member.name)) + '</span><div><h3>' + escapeHtml(member.name) + '</h3><p>' + escapeHtml(detail) + '</p></div></div><div class="directory-meta"><span>' + escapeHtml(member.admission) + '</span><span class="member-tag">' + memberTag + '</span></div></article>';
  }).join("");
}

function getTestimonials() {
  const stored = storageGet(STORAGE_KEYS.testimonials);
  if (stored === null) {
    storageSet(STORAGE_KEYS.testimonials, JSON.stringify(SEED_TESTIMONIALS));
    return SEED_TESTIMONIALS.map(function (review) { return Object.assign({}, review); });
  }
  try {
    const parsed = JSON.parse(stored);
    if (!Array.isArray(parsed)) return [];
    let changed = false;
    const merged = parsed.map(function (review) {
      if (!review) return review;
      const seed = SEED_TESTIMONIALS.find(function (item) { return item.id === review.id; });
      if (!seed) return review;
      if (review.photo !== seed.photo || review.photoRemote !== seed.photoRemote || review.photoFallback !== seed.photoFallback) {
        changed = true;
        return Object.assign({}, review, { photo: seed.photo, photoRemote: seed.photoRemote, photoFallback: seed.photoFallback });
      }
      return review;
    });
    if (changed) saveTestimonials(merged);
    return merged;
  } catch (error) { return []; }
}

function saveTestimonials(testimonials) {
  storageSet(STORAGE_KEYS.testimonials, JSON.stringify(testimonials));
}

function approvedReviews() {
  return getTestimonials()
    .filter(function (review) { return review && review.status === "approved"; })
    .sort(function (a, b) { return new Date(b.date || 0) - new Date(a.date || 0); });
}

function reviewCardMarkup(review, includeDate) {
  const rating = Math.max(0, Math.min(5, Number(review.rating) || 0));
  const course = review.sample ? "Vibe Society member" : (review.course || "Vibe Society member");
  const avatarMarkup = review.photo
    ? '<img class="avatar avatar-photo" src="' + escapeHtml(review.photo) + '" data-remote="' + escapeHtml(review.photoRemote || "") + '" data-fallback="' + escapeHtml(review.photoFallback || "") + '" alt="Portrait of ' + escapeHtml(review.name || "member") + '" width="84" height="96" loading="lazy" onerror="handlePortraitImageError(this)"><span class="avatar" aria-hidden="true" hidden>' + escapeHtml(initials(review.name)) + '</span>'
    : '<span class="avatar" aria-hidden="true">' + escapeHtml(initials(review.name)) + '</span>';
  return '<article class="review-card">' +
    '<div class="review-card-top"><span class="stars" role="img" aria-label="' + rating + ' out of 5 stars">' + starMarkup(rating) + "</span></div>" +
    "<blockquote>" + escapeHtml(review.review) + "</blockquote>" +
    (includeDate ? '<time class="review-date" datetime="' + escapeHtml(review.date || "") + '">Submitted ' + escapeHtml(formatDate(review.date)) + "</time>" : "") +
    '<div class="review-person">' + avatarMarkup + '<div><strong>' + escapeHtml(review.name || "Anonymous member") + '</strong><small>' + escapeHtml(course) + "</small></div></div>" +
    "</article>";
}

function renderTestimonials() {
  const approved = approvedReviews();
  const homeList = document.getElementById("homeTestimonials");
  if (homeList) {
    homeList.innerHTML = approved.length
      ? approved.slice(0, 3).map(function (review) { return reviewCardMarkup(review, false); }).join("")
      : '<div class="empty-card">No approved member reviews are available yet. Be the first to share your experience.</div>';
  }
  const wall = document.getElementById("publicReviewWall");
  if (wall) {
    wall.innerHTML = approved.length
      ? approved.map(function (review) { return reviewCardMarkup(review, true); }).join("")
      : '<div class="empty-card">There are no approved testimonials to show yet. Member submissions wait here after approval.</div>';
  }
  const count = document.getElementById("approvedReviewCount");
  const average = document.getElementById("averageRating");
  const averageStars = document.getElementById("averageStars");
  if (count) count.textContent = String(approved.length);
  const averageValue = approved.length
    ? approved.reduce(function (sum, review) { return sum + (Number(review.rating) || 0); }, 0) / approved.length
    : 0;
  if (average) average.textContent = averageValue.toFixed(1);
  if (averageStars) {
    averageStars.innerHTML = starMarkup(Math.round(averageValue));
    averageStars.setAttribute("role", "img");
    averageStars.setAttribute("aria-label", approved.length ? "Average rating " + averageValue.toFixed(1) + " out of 5" : "No approved ratings yet");
  }
  const bars = document.getElementById("ratingBars");
  if (bars) {
    bars.innerHTML = [5, 4, 3, 2, 1].map(function (score) {
      const amount = approved.filter(function (review) { return Number(review.rating) === score; }).length;
      const percentage = approved.length ? Math.round((amount / approved.length) * 100) : 0;
      return '<div class="rating-bar-row"><span>' + score + ' ★</span><progress class="bar-fill" max="100" value="' + percentage + '" aria-label="' + score + ' star reviews"></progress><span>' + amount + "</span></div>";
    }).join("");
  }
  renderPendingReviews();
}

function renderPendingReviews() {
  const list = document.getElementById("pendingReviewList");
  if (!list) return;
  const pending = getTestimonials().filter(function (review) { return review && review.status === "pending"; });
  if (!pending.length) {
    list.innerHTML = '<p class="pending-empty">No testimonials are waiting for approval.</p>';
    return;
  }
  list.innerHTML = pending.map(function (review) {
    return '<article class="pending-card"><div class="pending-head"><strong>' + escapeHtml(review.name || "Member") + " · " + starMarkup(Number(review.rating) || 0) + '</strong><time datetime="' + escapeHtml(review.date || "") + '">' + escapeHtml(formatDate(review.date)) + '</time></div><p class="pending-text">' + escapeHtml(review.review) + '</p><div class="pending-actions"><button class="approve-btn" type="button" data-review-action="approve" data-review-id="' + escapeHtml(review.id) + '">Approve &amp; publish</button><button class="reject-btn" type="button" data-review-action="reject" data-review-id="' + escapeHtml(review.id) + '">Reject</button></div></article>';
  }).join("");
}

function renderReviewForm(notice, noticeType) {
  const container = document.getElementById("reviewSubmitArea");
  if (!container) return;
  const member = getCurrentMember();
  selectedReviewRating = 0;
  if (!member) {
    container.innerHTML = '<div class="locked-card"><div class="lock-icon" aria-hidden="true"><svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="10" width="16" height="11" rx="2"/><path d="M8 10V7a4 4 0 0 1 8 0v3"/></svg></div><div><h3>Log in to submit a testimonial</h3><p>Only logged-in members can submit a testimonial. The member\'s name is retrieved automatically from their logged-in account.</p><div class="locked-actions"><a class="btn btn-primary" href="#join" data-join-tab="login">Log in</a><a class="btn btn-secondary" href="#join" data-join-tab="register">Register as a new member</a></div></div></div>';
    return;
  }
  const alertMarkup = notice ? '<div class="alert alert-' + (noticeType === "error" ? "error" : "success") + '" role="status"><svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" aria-hidden="true"><path d="m5 12 4 4L19 6"/></svg><span>' + escapeHtml(notice) + "</span></div>" : "";
  let starButtons = "";
  for (let value = 1; value <= 5; value += 1) {
    starButtons += '<button class="star-btn" type="button" data-rating="' + value + '" aria-label="' + value + ' out of 5 stars" aria-pressed="false">★</button>';
  }
  container.innerHTML = '<div class="logged-user-strip"><span class="avatar" aria-hidden="true">' + escapeHtml(initials(member.name)) + '</span><span>Reviewing as <strong>' + escapeHtml(member.name) + "</strong> · " + escapeHtml(member.admission) + "</span></div>" +
    alertMarkup +
    '<h3>Submit a Testimonial</h3><p>Only logged-in members can submit a testimonial. Your member name is retrieved automatically from your account.</p>' +
    '<form id="testimonialForm" novalidate>' +
    '<div class="form-field rating-field"><span class="field-label" id="ratingLabel">Star rating <span class="required-dot" aria-hidden="true">*</span></span><div class="star-picker" role="group" aria-labelledby="ratingLabel">' + starButtons + '</div><span class="field-error" id="reviewRatingError" data-error-for="reviewRating"></span></div>' +
    '<div class="form-field"><label for="reviewText">Your review <span class="required-dot" aria-hidden="true">*</span></label><textarea class="review-textarea" id="reviewText" name="reviewText" minlength="20" maxlength="600" required placeholder="What has Vibe Society meant to you? Share a specific moment or feeling..." aria-describedby="reviewHelp reviewTextError"></textarea><span class="field-help" id="reviewHelp">Between 20 and 600 characters. Please keep it respectful.</span><span class="field-error" id="reviewTextError" data-error-for="reviewText"></span><div class="character-count" id="reviewCharCount"><span>Minimum 20 characters</span><span>0 / 600</span></div></div>' +
    '<button class="btn btn-primary btn-wide review-submit-btn" type="submit">Submit for approval <span class="btn-arrow" aria-hidden="true">→</span></button>' +
    "</form><p class=\"form-note review-form-note\">Your review will appear after approval.</p>";
}

function setStarRating(value) {
  selectedReviewRating = Number(value) || 0;
  document.querySelectorAll("#testimonialForm [data-rating]").forEach(function (button) {
    const buttonValue = Number(button.getAttribute("data-rating"));
    button.classList.toggle("is-selected", buttonValue <= selectedReviewRating);
    button.setAttribute("aria-pressed", String(buttonValue === selectedReviewRating));
  });
  setFieldError("reviewRating", "");
}

function submitTestimonial(form) {
  const member = getCurrentMember();
  if (!member) {
    renderReviewForm("Please log in before submitting a testimonial.", "error");
    showToast("Log in to submit a review.", "error");
    return;
  }
  clearErrors(["reviewRating", "reviewText"]);
  const reviewText = form.reviewText.value.trim();
  let hasError = false;
  if (selectedReviewRating < 1 || selectedReviewRating > 5) {
    setFieldError("reviewRating", "Select a star rating from 1 to 5.");
    hasError = true;
  }
  if (reviewText.length < 20) {
    setFieldError("reviewText", "Your review needs at least 20 characters.");
    hasError = true;
  } else if (reviewText.length > 600) {
    setFieldError("reviewText", "Please keep your review to 600 characters or fewer.");
    hasError = true;
  }
  if (hasError) {
    showToast("Please check your review details.", "error");
    const firstInvalid = form.querySelector(".has-error input, .has-error textarea");
    if (firstInvalid) firstInvalid.focus();
    return;
  }
  const testimonials = getTestimonials();
  testimonials.push({
    id: generateId("review"),
    name: member.name,
    course: member.course,
    admission: member.admission,
    rating: selectedReviewRating,
    review: reviewText,
    date: new Date().toISOString(),
    status: "pending",
    sample: false
  });
  saveTestimonials(testimonials);
  renderTestimonials();
  renderReviewForm("Thank you. Your review has been submitted and will appear after approval in Testimonial approvals.", "success");
  showToast("Review submitted for approval.", "success");
  const moderation = document.getElementById("moderationPanel");
  if (moderation) {
    const summary = moderation.querySelector("summary");
    if (summary) summary.focus({ preventScroll: true });
  }
}

function handleReviewModeration(event) {
  const button = event.target.closest("[data-review-action]");
  if (!button) return;
  const action = button.getAttribute("data-review-action");
  const id = button.getAttribute("data-review-id");
  const testimonials = getTestimonials();
  const review = testimonials.find(function (item) { return item.id === id; });
  if (!review) return;
  if (action === "approve") {
    review.status = "approved";
    saveTestimonials(testimonials);
    renderTestimonials();
    showToast("Review approved and now publicly visible.", "success");
  } else if (action === "reject") {
    review.status = "rejected";
    saveTestimonials(testimonials);
    renderTestimonials();
    showToast("Review rejected. It remains hidden from public listings.", "success");
  }
}

function handleContact(event) {
  event.preventDefault();
  const form = event.target;
  const status = document.getElementById("contactStatus");
  const name = form.contactName.value.trim();
  const email = form.contactEmail.value.trim();
  const message = form.contactMessage.value.trim();
  if (!status) return;
  if (name.length < 2) {
    status.hidden = false;
    status.className = "alert alert-error form-status";
    status.textContent = "Please enter your name before checking the message.";
    return;
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    status.hidden = false;
    status.className = "alert alert-error form-status";
    status.textContent = "Please enter a valid email address.";
    return;
  }
  if (message.length < 10) {
    status.hidden = false;
    status.className = "alert alert-error form-status";
    status.textContent = "Add a message of at least 10 characters.";
    return;
  }
  const messages = readJson(STORAGE_KEYS.contactMessages, []);
  messages.push({
    id: generateId("message"),
    name: name,
    email: email,
    subject: form.contactSubject.value,
    message: message,
    date: new Date().toISOString()
  });
  storageSet(STORAGE_KEYS.contactMessages, JSON.stringify(messages));
  status.hidden = false;
  status.className = "alert alert-info form-status";
  status.textContent = "Thank you. Your message has been recorded. For a direct response, email vibeclub@gmail.com.";
  showToast("Message recorded. Email vibeclub@gmail.com for a direct response.", "success");
  form.reset();
}

const siteHeader = document.querySelector(".site-header");

function closeMobileNav() {
  if (!siteHeader) return;
  siteHeader.classList.remove("nav-open");
  const toggle = document.getElementById("menuToggle");
  if (toggle) {
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Open navigation menu");
    const label = toggle.querySelector(".menu-label");
    if (label) label.textContent = "Menu";
  }
}

function toggleMobileNav() {
  if (!siteHeader) return;
  const open = !siteHeader.classList.contains("nav-open");
  siteHeader.classList.toggle("nav-open", open);
  const toggle = document.getElementById("menuToggle");
  if (toggle) {
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
    const label = toggle.querySelector(".menu-label");
    if (label) label.textContent = open ? "Close" : "Menu";
  }
}

function currentRoute() {
  const hash = window.location.hash.replace(/^#/, "").trim();
  if (ROUTES.includes(hash)) return hash;
  if (hash) {
    const target = document.getElementById(hash);
    const parentView = target ? target.closest("[data-view]") : null;
    if (parentView) return parentView.getAttribute("data-view");
  }
  return "home";
}

function renderRoute() {
  const route = currentRoute();
  const hash = window.location.hash.replace(/^#/, "").trim();
  const hashTarget = hash ? document.getElementById(hash) : null;
  const isInPageTarget = Boolean(hashTarget && hashTarget.closest("[data-view]"));
  document.querySelectorAll("[data-view]").forEach(function (view) {
    view.classList.toggle("is-active", view.getAttribute("data-view") === route);
  });
  document.querySelectorAll("[data-nav]").forEach(function (link) {
    if (link.getAttribute("data-nav") === route) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  const footer = document.getElementById("siteFooter");
  if (footer) footer.hidden = route === "home";
  document.title = PAGE_TITLES[route] || PAGE_TITLES.home;
  document.body.setAttribute("data-current-route", route);
  closeMobileNav();
  if (route === "join" && requestedAuthTab) {
    setAuthTab(requestedAuthTab, { focusFirst: false });
    requestedAuthTab = null;
  }
  if (isInPageTarget) hashTarget.scrollIntoView({ behavior: "auto", block: "start" });
  else window.scrollTo({ top: 0, left: 0, behavior: "auto" });
}

function wireEvents() {
  const menuToggle = document.getElementById("menuToggle");
  if (menuToggle) menuToggle.addEventListener("click", toggleMobileNav);
  document.addEventListener("click", function (event) {
    const skipLink = event.target.closest(".skip-link");
    if (skipLink) {
      event.preventDefault();
      const main = document.getElementById("mainContent");
      if (main) {
        main.setAttribute("tabindex", "-1");
        main.focus({ preventScroll: true });
        main.scrollIntoView({ behavior: "auto", block: "start" });
      }
      return;
    }
    const logoutButton = event.target.closest("[data-logout]");
    if (logoutButton) { event.preventDefault(); logoutMember(); return; }
    const joinTab = event.target.closest("[data-join-tab]");
    if (joinTab) {
      requestedAuthTab = joinTab.getAttribute("data-join-tab");
      if (currentRoute() === "join" && !document.getElementById("view-join").hidden) {
        setAuthTab(requestedAuthTab);
        requestedAuthTab = null;
      }
    }
    const authSwitch = event.target.closest("[data-auth-switch]");
    if (authSwitch) { setAuthTab(authSwitch.getAttribute("data-auth-switch")); return; }
    const passwordToggle = event.target.closest("[data-password-toggle]");
    if (passwordToggle) {
      const input = document.getElementById(passwordToggle.getAttribute("data-password-toggle"));
      if (input) {
        const showing = input.type === "text";
        input.type = showing ? "password" : "text";
        passwordToggle.textContent = showing ? "Show" : "Hide";
        passwordToggle.setAttribute("aria-label", showing ? "Show password" : "Hide password");
      }
      return;
    }
    const starButton = event.target.closest("#testimonialForm [data-rating]");
    if (starButton) { setStarRating(starButton.getAttribute("data-rating")); return; }
    if (event.target.closest("#pendingReviewList")) { handleReviewModeration(event); return; }
    if (event.target.closest(".nav-links a") || event.target.closest(".brand")) closeMobileNav();
    if (siteHeader && siteHeader.classList.contains("nav-open") && !siteHeader.contains(event.target)) closeMobileNav();
  });
  document.addEventListener("submit", function (event) {
    if (event.target.id === "registerForm") handleRegistration(event);
    else if (event.target.id === "loginForm") handleLogin(event);
    else if (event.target.id === "testimonialForm") { event.preventDefault(); submitTestimonial(event.target); }
    else if (event.target.id === "contactForm") handleContact(event);
  });
  document.addEventListener("input", function (event) {
    if (event.target.id === "reviewText") {
      const count = document.getElementById("reviewCharCount");
      if (count) {
        const length = event.target.value.length;
        const second = count.querySelector("span:last-child");
        if (second) second.textContent = length + " / 600";
        count.classList.toggle("over-limit", length > 600);
      }
    }
    const wrapper = event.target.closest(".form-field");
    if (wrapper && wrapper.classList.contains("has-error")) {
      wrapper.classList.remove("has-error");
      const error = wrapper.querySelector(".field-error");
      if (error) { error.textContent = ""; error.hidden = true; }
      event.target.removeAttribute("aria-invalid");
    }
  });
  const authTabs = document.querySelector(".auth-tabs");
  if (authTabs) {
    authTabs.addEventListener("keydown", function (event) {
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      const nextTab = event.target.id === "registerTab" ? "login" : "register";
      setAuthTab(nextTab, { focusFirst: false });
      const targetButton = document.getElementById(nextTab === "login" ? "loginTab" : "registerTab");
      if (targetButton) targetButton.focus();
    });
  }
  document.addEventListener("keydown", function (event) { if (event.key === "Escape") closeMobileNav(); });
  window.addEventListener("hashchange", renderRoute);
  window.addEventListener("storage", function (event) {
    if (!event.key || Object.values(STORAGE_KEYS).includes(event.key)) {
      renderMembers();
      renderTestimonials();
      refreshAuthState();
    }
  });
}

function init() {
  renderStats();
  renderMembers();
  renderTestimonials();
  refreshAuthState();
  wireEvents();
  renderRoute();
  const year = document.getElementById("footerYear");
  if (year) year.textContent = String(new Date().getFullYear());
  if (currentRoute() === "join") setAuthTab("register", { focusFirst: false });
}

document.addEventListener("DOMContentLoaded", function () {
  document.documentElement.classList.add("vibe-ready");
  document.querySelectorAll(".about-social-icons li, .social-platforms li").forEach(function (item) {
    item.setAttribute("tabindex", "0");
  });
  init();
});
