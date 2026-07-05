/**
 * Innovative Circle — Course Detail Page
 * Reads ?course=key from the URL and populates the page.
 */

const COURSES = {
  "data-science-pro": {
    title: "Data Science Pro",
    subtitle: "Live online class via Telegram",
    isLive: true,
    telegramUsername: "@innovativecircle",
    whatYoullLearn: [
      "Master Python fundamentals for data analysis",
      "Write powerful SQL queries to work with databases",
      "Use Pandas and NumPy for real-world datasets",
      "Build and present data visualisations",
    ],
    duration: "6 Weeks",
    investment: "N15,000",
    paymentNote: "Payment required only after application is approved",
    warning: "This is a live course featuring real-time, interactive classes — not a pre-recorded or self-paced course.",
    whatsappLink: "https://wa.me/2347064820919",
    telegramLink: "https://t.me/innovativecircle",
  },

  "fullstack-react": {
    title: "Fullstack React",
    subtitle: "Live online class via Telegram",
    isLive: true,
    telegramUsername: "@innovativecircle",
    whatYoullLearn: [
      "Build modern UIs with React and component-based architecture",
      "Connect a Node.js backend with REST APIs",
      "Manage state with Context API and hooks",
      "Deploy full-stack apps to the web",
    ],
    duration: "8 Weeks",
    investment: "N18,000",
    paymentNote: "Payment required only after application is approved",
    warning: "This is a live course featuring real-time, interactive classes — not a pre-recorded or self-paced course.",
    whatsappLink: "https://wa.me/2347064820919",
    telegramLink: "https://t.me/innovativecircle",
  },

  "frontend-dev": {
    title: "Frontend Development",
    subtitle: "Live online class via Telegram",
    isLive: true,
    telegramUsername: "@innovativecircle",
    whatYoullLearn: [
      "Master HTML5 and CSS3 from the ground up",
      "Build interactive UIs with vanilla JavaScript",
      "Learn responsive design and mobile-first layouts",
      "Get introduced to React for modern frontend development",
    ],
    duration: "6 Weeks",
    investment: "N18,000",
    paymentNote: "Payment required only after application is approved",
    warning: "This is a live course featuring real-time, interactive classes — not a pre-recorded or self-paced course.",
    whatsappLink: "https://wa.me/2347064820919",
    telegramLink: "https://t.me/innovativecircle",
  },

  "uiux-masterclass": {
    title: "UI/UX Masterclass",
    subtitle: "Live online class via Telegram",
    isLive: true,
    telegramUsername: "@innovativecircle",
    whatYoullLearn: [
      "Master the fundamentals of UI/UX design",
      "Build a real project with step-by-step guidance",
      "Create wireframes and interactive prototypes in Figma",
      "Get personalised feedback during live sessions",
    ],
    duration: "4 Weeks",
    investment: "N12,000",
    paymentNote: "Payment required only after application is approved",
    warning: "This is a live course featuring real-time, interactive classes — not a pre-recorded or self-paced course.",
    whatsappLink: "https://wa.me/2347064820919",
    telegramLink: "https://t.me/innovativecircle",
  },

  "cloud-infrastructure": {
    title: "Cloud Infrastructure",
    subtitle: "Self-paced online course",
    isLive: false,
    telegramUsername: "@innovativecircle",
    whatYoullLearn: [
      "Deploy and manage services on AWS",
      "Containerise applications with Docker",
      "Orchestrate containers using Kubernetes",
      "Understand CI/CD pipelines and DevOps practices",
    ],
    duration: "10 Weeks",
    investment: "N25,000",
    paymentNote: "One-time payment, lifetime access",
    warning: null,
    whatsappLink: "https://wa.me/2347064820919",
    telegramLink: "https://t.me/innovativecircle",
  },

  "cyber-security-essentials": {
    title: "Cyber Security Essentials",
    subtitle: "Self-paced online course",
    isLive: false,
    telegramUsername: "@innovativecircle",
    whatYoullLearn: [
      "Understand core network security concepts",
      "Practice ethical hacking and penetration testing",
      "Set up firewalls and intrusion detection systems",
      "Identify and respond to real-world threats",
    ],
    duration: "8 Weeks",
    investment: "N20,000",
    paymentNote: "One-time payment, lifetime access",
    warning: null,
    whatsappLink: "https://wa.me/2347064820919",
    telegramLink: "https://t.me/innovativecircle",
  },

  "mobile-app-dev": {
    title: "Mobile App Dev",
    subtitle: "Live online class via Telegram",
    isLive: true,
    telegramUsername: "@innovativecircle",
    whatYoullLearn: [
      "Build cross-platform apps with React Native",
      "Work with device APIs: camera, GPS, notifications",
      "Publish apps to the App Store and Google Play",
      "Handle state management in mobile apps",
    ],
    duration: "8 Weeks",
    investment: "N18,000",
    paymentNote: "Payment required only after application is approved",
    warning: "This is a live course featuring real-time, interactive classes — not a pre-recorded or self-paced course.",
    whatsappLink: "https://wa.me/2347064820919",
    telegramLink: "https://t.me/innovativecircle",
  },

  "ai-machine-learning": {
    title: "AI & Machine Learning",
    subtitle: "Self-paced online course",
    isLive: false,
    telegramUsername: "@innovativecircle",
    whatYoullLearn: [
      "Understand how neural networks learn",
      "Build and train models with TensorFlow",
      "Apply ML to real datasets and problems",
      "Explore deep learning and computer vision",
    ],
    duration: "12 Weeks",
    investment: "N30,000",
    paymentNote: "One-time payment, lifetime access",
    warning: null,
    whatsappLink: "https://wa.me/2347064820919",
    telegramLink: "https://t.me/innovativecircle",
  },

  "digital-marketing": {
    title: "Digital Marketing",
    subtitle: "Self-paced online course",
    isLive: false,
    telegramUsername: "@innovativecircle",
    whatYoullLearn: [
      "Run and optimise Google and Meta ad campaigns",
      "Grow organic traffic with SEO best practices",
      "Build a content strategy that converts",
      "Track and analyse campaign performance",
    ],
    duration: "5 Weeks",
    investment: "N10,000",
    paymentNote: "One-time payment, lifetime access",
    warning: null,
    whatsappLink: "https://wa.me/2347064820919",
    telegramLink: "https://t.me/innovativecircle",
  },

  "web3-blockchain": {
    title: "Web3 & Blockchain",
    subtitle: "Live online class via Telegram",
    isLive: true,
    telegramUsername: "@innovativecircle",
    whatYoullLearn: [
      "Understand blockchain fundamentals and how Ethereum works",
      "Write and deploy smart contracts with Solidity",
      "Build and interact with decentralised applications (dApps)",
      "Explore DeFi, NFTs, and the Web3 ecosystem",
    ],
    duration: "8 Weeks",
    investment: "N28,000",
    paymentNote: "Payment required only after application is approved",
    warning: "This is a live course featuring real-time, interactive classes — not a pre-recorded or self-paced course.",
    whatsappLink: "https://wa.me/2347064820919",
    telegramLink: "https://t.me/innovativecircle",
  },

  "advanced-branding": {
    title: "Advanced Branding",
    subtitle: "Self-paced online course",
    isLive: false,
    telegramUsername: "@innovativecircle",
    whatYoullLearn: [
      "Develop a complete visual identity from scratch",
      "Master typography and colour theory for branding",
      "Design logos that communicate brand values",
      "Build a professional brand guidelines document",
    ],
    duration: "5 Weeks",
    investment: "N14,000",
    paymentNote: "One-time payment, lifetime access",
    warning: null,
    whatsappLink: "https://wa.me/2347064820919",
    telegramLink: "https://t.me/innovativecircle",
  },
};

/* ─── Smart back button ─────────────────────────────── */
function setupBackButton() {
  const backBtn = document.querySelector('.cp-back');
  if (!backBtn) return;

  backBtn.addEventListener('click', (e) => {
    e.preventDefault();
    if (document.referrer && document.referrer !== window.location.href) {
      history.back();
    } else {
      location.href = 'course.html';
    }
  });
}

/* ─── Helper: get ?course= from URL ─── */
function getCourseKey() {
  const params = new URLSearchParams(window.location.search);
  return params.get("course");
}

/* ─── Populate the page ─── */
function populatePage(data) {
  document.title = data.title + " — Innovative Circle";

  const badge = document.getElementById("cp-live-badge");
  if (data.isLive) badge.style.display = "inline-flex";

  document.getElementById("cp-title").textContent = data.title;
  document.getElementById("cp-subtitle").textContent = data.subtitle;

  const learnList = document.getElementById("cp-learn-list");
  data.whatYoullLearn.forEach(point => {
    const li = document.createElement("li");
    li.textContent = point;
    learnList.appendChild(li);
  });

  document.getElementById("cp-duration").textContent = data.duration;
  document.getElementById("cp-price").textContent = data.investment;
  document.getElementById("cp-payment-note").textContent = data.paymentNote;
  document.getElementById("cp-telegram-username").textContent = data.telegramUsername;

  const joinSteps = document.getElementById("cp-join-steps");
  const steps = [
    "Open Telegram",
    `DM ${data.telegramUsername}`,
    `Send: "I want to join the ${data.title} class"`,
  ];
  steps.forEach(step => {
    const li = document.createElement("li");
    li.textContent = step;
    joinSteps.appendChild(li);
  });

  if (data.warning) {
    const warningBox = document.getElementById("cp-warning");
    warningBox.style.display = "flex";
    document.getElementById("cp-warning-text").textContent = data.warning;
  }

  document.getElementById("cp-whatsapp-link").href = data.whatsappLink;
  document.getElementById("cp-telegram-link").href = data.telegramLink;
}

/* ─── Show error if course not found ─── */
function showNotFound(key) {
  const main = document.querySelector(".cp-main");
  main.innerHTML = `
    <div class="cp-not-found">
      <h2>Course not found</h2>
      <p>No course matches "<strong>${key || "unknown"}</strong>".</p>
      <p style="margin-top:16px;"><a href="course.html">← Browse all courses</a></p>
    </div>
  `;
}

/* ─── Init ─── */
(function () {
  setupBackButton();

  const key = getCourseKey();
  const data = COURSES[key];

  if (!data) {
    showNotFound(key);
    return;
  }

  populatePage(data);
})();