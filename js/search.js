/**
 * Innovative Circle — Smart Course Search (Fixed)
 */

(function () {
  const ALIASES = {
    "dev": ["webdev", "mobile", "fullstack"],
    "developer": ["webdev", "mobile", "fullstack"],
    "web": ["webdev"],
    "webdev": ["webdev"],
    "frontend": ["webdev"],
    "backend": ["webdev"],
    "react": ["webdev", "mobile"],
    "app": ["mobile", "webdev"],
    "phone": ["mobile"],
    "ios": ["mobile"],
    "android": ["mobile"],
    "machine": ["ai"],
    "ml": ["ai"],
    "deep": ["ai"],
    "neural": ["ai"],
    "artificial": ["ai"],
    "data": ["data"],
    "python": ["data", "ai"],
    "sql": ["data"],
    "crypto": ["web3"],
    "blockchain": ["web3"],
    "ethereum": ["web3"],
    "nft": ["web3"],
    "cloud": ["devops"],
    "docker": ["devops"],
    "aws": ["devops"],
    "kubernetes": ["devops"],
    "k8s": ["devops"],
    "hack": ["security"],
    "hacking": ["security"],
    "cyber": ["security"],
    "network": ["security"],
    "design": ["design"],
    "ux": ["design"],
    "ui": ["design"],
    "figma": ["design"],
    "brand": ["design"],
    "logo": ["design"],
    "seo": ["marketing"],
    "sem": ["marketing"],
    "ads": ["marketing"],
    "social": ["marketing"],
  };

  const CAT_LABELS = {
    data: "Data", webdev: "Web Dev", design: "Design", devops: "DevOps",
    security: "Security", mobile: "Mobile", ai: "AI / ML", marketing: "Marketing", web3: "Web3",
  };

  const allCards = Array.from(document.querySelectorAll(".card")).map(el => ({
    el,
    title: (el.dataset.title || "").toLowerCase(),
    cat: (el.dataset.cat || "").toLowerCase(),
    tags: (el.dataset.tags || "").toLowerCase(),
    catLabel: CAT_LABELS[el.dataset.cat] || el.dataset.cat,
  }));

  const input       = document.getElementById("search-input");
  const clearBtn    = document.getElementById("clear-btn");
  const filterBtn   = document.getElementById("filter-btn");
  const filterChips = document.getElementById("filter-chips");
  const suggList    = document.getElementById("suggestions-list");
  const noResults   = document.getElementById("no-results");
  const noResTerm   = document.getElementById("no-results-term");
  const chips       = document.querySelectorAll(".chip");

  let activeCat = "all";
  let highlightedIndex = -1;

  /* ─── Scoring ─────────────────────────────────────── */
  function scoreCard(card, query) {
    if (!query) return 1;
    const q = query.toLowerCase().trim();
    const words = q.split(/\s+/);
    let score = 0;

    for (const word of words) {
      if (card.title.includes(word)) score += 10;
      if (card.tags.includes(word))  score += 6;
      if (ALIASES[word]?.includes(card.cat)) score += 8;
    }
    return score;
  }

  /* ─── Filter cards ────────────────────────────────── */
  function applyFilters() {
    const query = input.value.trim();
    let visibleCount = 0;

    allCards.forEach(card => {
      const matchesCat    = (activeCat === "all" || card.cat === activeCat);
      const score         = scoreCard(card, query);
      const matchesSearch = (query === "" || score > 0);
      const shouldShow    = matchesCat && matchesSearch;

      // This line is what actually hides / shows cards
      card.el.classList.toggle("hidden", !shouldShow);

      if (shouldShow) visibleCount++;
    });

    // Show "no results" only when something was searched / filtered
    const activeSearch = query !== "" || activeCat !== "all";
    noResults.style.display = (visibleCount === 0 && activeSearch) ? "block" : "none";
    if (visibleCount === 0) noResTerm.textContent = query;
  }

  /* ─── Suggestions ─────────────────────────────────── */
  function buildSuggestions(query) {
    suggList.innerHTML = "";
    highlightedIndex = -1;

    if (!query) { hideSuggestions(); return; }

    const matches = allCards
      .map(card => ({ card, score: scoreCard(card, query) }))
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 5);

    if (matches.length === 0) { hideSuggestions(); return; }

    matches.forEach(item => {
      const li = document.createElement("li");
      li.innerHTML = `<span>${item.card.el.dataset.title}</span><span class="suggestion-cat">${item.card.catLabel}</span>`;

      // Use mousedown (fires before blur) so the click registers
      li.addEventListener("mousedown", (e) => {
        e.preventDefault(); // prevents input losing focus before we set the value
        selectSuggestion(item.card.el.dataset.title);
      });

      suggList.appendChild(li);
    });

    suggList.classList.add("visible");
  }

  function hideSuggestions() {
    suggList.classList.remove("visible");
    highlightedIndex = -1;
  }

  function selectSuggestion(title) {
    input.value = title;
    clearBtn.style.display = "inline-flex";
    applyFilters();
    hideSuggestions();
    input.focus();
  }

  /* ─── Keyboard navigation ─────────────────────────── */
  input.addEventListener("keydown", (e) => {
    const items = suggList.querySelectorAll("li");
    if (!items.length) return;

    if (e.key === "ArrowDown") {
      e.preventDefault();
      highlightedIndex = Math.min(highlightedIndex + 1, items.length - 1);
      updateHighlight(items);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      highlightedIndex = Math.max(highlightedIndex - 1, 0);
      updateHighlight(items);
    } else if (e.key === "Enter") {
      if (highlightedIndex >= 0 && items[highlightedIndex]) {
        selectSuggestion(items[highlightedIndex].querySelector("span").textContent);
      } else {
        applyFilters();
        hideSuggestions();
      }
    } else if (e.key === "Escape") {
      hideSuggestions();
    }
  });

  function updateHighlight(items) {
    items.forEach((li, i) => li.classList.toggle("highlighted", i === highlightedIndex));
  }

  /* ─── Event listeners ─────────────────────────────── */
  input.addEventListener("input", () => {
    clearBtn.style.display = input.value ? "inline-flex" : "none";
    buildSuggestions(input.value);
    applyFilters();
  });

  input.addEventListener("blur", () => {
    // Small delay so mousedown on a suggestion fires first
    setTimeout(hideSuggestions, 150);
  });

  clearBtn.addEventListener("click", () => {
    input.value = "";
    clearBtn.style.display = "none";
    hideSuggestions();
    applyFilters();
  });

  filterBtn.addEventListener("click", () => {
    const isVisible = filterChips.style.display === "flex";
    filterChips.style.display = isVisible ? "none" : "flex";
  });

  chips.forEach(chip => {
    chip.addEventListener("click", () => {
      chips.forEach(c => c.classList.remove("active"));
      chip.classList.add("active");
      activeCat = chip.dataset.cat;
      applyFilters();
    });
  });

  // Hide suggestions when clicking outside
  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-wrapper")) {
      hideSuggestions();
    }
  });

})();

/* ─── MOBILE HAMBURGER MENU ─────────────────────────────
   Added so this page matches the nav behavior on the rest of
   the site. Runs as its own IIFE, independent of the search
   logic above, so a missing element here can't break search. */
(function () {
  const hamburger = document.getElementById('hamburger');
  const navLinks   = document.getElementById('navLinks');
  const navOverlay = document.getElementById('navOverlay');

  if (!hamburger || !navLinks || !navOverlay) {
    console.warn('Hamburger menu: missing element(s).', {
      hamburger: !!hamburger,
      navLinks: !!navLinks,
      navOverlay: !!navOverlay
    });
    return;
  }

  function openMenu() {
    navLinks.classList.add('open');
    hamburger.classList.add('active');
    navOverlay.classList.add('active');
    hamburger.setAttribute('aria-expanded', 'true');
    document.body.style.overflow = 'hidden';
  }

  function closeMenu() {
    navLinks.classList.remove('open');
    hamburger.classList.remove('active');
    navOverlay.classList.remove('active');
    hamburger.setAttribute('aria-expanded', 'false');
    document.body.style.overflow = '';
  }

  hamburger.addEventListener('click', (e) => {
    e.stopPropagation();
    const isOpen = navLinks.classList.contains('open');
    isOpen ? closeMenu() : openMenu();
  });

  // Close menu when a link is tapped
  navLinks.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', closeMenu);
  });

  // Close menu when tapping the dark overlay
  navOverlay.addEventListener('click', closeMenu);

  // Close menu automatically if window is resized back to desktop
  window.addEventListener('resize', () => {
    if (window.innerWidth > 768) closeMenu();
  });
})();