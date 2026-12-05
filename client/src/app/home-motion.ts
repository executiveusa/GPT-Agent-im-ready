// @ts-nocheck
/* Motion for the home page. Reveals only; content is readable without it. */
export function initHomeMotion(root: HTMLElement): void {
  const document = root.ownerDocument;

      try {
        var prefersReduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

        // Mobile menu toggle
        var menuToggle = document.getElementById('menuToggle');
        var mobileMenu = document.getElementById('mobileMenu');
        if (menuToggle && mobileMenu) {
          menuToggle.addEventListener('click', function () {
            var isOpen = mobileMenu.classList.toggle('is-open');
            menuToggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
          });
          mobileMenu.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
              mobileMenu.classList.remove('is-open');
              menuToggle.setAttribute('aria-expanded', 'false');
            });
          });
        }

        if (prefersReduced) {
          return;
        }

        // Progressive enhancement: enable motion states
        root.classList.add('js-anim');

        // On load choreography
        var line1 = document.querySelector('[data-hero-line="1"]');
        var line2 = document.querySelector('[data-hero-line="2"]');
        var heroFades = document.querySelectorAll('.hero-fade');
        var consoleReveal = document.querySelector('.console-reveal');
        var seq1 = document.querySelector('[data-seq="1"]');
        var seq2 = document.querySelector('[data-seq="2"]');
        var seq3 = document.querySelector('[data-seq="3"]');
        var seq4 = document.querySelector('[data-seq="4"]');

        requestAnimationFrame(function () {
          if (line1) line1.classList.add('is-visible');
          setTimeout(function () {
            if (line2) line2.classList.add('is-visible');
          }, 120);

          setTimeout(function () {
            heroFades.forEach(function (el) {
              el.classList.add('is-visible');
            });
          }, 320);

          setTimeout(function () {
            if (consoleReveal) consoleReveal.classList.add('is-visible');
          }, 500);

          // Signature console exchange once console settles
          setTimeout(function () {
            if (seq1) seq1.classList.add('is-visible');
          }, 1150);

          setTimeout(function () {
            if (seq2) seq2.classList.add('is-visible');
          }, 1550);

          setTimeout(function () {
            if (seq3) seq3.classList.add('is-visible');
          }, 2050);

          setTimeout(function () {
            if (seq4) seq4.classList.add('is-visible');
          }, 2600);
        });

        // Scroll reveals
        if ('IntersectionObserver' in window) {
          // How it works
          var stepsSection = document.getElementById('how-it-works');
          if (stepsSection) {
            var stepsObs = new IntersectionObserver(function (entries) {
              entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                  var rule = document.getElementById('stepsRule');
                  if (rule) rule.classList.add('is-visible');
                  var items = stepsSection.querySelectorAll('.step-item');
                  items.forEach(function (item, idx) {
                    setTimeout(function () {
                      item.classList.add('is-visible');
                    }, 350 + idx * 80);
                  });
                  stepsObs.unobserve(stepsSection);
                }
              });
            }, { threshold: 0.2 });
            stepsObs.observe(stepsSection);
          }

          // The seats
          var seatTable = document.getElementById('seatTable');
          if (seatTable) {
            var seatsObs = new IntersectionObserver(function (entries) {
              entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                  var rows = seatTable.querySelectorAll('.seat-row');
                  rows.forEach(function (row, idx) {
                    setTimeout(function () {
                      row.classList.add('is-visible');
                    }, idx * 60);
                  });
                  var dots = seatTable.querySelectorAll('.status-dot');
                  setTimeout(function () {
                    dots.forEach(function (dot) {
                      dot.classList.add('is-visible');
                    });
                  }, rows.length * 60 + 220);
                  seatsObs.unobserve(seatTable);
                }
              });
            }, { threshold: 0.15 });
            seatsObs.observe(seatTable);
          }

          // Connect an agent (one at a time, never staggered)
          var codeCards = document.querySelectorAll('.code-card');
          var codeObs = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                codeObs.unobserve(entry.target);
              }
            });
          }, { threshold: 0.2 });
          codeCards.forEach(function (card) {
            codeObs.observe(card);
          });

          // The meeting room
          var meetingWindow = document.getElementById('meetingWindow');
          if (meetingWindow) {
            var roomObs = new IntersectionObserver(function (entries) {
              entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                  meetingWindow.classList.add('is-visible');
                  var participants = meetingWindow.querySelectorAll('.participant-row');
                  participants.forEach(function (row, idx) {
                    setTimeout(function () {
                      row.classList.add('is-visible');
                    }, 350 + idx * 70);
                  });
                  roomObs.unobserve(meetingWindow);
                }
              });
            }, { threshold: 0.2 });
            roomObs.observe(meetingWindow);
          }
        } else {
          root.classList.remove('js-anim');
        }
      } catch (e) {
        root.classList.remove('js-anim');
      }
    
}
