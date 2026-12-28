"use strict";
const screens = ["card", "profile", "work", "cv", "connect", "guestbook"];
const navLinks = document.querySelectorAll("[data-nav]");
const toast = document.getElementById("toast");
let timer;
function notify(message) {
  clearTimeout(timer);
  toast.textContent = message;
  toast.classList.add("visible");
  timer = setTimeout(() => toast.classList.remove("visible"), 3000);
}
const screenTitles = {
  card: "My Card", profile: "My Profile", work: "My Work",
  cv: "CV", connect: "Connect", guestbook: "Guestbook"
};
function navigate(moveFocus = false) {
  const requested = location.hash.slice(1);
  const active = screens.includes(requested) ? requested : "card";
  screens.forEach(id => document.getElementById(id).hidden = id !== active);
  navLinks.forEach(link => {
    if (link.dataset.nav === active) link.setAttribute("aria-current", "page");
    else link.removeAttribute("aria-current");
  });
  document.title = screenTitles[active] + " | by chintaseri.";
  if (moveFocus) {
    const heading = document.getElementById(active + "-title");
    if (heading) heading.focus({ preventScroll: true });
  }
  window.scrollTo({ top: 0, left: 0, behavior: "instant" });
}
window.addEventListener("hashchange", () => {
  const dialog = document.getElementById("project-dialog");
  if (dialog.open) closeProject();
  navigate(true);
});
navigate();

const moreButton = document.getElementById("read-more");
const moreBio = document.getElementById("more-bio");
moreButton.addEventListener("click", () => {
  const expanded = moreButton.getAttribute("aria-expanded") === "true";
  moreBio.hidden = expanded;
  moreButton.setAttribute("aria-expanded", String(!expanded));
  moreButton.textContent = expanded ? "Read more +" : "Read less −";
});

const EMAIL = "chintaseri04@yahoo.com";
document.getElementById("copy-email").addEventListener("click", async () => {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(EMAIL);
    } else {
      const field = document.createElement("textarea");
      field.value = EMAIL;
      field.style.position = "fixed";
      field.style.opacity = "0";
      document.body.appendChild(field);
      field.select();
      const copied = document.execCommand("copy");
      field.remove();
      if (!copied) throw new Error("Copy unavailable");
    }
    notify("Email copied to clipboard.");
  } catch {
    notify("Unable to copy automatically. Please select the email address to copy.");
  }
});

function downloadContact() {
  const vcard = [
    "BEGIN:VCARD", "VERSION:3.0",
    "N:;Chinta Seri Binti Muhd Shaharin;;;",
    "FN:Chinta Seri Binti Muhd Shaharin",
    "TITLE:Interactive Media Student & Creative Enthusiast",
    "ORG:Universiti Malaysia Perlis",
    "EMAIL;TYPE=INTERNET:" + EMAIL,
    "TEL;TYPE=CELL:+601131802612",
    "URL:https://www.instagram.com/chintaaserii/",
    "END:VCARD"
  ].join("\r\n") + "\r\n";
  const url = URL.createObjectURL(new Blob([vcard], {type:"text/vcard;charset=utf-8"}));
  const link = document.createElement("a");
  link.href = url;
  link.download = "chinta-seri.vcf";
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  notify("Contact file downloaded.");
}
document.querySelectorAll("[data-save]").forEach(btn => btn.addEventListener("click", downloadContact));

const CARD_URL = "https://by-chintaseri.shiningsycamore8.chatgpt.site";
async function copyLink() {
  try {
    await navigator.clipboard.writeText(CARD_URL);
    notify("Card link copied.");
  } catch {
    window.prompt("Copy this digital card link:", CARD_URL);
  }
}
document.getElementById("copy-card-link").addEventListener("click", copyLink);
document.getElementById("share-card").addEventListener("click", async () => {
  if (navigator.share) {
    try { await navigator.share({title:"by chintaseri.",text:"Chinta Seri's digital business card",url:CARD_URL}); }
    catch (error) { if (error.name !== "AbortError") copyLink(); }
  } else copyLink();
});

document.querySelectorAll("[data-filter]").forEach(button => {
  button.addEventListener("click", () => {
    const category = button.dataset.filter;
    document.querySelectorAll("[data-filter]").forEach(item => item.setAttribute("aria-pressed", String(item === button)));
    document.querySelectorAll("[data-category]").forEach(card => { card.hidden = category !== "all" && card.dataset.category !== category; });
  });
});

const projects = {
  business: { title:"by chintaseri.", type:"CURRENT STUDENT PROJECT", description:"A mobile-first digital business card that introduces Chinta Seri and lets visitors explore her profile, creative interests and contact details.", focus:["Responsive interface and consistent visual identity","Functional screen navigation and expandable information","vCard contact download, email copying and sharing"], medium:"HTML, CSS & JavaScript", link:true, caseStudy:[
    ["Problem", "A conventional business card offers limited space for a student profile, work samples and contact actions."],
    ["Role", "Individual Mobile Application Development project."],
    ["Tools", "HTML, CSS and JavaScript."],
    ["Process", "Organised information into five screens, designed a consistent mobile-first interface and implemented navigation, filters and contact actions."],
    ["Result", "A responsive digital business card with project links, an original downloadable CV and a vCard export."],
    ["Learning focus", "Responsive layout, accessible navigation and event handling."]
  ] },
  uiux: {
    title: "Campus Bite",
    type: "UI/UX DESIGN · GROUP PROJECT",
    description: "An interactive campus food ordering app concept for students to discover meals and order from campus cafeterias.",
    focus: ["Food discovery and search", "Mobile interface design", "Interactive prototyping and navigation"],
    medium: "Figma",
    link: "https://www.figma.com/proto/W0T7BED46aPl55CltWf5Aj/Untitled?node-id=1-592&p=f&t=oiWIkIVxwO89XHwi-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=1%3A2&show-proto-sidebar=1",
    label: "View interactive prototype",
    gallery: [
      {src:"projects/campus-home.webp", caption:"Home screen — search, food categories and recent orders", type:"phone"},
      {src:"projects/campus-splash.webp", caption:"Splash screen and Campus Bite visual identity", type:"phone"}
    ],
    caseStudy: [
      ["Problem", "Students need a convenient way to discover campus food and navigate the ordering experience."],
      ["My contribution", "Contributed ideas, interface design and the low-fidelity prototype."],
      ["Tools", "Figma."],
      ["Process", "The group developed a mobile food-ordering concept, created the visual identity and designed interactive screens for browsing and ordering."],
      ["Result", "A clickable prototype featuring food discovery, categories, recent orders and mobile navigation."],
      ["Learning focus", "Interface hierarchy, user flows and interactive prototyping."]
    ]
  },
  development: {
    title: "Frontier Escape: Sheriff's Badge Quest",
    type: "INTERACTIVE 3D & VR GAME DEVELOPMENT · GROUP PROJECT",
    description: "A Western-themed VR escape room where players explore a frontier town, collect three Sheriff's Badges, solve interactions and unlock the exit gate.",
    focus: ["3D environment and level design", "Game interaction mechanics", "Lighting, audio and UI", "AR portfolio integration"],
    medium: "Blender, Unity and C# (group project tools)",
    link: "https://drive.google.com/drive/u/0/mobile/folders/14kpRXwhecn-Pwjke6DXSPDqTUDKwL6jx",
    label: "View project files",
    gallery: [
      {src:"projects/frontier-jail.jpg",caption:"Jail cell spawn area"},
      {src:"projects/frontier-office.jpg",caption:"Sheriff's office"},
      {src:"projects/frontier-stable.jpg",caption:"Stable area"},
      {src:"projects/frontier-badge.jpg",caption:"Hidden sheriff badge"},
      {src:"projects/frontier-collection.jpg",caption:"Badge collection box"},
      {src:"projects/frontier-gate.jpg",caption:"Main exit gate"}
    ],
    caseStudy: [
      ["Problem", "Develop a clear and immersive VR escape level suitable for students, casual players and beginner VR users."],
      ["My contribution", "Contributed ideas and design to the group VR escape room project."],
      ["Tools", "Blender, Unity and C#; AR integration for the creative portfolio."],
      ["Process", "The team designed the Western environment and assets, arranged the level in Unity, added colliders and interaction scripts, created UI prompts and tested gameplay."],
      ["Result", "A VR escape level with three collectible badges, lantern interactions, a collection mechanism and an unlockable gate."],
      ["Learning focus", "Asset consistency, scale, collider placement, interaction clarity and preparing models for AR."]
    ]
  },
  jiwa: {
    "title": "Jiwa Langkawi — Corporate Tourism Website",
    "type": "WEB DESIGN & DEVELOPMENT · GROUP PROJECT · 2025",
    "description": "A corporate-style tourism website that brings Langkawi’s attractions, activities, local cuisine, transport and travel information together in one place.",
    "focus": [
      "Web development and consistent navigation",
      "Team leadership and project coordination",
      "Information architecture and visual layout"
    ],
    "medium": "HTML, CSS, JavaScript and GitHub Pages",
    "link": "https://sazlinnazira.github.io/assignment-group/index.html",
    "label": "Visit website",
    "gallery": [
      {
        "src": "projects/jiwa-about.webp",
        "caption": "About Langkawi — high-fidelity design"
      },
      {
        "src": "projects/jiwa-activities.webp",
        "caption": "Top activities — high-fidelity design"
      },
      {
        "src": "projects/jiwa-map.webp",
        "caption": "Location and travel information"
      },
      {
        "src": "projects/jiwa-tips.webp",
        "caption": "Travel tips — high-fidelity design"
      },
      {
        "src": "projects/jiwa-wireframe.webp",
        "caption": "Early low-fidelity wireframe"
      }
    ],
    "caseStudy": [
      [
        "Problem",
        "Langkawi tourism information was scattered across different sources, making it difficult to find in one place."
      ],
      [
        "My contribution",
        "I led the group and developed the website."
      ],
      [
        "Tools",
        "HTML, CSS, JavaScript and GitHub Pages."
      ],
      [
        "Process",
        "The project progressed through planning, low- and high-fidelity prototypes, front-end development, desktop browser testing and deployment."
      ],
      [
        "Result",
        "An informational website with dedicated pages for attractions, activities, food, transport, travel tips and more. The project report documents deployment via GitHub Pages."
      ],
      [
        "Learning focus",
        "Team leadership, front-end development and deployment. The report identifies mobile responsiveness as an area for further improvement."
      ]
    ]
  },
  photography: {
    "title": "Photography — The Art of Composition",
    "type": "PHOTOGRAPHY FOR INTERACTIVE MEDIA · INDIVIDUAL ASSIGNMENT",
    "description": "An individual photography collection of 39 photographs exploring 13 compositional techniques through nature, architecture, everyday scenes and visual storytelling. The gallery presents selected photographs from the assignment.",
    "focus": [
      "Intentional composition and subject emphasis",
      "Lines, colour, balance and visual patterns",
      "Creative viewpoints and framing"
    ],
    "medium": "Photography · Visual composition",
    "gallery": [
      {
        "src": "projects/photo-under-lights.webp",
        "caption": "Under the Lights — rule of thirds"
      },
      {
        "src": "projects/photo-rain-fronds.webp",
        "caption": "Rain-Kissed Fronds — simplification"
      },
      {
        "src": "projects/photo-bloom.webp",
        "caption": "The Singular Bloom — simplification"
      },
      {
        "src": "projects/photo-alleyway.webp",
        "caption": "Alleyway Ascent — leading lines"
      },
      {
        "src": "projects/photo-blue-steps.webp",
        "caption": "Blue Steps, Yellow Anchors — horizontal lines"
      },
      {
        "src": "projects/photo-orange-ribs.webp",
        "caption": "Orange Ribs — vertical lines"
      },
      {
        "src": "projects/photo-luminous-ascent.webp",
        "caption": "Luminous Ascent — diagonal lines"
      },
      {
        "src": "projects/photo-fisher.webp",
        "caption": "Solitary Fisher — space to move"
      },
      {
        "src": "projects/photo-rooftop.webp",
        "caption": "Rooftop Geometry — visual balance"
      },
      {
        "src": "projects/photo-urban-canvas.webp",
        "caption": "Urban Canvas — creative use of colours"
      },
      {
        "src": "projects/photo-hexagonal.webp",
        "caption": "Hexagonal Glow — symmetry and patterns"
      },
      {
        "src": "projects/photo-twin-towers.webp",
        "caption": "Twin Towers Ascent — viewpoint"
      },
      {
        "src": "projects/photo-paddy-window.webp",
        "caption": "Paddy Field Window — framing"
      }
    ],
    "caseStudy": [
      [
        "Objective",
        "Explore how intentional composition transforms everyday scenes into expressive visual stories."
      ],
      [
        "My contribution",
        "I completed this assignment individually, capturing and analysing the photographs myself."
      ],
      [
        "Process",
        "Captured three photographs for each of 13 compositional techniques, experimenting with subject placement, viewpoint, lines, space and framing."
      ],
      [
        "Result",
        "A collection of 39 photographs, accompanied by written analysis explaining how each composition guides the viewer’s eye."
      ],
      [
        "Learning focus",
        "Observation, visual balance, subject emphasis and communicating ideas through photography."
      ]
    ]
  },
  motion: {
    title: "like JENNIE — Kinetic Typography",
    type: "MOTION GRAPHICS · ACADEMIC ASSIGNMENT",
    description: "A 50-second kinetic typography lyric video created in Adobe After Effects, exploring bold animated text and visual synchronization with music.",
    focus: ["Text and keyframe animation", "Rhythm and audio synchronization", "Composition and transitions"],
    medium: "Adobe After Effects",
    video: "projects/kinetic-typography.mp4",
    poster: "projects/motion-thumb.jpg",
    gallery: [{src:"projects/motion-process.webp",caption:"Behind the scenes — Adobe After Effects composition"}],
    caseStudy: [
      ["Problem", "Translate a song's rhythm and lyrics into an engaging kinetic typography video."],
      ["Role", "Motion graphics student assignment."],
      ["Tools", "Adobe After Effects."],
      ["Process", "Assembled the composition, animated typography, adjusted timing to the music and exported the final video."],
      ["Result", "A 50-second lyric video combining animated text and edited visuals."],
      ["Learning focus", "Keyframe timing, visual rhythm, typography and composition."]
    ]
  }
};
const projectDialog = document.getElementById("project-dialog");
const projectMedia = document.getElementById("project-media");
function showProjectMedia(project) {
  pauseProjectVideo();
  projectMedia.replaceChildren();
  projectMedia.hidden = !project.video && !project.gallery;
  if (project.video) {
    const video = document.createElement("video");
    video.controls = true;
    video.preload = "metadata";
    video.playsInline = true;
    video.src = project.video;
    video.poster = project.poster;
    video.setAttribute("aria-label", "like JENNIE kinetic typography video");
    projectMedia.append(video);
    const credit = document.createElement("p");
    credit.className = "media-credit";
    credit.textContent = "Academic motion graphics assignment. Music and source footage credited to JENNIE and their respective rights holders.";
    projectMedia.append(credit);
  }
  if (project.gallery) {
    const gallery = document.createElement("div");
    gallery.className = "project-gallery";
    project.gallery.forEach(item => {
      const figure = document.createElement("figure");
      if (item.type === "phone") figure.className = "gallery-phone";
      const image = document.createElement("img");
      image.src = item.src;
      image.alt = item.caption;
      image.loading = "lazy";
      const caption = document.createElement("figcaption");
      caption.textContent = item.caption;
      figure.append(image, caption);
      gallery.append(figure);
    });
    projectMedia.append(gallery);
  }
}
function pauseProjectVideo() {
  const video = projectMedia.querySelector("video");
  if (video) video.pause();
}
function closeProject() {
  pauseProjectVideo();
  if (projectDialog.open) projectDialog.close();
}
projectDialog.addEventListener("close", pauseProjectVideo);
const projectLink = document.getElementById("project-dialog-link");
function openProject(id) {
  const project = projects[id];
  if (!project) return;
  document.getElementById("project-dialog-title").textContent = project.title;
  document.getElementById("project-dialog-type").textContent = project.type;
  document.getElementById("project-dialog-description").textContent = project.description;
  document.getElementById("project-dialog-medium").textContent = project.medium;
  const focus = document.getElementById("project-dialog-focus");
  focus.replaceChildren(...project.focus.map(text => { const li = document.createElement("li"); li.textContent = text; return li; }));
  const caseStudy = document.getElementById("case-study");
  const caseStudyList = document.getElementById("case-study-list");
  caseStudyList.replaceChildren();
  caseStudy.hidden = !project.caseStudy;
  if (project.caseStudy) {
    for (const [label, detail] of project.caseStudy) {
      const term = document.createElement("dt");
      const description = document.createElement("dd");
      term.textContent = label;
      description.textContent = detail;
      caseStudyList.append(term, description);
    }
  }
  showProjectMedia(project);
  projectLink.hidden = !project.link;
  if (typeof project.link === "string") {
    projectLink.href = project.link;
    projectLink.target = "_blank";
    projectLink.rel = "noopener noreferrer";
    projectLink.textContent = project.label;
  } else {
    projectLink.href = "#card";
    projectLink.removeAttribute("target");
    projectLink.removeAttribute("rel");
    projectLink.textContent = "Open digital card";
  }
  projectDialog.scrollTop = 0;
  projectDialog.showModal();
}
document.querySelectorAll("[data-project]").forEach(button => button.addEventListener("click", () => openProject(button.dataset.project)));
document.getElementById("close-project").addEventListener("click", closeProject);
projectDialog.addEventListener("click", event => { if (event.target === projectDialog) closeProject(); });
projectLink.addEventListener("click", closeProject);


// Guestbook CRUD — local demo storage for the mobile app assignment.
// For messages shared between different visitors/devices, connect a backend database.
const GUESTBOOK_KEY = "byChintaseriGuestbook_v1";
const guestbookForm = document.getElementById("guestbook-form");
const guestName = document.getElementById("guest-name");
const guestMessage = document.getElementById("guest-message");
const guestList = document.getElementById("guestbook-list");
const guestCount = document.getElementById("guestbook-count");
const guestStatus = document.getElementById("guestbook-status");
const guestSubmit = document.getElementById("guest-submit");
const guestCancel = document.getElementById("guest-cancel");
let editingGuestId = null;

function getGuestMessages() {
  try {
    const saved = JSON.parse(localStorage.getItem(GUESTBOOK_KEY) || "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}
function saveGuestMessages(messages) {
  try {
    localStorage.setItem(GUESTBOOK_KEY, JSON.stringify(messages));
    return true;
  } catch {
    guestStatus.textContent = "Unable to save messages on this device.";
    return false;
  }
}
function renderGuestMessages() {
  const messages = getGuestMessages();
  guestList.replaceChildren();
  guestCount.textContent = `${messages.length} ${messages.length === 1 ? "message" : "messages"}`;
  if (!messages.length) {
    const empty = document.createElement("p");
    empty.className = "guestbook-empty";
    empty.textContent = "No messages yet. Be the first to leave one!";
    guestList.append(empty);
    return;
  }
  messages.slice().reverse().forEach(message => {
    const item = document.createElement("article");
    item.className = "guest-message-card";
    const heading = document.createElement("div");
    heading.className = "guest-message-heading";
    const name = document.createElement("h3");
    name.textContent = message.name;
    const date = document.createElement("time");
    date.textContent = new Date(message.updatedAt || message.createdAt).toLocaleDateString(undefined, {day:"numeric",month:"short",year:"numeric"});
    heading.append(name, date);
    const body = document.createElement("p");
    body.textContent = message.message;
    const actions = document.createElement("div");
    actions.className = "guest-message-actions";
    const edit = document.createElement("button");
    edit.type = "button";
    edit.className = "text-button";
    edit.textContent = "Edit";
    edit.addEventListener("click", () => startGuestEdit(message.id));
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "text-button guest-delete";
    remove.textContent = "Delete";
        remove.addEventListener("click", () => askDeleteGuest(message.id));
    actions.append(edit, remove);
    item.append(heading, body, actions);
        guestList.append(makeSwipeable(item, message.id));
  });
}
// Swipe left to delete, with a confirmation popup.
const deleteDialog = document.getElementById("deleteDialog");
let pendingDeleteId = null;

function askDeleteGuest(id) {
  pendingDeleteId = id;
  deleteDialog.showModal();
}

function makeSwipeable(content, id) {
  const wrapper = document.createElement("div");
  wrapper.className = "guestbook-item";
  const swipeButton = document.createElement("button");
  swipeButton.type = "button";
  swipeButton.className = "swipe-delete";
  swipeButton.textContent = "Delete";
  swipeButton.tabIndex = -1;
  swipeButton.addEventListener("click", () => askDeleteGuest(id));
  content.classList.add("guestbook-content");
  wrapper.append(swipeButton, content);

  let startX = 0, offset = 0, position = 0, dragging = false;
  const moveTo = x => { content.style.transform = `translateX(${x}px)`; };

  content.addEventListener("pointerdown", event => {
    if (event.target.closest("button")) return;
    dragging = true;
    startX = event.clientX;
    position = offset;
    content.style.transition = "none";
    content.setPointerCapture(event.pointerId);
  });
  content.addEventListener("pointermove", event => {
    if (!dragging) return;
    position = Math.min(0, Math.max(offset + event.clientX - startX, -85));
    moveTo(position);
  });
  const finish = () => {
    if (!dragging) return;
    dragging = false;
    offset = position < -40 ? -85 : 0;
    content.style.transition = "";
    moveTo(offset);
  };
  content.addEventListener("pointerup", finish);
  content.addEventListener("pointercancel", finish);
  return wrapper;
}

document.getElementById("cancelDelete").addEventListener("click", () => deleteDialog.close());
document.getElementById("confirmDelete").addEventListener("click", () => {
  if (pendingDeleteId !== null) deleteGuestMessage(pendingDeleteId);
  deleteDialog.close();
});
deleteDialog.addEventListener("close", () => { pendingDeleteId = null; });
function resetGuestForm() {
  editingGuestId = null;
  guestbookForm.reset();
  guestSubmit.textContent = "Post message";
  guestCancel.hidden = true;
}
function startGuestEdit(id) {
  const message = getGuestMessages().find(item => item.id === id);
  if (!message) return;
  editingGuestId = id;
  guestName.value = message.name;
  guestMessage.value = message.message;
  guestSubmit.textContent = "Save changes";
  guestCancel.hidden = false;
  guestStatus.textContent = "Editing your selected message.";
  guestName.focus();
}
function deleteGuestMessage(id) {
  const remaining = getGuestMessages().filter(item => item.id !== id);
  if (!saveGuestMessages(remaining)) return;
  if (editingGuestId === id) resetGuestForm();
  guestStatus.textContent = "Message deleted.";
  renderGuestMessages();
}
guestbookForm.addEventListener("submit", event => {
  event.preventDefault();
  const name = guestName.value.trim();
  const message = guestMessage.value.trim();
  if (!name || !message) {
    guestStatus.textContent = "Please enter your name and message.";
    return;
  }
  const messages = getGuestMessages();
  const now = new Date().toISOString();
  if (editingGuestId) {
    const index = messages.findIndex(item => item.id === editingGuestId);
    if (index < 0) {
      guestStatus.textContent = "That message could not be found. Please post it again.";
      resetGuestForm();
      return;
    }
    messages[index] = {...messages[index], name, message, updatedAt: now};
  } else {
    messages.push({id: (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : String(Date.now()) + Math.random().toString(16).slice(2), name, message, createdAt: now});
  }
  if (saveGuestMessages(messages)) {
    guestStatus.textContent = editingGuestId ? "Your message has been updated." : "Your message has been posted.";
    resetGuestForm();
    renderGuestMessages();
  }
});
guestCancel.addEventListener("click", () => {
  resetGuestForm();
  guestStatus.textContent = "Edit cancelled.";
});
renderGuestMessages();
