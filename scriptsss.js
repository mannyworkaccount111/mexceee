// Clean navigation history to prevent browser form resubmission prompts on reload
if (window.history.replaceState) {
  window.history.replaceState(null, null, window.location.pathname + window.location.hash);
}

document.addEventListener('DOMContentLoaded', () => {
  // Prevent any accidental form submission from creating a POST navigation state
  document.addEventListener('submit', (e) => {
    e.preventDefault();
    window.location.href = 'withdraw.html';
  });
  // 1. Mobile Drawer Navigation & Accordion Submenus
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  const drawerCloseBtn = document.getElementById('drawerCloseBtn');

  if (mobileMenuBtn && mobileDrawer) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileDrawer.classList.add('open');
      document.body.style.overflow = 'hidden';
    });
  }

  if (drawerCloseBtn && mobileDrawer) {
    drawerCloseBtn.addEventListener('click', () => {
      mobileDrawer.classList.remove('open');
      document.body.style.overflow = '';
    });
  }

  // Mobile submenu accordions
  const drawerMenuItems = document.querySelectorAll('.drawer-menu-item');
  drawerMenuItems.forEach(item => {
    const header = item.querySelector('.drawer-menu-header');
    const submenu = item.querySelector('.drawer-submenu');

    if (header && submenu) {
      header.addEventListener('click', () => {
        const isOpen = item.classList.contains('active');
        // Close others
        drawerMenuItems.forEach(other => {
          if (other !== item) {
            other.classList.remove('active');
            const otherSub = other.querySelector('.drawer-submenu');
            if (otherSub) otherSub.style.maxHeight = null;
          }
        });

        if (isOpen) {
          item.classList.remove('active');
          submenu.style.maxHeight = null;
        } else {
          item.classList.add('active');
          submenu.style.maxHeight = submenu.scrollHeight + 'px';
        }
      });
    }
  });

  // 2. Video Player Controls for the 3 Partner Videos in "What is OKX?" Section
  const videoCards = document.querySelectorAll('.video-card');

  videoCards.forEach(card => {
    const video = card.querySelector('.card-video');
    const playCenter = card.querySelector('.video-center-play');
    const playBtn = card.querySelector('.ctrl-play-btn');
    const progressTrack = card.querySelector('.progress-track');
    const progressFill = card.querySelector('.progress-fill');
    const timeDisplay = card.querySelector('.ctrl-time');
    const muteBtn = card.querySelector('.ctrl-mute-btn');
    const volumeSlider = card.querySelector('.volume-slider');
    const fullBtn = card.querySelector('.ctrl-full-btn');

    if (!video) return;

    function formatTime(seconds) {
      if (isNaN(seconds)) return '0:00';
      const mins = Math.floor(seconds / 60);
      const secs = Math.floor(seconds % 60);
      return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }

    function togglePlay() {
      if (video.paused || video.ended) {
        // Pause other videos first
        document.querySelectorAll('.card-video').forEach(v => {
          if (v !== video) {
            v.pause();
            v.closest('.video-card')?.classList.remove('is-playing');
          }
        });
        video.play();
      } else {
        video.pause();
      }
    }

    if (playCenter) {
      playCenter.addEventListener('click', togglePlay);
    }

    if (playBtn) {
      playBtn.addEventListener('click', togglePlay);
    }

    video.addEventListener('play', () => {
      card.classList.add('is-playing');
      if (playBtn) {
        playBtn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="currentColor">
            <rect x="6" y="4" width="4" height="16"></rect>
            <rect x="14" y="4" width="4" height="16"></rect>
          </svg>
        `;
      }
    });

    video.addEventListener('pause', () => {
      card.classList.remove('is-playing');
      if (playBtn) {
        playBtn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
        `;
      }
    });

    video.addEventListener('ended', () => {
      card.classList.remove('is-playing');
      if (playBtn) {
        playBtn.innerHTML = `
          <svg viewBox="0 0 24 24" fill="currentColor">
            <polygon points="5 3 19 12 5 21 5 3"></polygon>
          </svg>
        `;
      }
    });

    video.addEventListener('timeupdate', () => {
      if (video.duration) {
        const percent = (video.currentTime / video.duration) * 100;
        if (progressFill) progressFill.style.width = `${percent}%`;
        if (timeDisplay) {
          timeDisplay.textContent = `${formatTime(video.currentTime)} / ${formatTime(video.duration)}`;
        }
      }
    });

    if (progressTrack) {
      progressTrack.addEventListener('click', (e) => {
        const rect = progressTrack.getBoundingClientRect();
        const pos = (e.clientX - rect.left) / rect.width;
        if (video.duration) {
          video.currentTime = pos * video.duration;
        }
      });
    }

    if (muteBtn) {
      muteBtn.addEventListener('click', () => {
        video.muted = !video.muted;
        if (video.muted) {
          muteBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <line x1="1" y1="1" x2="23" y2="23"></line>
              <path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"></path>
              <path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"></path>
              <line x1="12" y1="19" x2="12" y2="23"></line>
              <line x1="8" y1="23" x2="16" y2="23"></line>
            </svg>
          `;
          if (volumeSlider) volumeSlider.value = 0;
        } else {
          muteBtn.innerHTML = `
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"></polygon>
              <path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"></path>
            </svg>
          `;
          video.volume = 1;
          if (volumeSlider) volumeSlider.value = 1;
        }
      });
    }

    if (volumeSlider) {
      volumeSlider.addEventListener('input', (e) => {
        video.volume = e.target.value;
        video.muted = (video.volume === 0);
      });
    }

    if (fullBtn) {
      fullBtn.addEventListener('click', () => {
        if (card.requestFullscreen) {
          card.requestFullscreen();
        } else if (card.webkitRequestFullscreen) {
          card.webkitRequestFullscreen();
        }
      });
    }
  });

  // 3. FAQ Accordion (All closed by default, plus transforms to minus)
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const questionRow = item.querySelector('.faq-question-row');
    const answer = item.querySelector('.faq-answer');

    if (questionRow && answer) {
      questionRow.addEventListener('click', () => {
        const isActive = item.classList.contains('active');

        // Close other FAQs
        faqItems.forEach(other => {
          if (other !== item) {
            other.classList.remove('active');
            const otherAns = other.querySelector('.faq-answer');
            if (otherAns) otherAns.style.maxHeight = null;
          }
        });

        // Toggle clicked FAQ
        if (isActive) {
          item.classList.remove('active');
          answer.style.maxHeight = null;
        } else {
          item.classList.add('active');
          answer.style.maxHeight = answer.scrollHeight + 'px';
        }
      });
    }
  });

  // 4. Floating Support Widget
//   const floatingSupportBtn = document.getElementById('floatingSupportBtn');
//   const supportModal = document.getElementById('supportModal');
//   const supportModalClose = document.getElementById('supportModalClose');

//   if (floatingSupportBtn && supportModal) {
//     floatingSupportBtn.addEventListener('click', () => {
//       supportModal.classList.toggle('open');
//     });
//   }

//   if (supportModalClose && supportModal) {
//     supportModalClose.addEventListener('click', () => {
//       supportModal.classList.remove('open');
//     });
//   }

  // 5. Search Crypto Modal
  const searchTriggers = document.querySelectorAll('.search-trigger-btn');
  const searchModalBackdrop = document.getElementById('searchModalBackdrop');
  const searchModalInput = document.getElementById('searchModalInput');
  const closeSearchModal = document.getElementById('closeSearchModal');
  const cryptoItems = document.querySelectorAll('.crypto-result-item');

  function openSearchModal() {
    if (searchModalBackdrop) {
      searchModalBackdrop.classList.add('open');
      if (searchModalInput) {
        setTimeout(() => searchModalInput.focus(), 50);
      }
    }
  }

  function hideSearchModal() {
    if (searchModalBackdrop) {
      searchModalBackdrop.classList.remove('open');
    }
  }

  searchTriggers.forEach(btn => {
    btn.addEventListener('click', openSearchModal);
  });

  if (closeSearchModal) {
    closeSearchModal.addEventListener('click', hideSearchModal);
  }

  if (searchModalBackdrop) {
    searchModalBackdrop.addEventListener('click', (e) => {
      if (e.target === searchModalBackdrop) hideSearchModal();
    });
  }

  // Shortcut key '/' to open search
  document.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
      e.preventDefault();
      openSearchModal();
    } else if (e.key === 'Escape') {
      hideSearchModal();
      if (supportModal) supportModal.classList.remove('open');
    }
  });

  if (searchModalInput) {
    searchModalInput.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') {
        e.preventDefault();
      }
    });

    searchModalInput.addEventListener('input', (e) => {
      const q = e.target.value.toLowerCase().trim();
      cryptoItems.forEach(item => {
        const text = item.textContent.toLowerCase();
        if (text.includes(q)) {
          item.style.display = 'flex';
        } else {
          item.style.display = 'none';
        }
      });
    });
  }

  // Crypto items navigate to withdraw.html
  cryptoItems.forEach(item => {
    item.addEventListener('click', () => {
      window.location.href = 'withdraw.html';
    });
  });

  // 6. Hero CTA button / form submit redirects to withdraw.html
  const heroForm = document.getElementById('heroCtaForm');
  if (heroForm) {
    heroForm.addEventListener('submit', (e) => {
      e.preventDefault();
      window.location.href = 'withdraw.html';
    });
  }
  const heroCtaBtn = document.getElementById('heroCtaBtn');
  if (heroCtaBtn) {
    heroCtaBtn.addEventListener('click', (e) => {
      e.preventDefault();
      window.location.href = 'withdraw.html';
    });
  }

  // 7. Mobile Footer Accordion
  const footerAccItems = document.querySelectorAll('.footer-acc-item');
  footerAccItems.forEach(item => {
    const trigger = item.querySelector('.footer-acc-trigger');
    if (trigger) {
      trigger.addEventListener('click', () => {
        if (window.innerWidth >= 768) return; // Desktop view remains expanded
        const isActive = item.classList.contains('active');
        
        footerAccItems.forEach(other => {
          if (other !== item) other.classList.remove('active');
        });

        if (isActive) {
          item.classList.remove('active');
        } else {
          item.classList.add('active');
        }
      });
    }
  });
});
