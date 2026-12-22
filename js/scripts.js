/* 
  TechSimpld - Script
  Provides interactivity: mobile menu, forms validation, mock resources download.
  Author: TechSimpld
*/

document.addEventListener('DOMContentLoaded', () => {
  // 1. Mobile Navigation Menu Toggle
  const menuToggle = document.getElementById('menuToggle');
  const navbar = document.getElementById('navbar');

  if (menuToggle && navbar) {
    const syncMenuAria = () => {
      menuToggle.setAttribute('aria-expanded', navbar.classList.contains('navbar-active') ? 'true' : 'false');
    };
    syncMenuAria();

    menuToggle.addEventListener('click', (e) => {
      e.stopPropagation();
      navbar.classList.toggle('navbar-active');
      syncMenuAria();
    });

    // Close menu when clicking outside
    document.addEventListener('click', (e) => {
      if (!navbar.contains(e.target) && navbar.classList.contains('navbar-active')) {
        navbar.classList.remove('navbar-active');
        syncMenuAria();
      }
    });

    // Close menu when clicking a link
    const navLinks = navbar.querySelectorAll('.nav-link, .rack-nav-link');
    navLinks.forEach(link => {
      link.addEventListener('click', () => {
        navbar.classList.remove('navbar-active');
        syncMenuAria();
      });
    });

    // Close menu on Escape key press (keyboard accessibility)
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && navbar.classList.contains('navbar-active')) {
        navbar.classList.remove('navbar-active');
        syncMenuAria();
        menuToggle.focus();
      }
    });
  }

  // "/" shortcut focuses site search input
  document.addEventListener('keydown', (e) => {
    if (e.key !== '/') return;
    const tag = (e.target && e.target.tagName) ? e.target.tagName.toLowerCase() : '';
    if (tag === 'input' || tag === 'textarea' || tag === 'select' || (e.target && e.target.isContentEditable)) return;
    const searchEl = document.getElementById('homeSearchInput') || document.getElementById('postsSearch');
    if (searchEl) {
      e.preventDefault();
      searchEl.focus();
      searchEl.select();
    }
  });

  // Optional Light Paper / Dark Rack theme toggle for guide pages
  const themeBtn = document.getElementById('themeToggleBtn');
  if (themeBtn) {
    const applyTheme = (mode) => {
      if (mode === 'paper') {
        document.documentElement.setAttribute('data-theme', 'paper');
        themeBtn.textContent = 'Dark';
        themeBtn.setAttribute('aria-pressed', 'true');
        themeBtn.setAttribute('aria-label', 'Switch to dark steel theme');
      } else {
        document.documentElement.removeAttribute('data-theme');
        themeBtn.textContent = 'Paper';
        themeBtn.setAttribute('aria-pressed', 'false');
        themeBtn.setAttribute('aria-label', 'Switch to light paper reading theme');
      }
    };
    let saved = 'dark';
    try { saved = localStorage.getItem('ts-theme') || 'dark'; } catch (e) {}
    applyTheme(saved);
    themeBtn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-theme') === 'paper' ? 'dark' : 'paper';
      try { localStorage.setItem('ts-theme', next); } catch (e) {}
      applyTheme(next);
    });
  }

  // 2. Resource Download Simulation & Feedback
  const downloadButtons = document.querySelectorAll('.btn-download');
  const downloadCounter = document.getElementById('download-count');

  downloadButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      // If downloading an actual file is setup, let it flow. Here we mimic visual completion.
      const resourceName = btn.dataset.resource || 'Obsidian Starter Vault';
      
      // Update UI to show downloading progress
      const originalText = btn.innerHTML;
      btn.disabled = true;
      btn.style.width = `${btn.offsetWidth}px`; // prevent sizing jump
      btn.innerHTML = `
        <svg style="animation: spin 1s linear infinite;" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
          <line x1="12" y1="2" x2="12" y2="6"></line>
          <line x1="12" y1="18" x2="12" y2="22"></line>
          <line x1="4.93" y1="4.93" x2="7.76" y2="7.76"></line>
          <line x1="16.24" y1="16.24" x2="19.07" y2="19.07"></line>
          <line x1="2" y1="12" x2="6" y2="12"></line>
          <line x1="18" y1="12" x2="22" y2="12"></line>
          <line x1="4.93" y1="19.07" x2="7.76" y2="16.24"></line>
          <line x1="16.24" y1="7.76" x2="19.07" y2="4.93"></line>
        </svg> 
        Preparing Download...
      `;

      // Inject standard keyframe spin inline if not in css
      if (!document.getElementById('spin-keyframe')) {
        const style = document.createElement('style');
        style.id = 'spin-keyframe';
        style.innerHTML = `@keyframes spin { 100% { transform: rotate(360deg); } }`;
        document.head.appendChild(style);
      }

      setTimeout(() => {
        // Increment visual counter
        if (downloadCounter) {
          let currentVal = parseInt(downloadCounter.textContent.replace(/,/g, ''), 10);
          if (!isNaN(currentVal)) {
            currentVal += 1;
            downloadCounter.textContent = currentVal.toLocaleString();
          }
        }

        // Complete state
        btn.innerHTML = `
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
            <polyline points="20 6 9 17 4 12"></polyline>
          </svg>
          Downloading!
        `;
        
        // Show success notification badge
        createNotification(`Downloading ${resourceName}! Check your system downloads folder.`);

        setTimeout(() => {
          btn.disabled = false;
          btn.innerHTML = originalText;
        }, 3000);
      }, 1500);
    });
  });

  // Create temporary screen notification
  function createNotification(text) {
    let notifyContainer = document.querySelector('.notification-container');
    if (!notifyContainer) {
      notifyContainer = document.createElement('div');
      notifyContainer.className = 'notification-container';
      notifyContainer.style.cssText = `
        position: fixed;
        bottom: 2rem;
        right: 2rem;
        z-index: 1000;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        pointer-events: none;
      `;
      document.body.appendChild(notifyContainer);
    }

    const toast = document.createElement('div');
    toast.style.cssText = `
      background: var(--bg-tertiary);
      border: 1px solid var(--border-focus);
      border-left: 4px solid var(--accent-cyan);
      color: var(--text-primary);
      padding: 1rem 1.5rem;
      border-radius: var(--radius-sm);
      font-size: 0.9rem;
      font-weight: 500;
      box-shadow: var(--shadow-md);
      transform: translateY(20px);
      opacity: 0;
      transition: all 0.3s cubic-bezier(0.175, 0.885, 0.32, 1.275);
    `;
    toast.textContent = text;
    notifyContainer.appendChild(toast);

    // Trigger transition
    setTimeout(() => {
      toast.style.transform = 'translateY(0)';
      toast.style.opacity = '1';
    }, 50);

    // Remove notification after delay
    setTimeout(() => {
      toast.style.transform = 'translateY(-20px)';
      toast.style.opacity = '0';
      setTimeout(() => {
        toast.remove();
      }, 300);
    }, 4000);
  }

  // 4. Simple Tag Filter (Interactive search simulation)
  const tagButtons = document.querySelectorAll('.tag-filter');
  const tutorialCards = document.querySelectorAll('.tutorials-grid .card');

  if (tagButtons.length > 0 && tutorialCards.length > 0) {
    tagButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        // Toggle active styling
        tagButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        const selectedTag = btn.dataset.tag;

        tutorialCards.forEach(card => {
          const cardCategory = card.querySelector('.card-category').textContent.toLowerCase();
          
          if (selectedTag === 'all' || cardCategory === selectedTag.toLowerCase()) {
            card.style.display = 'flex';
          } else {
            card.style.display = 'none';
          }
        });
      });
    });
  }

  // 4b. Smooth Scroll & Focus for Waitlist Signups
  const scrollElements = document.querySelectorAll('.scroll-to-signup');
  scrollElements.forEach(el => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      
      // Locate the first available newsletter form and its input
      const targetForm = document.getElementById('heroNewsletterForm') || document.querySelector('.newsletter-form');
      const emailInput = targetForm ? targetForm.querySelector('.form-input') : null;
      
      if (targetForm && emailInput) {
        targetForm.scrollIntoView({ behavior: 'smooth', block: 'center' });
        
        // Focus and spotlight animation after scrolling finishes
        setTimeout(() => {
          emailInput.focus();
          // Add temporary glow effect to card or sidebar widget
          const container = targetForm.closest('.newsletter-card') || targetForm.closest('.sidebar-widget');
          if (container) {
            container.style.transition = 'box-shadow 0.3s ease';
            container.style.boxShadow = '0 0 40px rgba(6, 182, 212, 0.4)';
            setTimeout(() => {
              container.style.boxShadow = '';
            }, 1500);
          }
        }, 650);
      }
    });
  });

  // 4b. Category Filter & Live Search for Posts Grid
  const filterButtons = document.querySelectorAll('.filter-btn');
  const postCards = document.querySelectorAll('.tutorials-grid .card');
  const searchInput = document.getElementById('postsSearch');
  const tutorialsGrid = document.querySelector('.tutorials-grid');

  let currentCategory = 'all';
  let currentSearchQuery = '';

  const applyPostsFilter = () => {
    if (!postCards.length) return;
    let visibleCount = 0;

    postCards.forEach(card => {
      const category = card.getAttribute('data-category') || '';
      const title = (card.querySelector('.card-title') || {}).textContent || '';
      const excerpt = (card.querySelector('.card-excerpt') || {}).textContent || '';
      const textToMatch = `${title} ${excerpt} ${category}`.toLowerCase();

      const matchesCategory = (currentCategory === 'all' || category.includes(currentCategory));
      const matchesSearch = (!currentSearchQuery || textToMatch.includes(currentSearchQuery));

      if (matchesCategory && matchesSearch) {
        card.classList.remove('filter-hidden');
        visibleCount++;
      } else {
        card.classList.add('filter-hidden');
      }
    });

    let noResultsEl = document.getElementById('noSearchResults');
    if (visibleCount === 0) {
      if (!noResultsEl && tutorialsGrid) {
        noResultsEl = document.createElement('div');
        noResultsEl.id = 'noSearchResults';
        noResultsEl.className = 'search-no-results';
        noResultsEl.textContent = 'No tutorials found matching your search. Try another keyword.';
        tutorialsGrid.parentNode.insertBefore(noResultsEl, tutorialsGrid.nextSibling);
      }
    } else if (noResultsEl) {
      noResultsEl.remove();
    }
  };

  if (filterButtons.length > 0) {
    filterButtons.forEach(btn => {
      btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentCategory = btn.getAttribute('data-filter') || 'all';
        applyPostsFilter();
      });
    });
  }

  if (searchInput) {
    searchInput.addEventListener('input', (e) => {
      currentSearchQuery = e.target.value.trim().toLowerCase();
      applyPostsFilter();
    });
  }

  // 5. Reading Progress Bar for Article Posts
  const proseElement = document.querySelector('.prose');
  if (proseElement) {
    const progressBar = document.createElement('div');
    progressBar.className = 'reading-progress-bar';
    document.body.appendChild(progressBar);

    window.addEventListener('scroll', () => {
      const rect = proseElement.getBoundingClientRect();
      const windowHeight = window.innerHeight;
      const totalHeight = rect.height;
      const progress = Math.min(
        100,
        Math.max(0, ((-rect.top) / (totalHeight - windowHeight + 200)) * 100)
      );
      progressBar.style.width = `${progress}%`;
    }, { passive: true });
  }

  // 7. Dynamic Table of Contents for Long Articles
  if (proseElement) {
    const headings = proseElement.querySelectorAll('h2');
    const sidebar = document.querySelector('.blog-sidebar');

    if (headings.length >= 3 && sidebar) {
      const tocWidget = document.createElement('div');
      tocWidget.className = 'sidebar-widget toc-widget';
      tocWidget.innerHTML = `
        <h4 class="widget-title toc-title">On This Page</h4>
        <ul class="toc-list"></ul>
      `;
      const tocList = tocWidget.querySelector('.toc-list');

      headings.forEach((heading, idx) => {
        if (!heading.id) {
          heading.id = `section-${idx + 1}-${heading.textContent.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')}`;
        }
        const li = document.createElement('li');
        const link = document.createElement('a');
        link.href = `#${heading.id}`;
        link.textContent = heading.textContent.trim();
        link.addEventListener('click', (e) => {
          e.preventDefault();
          heading.scrollIntoView({ behavior: 'smooth', block: 'start' });
          history.pushState(null, null, `#${heading.id}`);
        });
        li.appendChild(link);
        tocList.appendChild(li);
      });

      sidebar.insertBefore(tocWidget, sidebar.firstChild);

      // Highlight the currently visible heading in the sidebar TOC
      const tocLinks = Array.from(tocList.querySelectorAll('a'));
      const setActiveHeading = (id) => {
        tocLinks.forEach(a => {
          const isMatch = a.getAttribute('href') === `#${id}`;
          a.classList.toggle('active', isMatch);
          if (isMatch) a.setAttribute('aria-current', 'location');
          else a.removeAttribute('aria-current');
        });
      };

      if (headings[0]) setActiveHeading(headings[0].id);

      if ('IntersectionObserver' in window) {
        const headingArr = Array.from(headings);
        const observer = new IntersectionObserver((entries) => {
          const visible = entries.filter(e => e.isIntersecting);
          if (visible.length > 0) {
            visible.sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
            setActiveHeading(visible[0].target.id);
          } else {
            // Fallback: pick the last heading above the top third of the viewport
            const cutoff = window.innerHeight * 0.35;
            let current = headingArr[0];
            for (const h of headingArr) {
              if (h.getBoundingClientRect().top <= cutoff) current = h;
            }
            if (current) setActiveHeading(current.id);
          }
        }, { rootMargin: '-80px 0px -60% 0px', threshold: 0 });
        headingArr.forEach(h => observer.observe(h));
      }
    }

    // 8. Social Share Buttons at End of Prose
    const shareBar = document.createElement('div');
    shareBar.className = 'social-share-bar';
    const postTitle = document.title.split('|')[0].trim();
    const currentUrl = encodeURIComponent(window.location.href);
    const encodedTitle = encodeURIComponent(postTitle);

    shareBar.innerHTML = `
      <span class="share-label">Share Guide:</span>
      <button class="share-btn" id="copyShareBtn">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
          <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
          <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
        </svg>
        Copy Link
      </button>
      <a class="share-btn" href="https://twitter.com/intent/tweet?url=${currentUrl}&text=${encodedTitle}" target="_blank" rel="noopener noreferrer">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
        </svg>
        X
      </a>
      <a class="share-btn" href="https://www.reddit.com/submit?url=${currentUrl}&title=${encodedTitle}" target="_blank" rel="noopener noreferrer">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
          <circle cx="12" cy="12" r="10" fill="none" stroke="currentColor" stroke-width="2"/>
          <path d="M8 12a1 1 0 1 0 2 0 1 1 0 0 0-2 0zm6 0a1 1 0 1 0 2 0 1 1 0 0 0-2 0z"/>
          <path d="M9 15c1 1 3 1 4 0" fill="none" stroke="currentColor" stroke-width="1.5"/>
        </svg>
        Reddit
      </a>
    `;

    const copyBtn = shareBar.querySelector('#copyShareBtn');
    if (copyBtn) {
      copyBtn.addEventListener('click', () => {
        navigator.clipboard.writeText(window.location.href).then(() => {
          createNotification('Tutorial link copied to clipboard!');
        }).catch(() => {
          createNotification('Link: ' + window.location.href);
        });
      });
    }

    proseElement.appendChild(shareBar);
  }
});

