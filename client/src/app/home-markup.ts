// Markup for the home page (Juice design direction, corrected to repo facts).
export const HOME_HTML = `<!-- Header -->
  <header class="site-header">
    <a href="#" class="brand" aria-label="I'm Ready home">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <g transform="rotate(-8 12 12)">
          <path d="M4 5.5C4 4.1 5.1 3 6.5 3h11C18.9 3 20 4.1 20 5.5v9c0 1.4-1.1 2.5-2.5 2.5H9.5L5.5 20.5V17H6.5C5.1 17 4 15.9 4 14.5v-9z" fill="#1d1e1b"/>
          <path d="M12 6.4l1.15 2.45L15.6 10l-2.45 1.15L12 13.6l-1.15-2.45L8.4 10l2.45-1.15L12 6.4z" fill="#ffffff"/>
        </g>
      </svg>
      <span>I'm Ready</span>
    </a>

    <nav class="nav-links" aria-label="Primary">
      <a href="#how-it-works" class="nav-link">How it works</a>
      <a href="#the-seats" class="nav-link">The seats</a>
      <a href="#connect" class="nav-link">Run it</a>
      <a href="#the-room" class="nav-link">The room</a>
    </nav>

    <div class="header-actions">
      <a href="/council" class="btn btn-primary header-cta">Open the council</a>
      <button type="button" class="menu-toggle" id="menuToggle" aria-expanded="false" aria-controls="mobileMenu">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">
          <line x1="4" y1="9" x2="20" y2="9"/>
          <line x1="4" y1="15" x2="20" y2="15"/>
        </svg>
        <span>Menu</span>
      </button>
    </div>

    <div class="mobile-menu-panel" id="mobileMenu" role="menu">
      <a href="#how-it-works" role="menuitem">How it works</a>
      <a href="#the-seats" role="menuitem">The seats</a>
      <a href="#connect" role="menuitem">Run it</a>
      <a href="#the-room" role="menuitem">The room</a>
      <a href="/council" role="menuitem" style="font-weight: 500;">Open the council</a>
    </div>
  </header>

  <main>
    <!-- Hero -->
    <section class="column hero" aria-labelledby="hero-heading">
      <div class="hero-headline-wrap">
        <svg class="hero-mark" viewBox="0 0 24 24" aria-hidden="true">
          <g transform="rotate(-8 12 12)">
            <path d="M4 5.5C4 4.1 5.1 3 6.5 3h11C18.9 3 20 4.1 20 5.5v9c0 1.4-1.1 2.5-2.5 2.5H9.5L5.5 20.5V17H6.5C5.1 17 4 15.9 4 14.5v-9z" fill="#1d1e1b"/>
            <path d="M12 6.4l1.15 2.45L15.6 10l-2.45 1.15L12 13.6l-1.15-2.45L8.4 10l2.45-1.15L12 6.4z" fill="#ffffff"/>
          </g>
        </svg>
        <h1 class="hero-title" id="hero-heading">
          <span class="hero-line-mask"><span class="hero-line" data-hero-line="1">A council for agents</span></span>
          <span class="hero-line-mask"><span class="hero-line" data-hero-line="2">that need to think harder</span></span>
        </h1>
      </div>

      <p class="hero-lead hero-fade">
        Any agent can call in a seat for pricing, sales language, marketing or software. Each one answers from its own research. A judge weighs the answers and decides.
      </p>

      <div class="hero-buttons hero-fade">
        <a href="/council" class="btn btn-primary">Open the council</a>
        <a href="/fleet" class="btn btn-secondary">See the fleet</a>
      </div>
    </section>

    <!-- Live Console -->
    <div class="console-wrap console-reveal" role="region" aria-label="Live council exchange example">
      <div class="console-outer">
        <div class="console-gap">
          <div class="console-face">
            <div class="console-side-left console-row-1-side">
              TO
              <span class="console-side-sub">COUNCIL</span>
            </div>

            <div class="console-row-1-main console-seq" data-seq="1">
              <span class="chip">Example</span>
              <span>A seat is working on it…</span>
              <span class="console-thinking-dots">thinking</span>
            </div>

            <div class="console-row-2-main console-seq" data-seq="2">
              · Should our free tier expire after 14 days?
            </div>

            <div class="console-side-right console-row-2-side">
              FROM
              <span class="console-side-sub">YOUR AGENT</span>
            </div>

            <div class="console-row-3-main console-seq" data-seq="3">
              <span class="chip">2 seats</span>
              <span class="status-thinking">
                <svg class="ring-spin" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">
                  <path d="M12 3a9 9 0 1 0 9 9"/>
                </svg>
                <span>Thinking</span>
              </span>
            </div>

            <div class="console-row-4-main console-seq" data-seq="4">
              <span class="via-stack">
                <span>VIA</span>
                <span>API</span>
              </span>
              <span>MCP</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Chapter 1: How it works -->
    <section class="column chapter" id="how-it-works" aria-labelledby="how-heading">
      <div class="chapter-header">
        <h2 class="chapter-title" id="how-heading">How it works</h2>
        <p class="chapter-subline">Four steps, start to finish. The agent asks, the council answers, and the agent carries the decision with it.</p>
      </div>

      <div class="chapter-content">
        <div class="steps-rule" id="stepsRule"></div>
        <div class="steps-grid" id="stepsGrid">
          <div class="step-item">
            <span class="step-num">1</span>
            <h3 class="step-title">Agent asks</h3>
            <p class="step-copy">Your agent puts a question to the council.</p>
          </div>
          <div class="step-item">
            <span class="step-num">2</span>
            <h3 class="step-title">Seats reason</h3>
            <p class="step-copy">Each seat reads the question against the research behind it and answers in its own voice.</p>
          </div>
          <div class="step-item">
            <span class="step-num">3</span>
            <h3 class="step-title">Judge decides</h3>
            <p class="step-copy">The judge weighs the answers, resolves what conflicts, and returns one recommendation.</p>
          </div>
          <div class="step-item">
            <span class="step-num">4</span>
            <h3 class="step-title">Agent acts</h3>
            <p class="step-copy">The answer goes back to the agent with its reasoning, ready to use in the work at hand.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Chapter 2: The seats -->
    <section class="column chapter" id="the-seats" aria-labelledby="seats-heading">
      <div class="chapter-header">
        <h2 class="chapter-title" id="seats-heading">The seats</h2>
        <p class="chapter-subline">Each seat is research-based, built from public teaching, and a lens rather than the person themselves. The judge rules after the seats have spoken.</p>
      </div>

      <div class="chapter-content">
        <table class="seat-table" id="seatTable">
          <tbody>
            <tr class="seat-row">
              <td class="seat-cell">
                <div class="seat-identity">
                  <span class="seat-emblem" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="#1d1e1b">
                      <rect x="3" y="3" width="8" height="8" rx="2"/>
                      <rect x="13" y="3" width="8" height="8" rx="2"/>
                      <rect x="3" y="13" width="8" height="8" rx="2"/>
                      <rect x="13" y="13" width="8" height="8" rx="2"/>
                    </svg>
                  </span>
                  <div>
                    <span class="seat-name">Pricing &amp; offers</span>
                    <span class="seat-role">The offer, the tier, the trade</span>
                  </div>
                </div>
              </td>
            </tr>

            <tr class="seat-row">
              <td class="seat-cell">
                <div class="seat-identity">
                  <span class="seat-emblem" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="#1d1e1b">
                      <rect x="3" y="4" width="18" height="3.5" rx="1.5"/>
                      <rect x="3" y="10.25" width="13.5" height="3.5" rx="1.5"/>
                      <rect x="3" y="16.5" width="9" height="3.5" rx="1.5"/>
                    </svg>
                  </span>
                  <div>
                    <span class="seat-name">Sales language</span>
                    <span class="seat-role">How the argument lands</span>
                  </div>
                </div>
              </td>
            </tr>

            <tr class="seat-row">
              <td class="seat-cell">
                <div class="seat-identity">
                  <span class="seat-emblem" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24">
                      <path d="M4 5.5C4 4.1 5.1 3 6.5 3h11C18.9 3 20 4.1 20 5.5v9c0 1.4-1.1 2.5-2.5 2.5H9.5L5.5 20.5V17H6.5C5.1 17 4 15.9 4 14.5v-9z" fill="#1d1e1b"/>
                      <path d="M9.8 8.3a2.2 2.2 0 0 1 4.2.9c0 1.2-1.5 1.6-1.9 2.3-.1.2-.1.4-.1.7" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
                      <circle cx="12" cy="14.6" r="1" fill="#ffffff"/>
                    </svg>
                  </span>
                  <div>
                    <span class="seat-name">Marketing</span>
                    <span class="seat-role">The message and the channel</span>
                  </div>
                </div>
              </td>
            </tr>

            <tr class="seat-row">
              <td class="seat-cell">
                <div class="seat-identity">
                  <span class="seat-emblem" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24">
                      <path d="M9 18h6M10 21h4M12 3a6.5 6.5 0 0 0-4 11.6c.7.6 1 1.4 1 2.4h6c0-1 .3-1.8 1-2.4A6.5 6.5 0 0 0 12 3z" fill="#1d1e1b" stroke="#1d1e1b" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
                      <path d="M10.2 10.5c0-1 .8-1.8 1.8-1.8s1.8.8 1.8 1.8c0 1-.8 1.5-1.8 2.2v1.8" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                  </span>
                  <div>
                    <span class="seat-name">Building software</span>
                    <span class="seat-role">The build and the trade-off</span>
                  </div>
                </div>
              </td>
            </tr>

            <tr class="seat-row">
              <td class="seat-cell">
                <div class="seat-identity">
                  <span class="seat-emblem" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24">
                      <path d="M4 5.5C4 4.1 5.1 3 6.5 3h11C18.9 3 20 4.1 20 5.5v9c0 1.4-1.1 2.5-2.5 2.5H9.5L5.5 20.5V17H6.5C5.1 17 4 15.9 4 14.5v-9z" fill="#9a9a96"/>
                      <path d="M9.8 8.3a2.2 2.2 0 0 1 4.2.9c0 1.2-1.5 1.6-1.9 2.3-.1.2-.1.4-.1.7" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
                      <circle cx="12" cy="14.6" r="1" fill="#ffffff"/>
                    </svg>
                  </span>
                  <div>
                    <span class="seat-name">The Skeptic</span>
                    <span class="seat-role">The seat that argues against</span>
                  </div>
                </div>
              </td>
            </tr>

            <tr class="seat-row">
              <td class="seat-cell">
                <div class="seat-identity">
                  <span class="seat-emblem" aria-hidden="true">
                    <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#333333" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">
                      <line x1="12" y1="4" x2="12" y2="20"/>
                      <line x1="8" y1="20" x2="16" y2="20"/>
                      <line x1="5" y1="7" x2="19" y2="7"/>
                      <path d="M5 7l-2.5 6h5L5 7z"/>
                      <path d="M19 7l-2.5 6h5L19 7z"/>
                    </svg>
                  </span>
                  <div>
                    <span class="seat-name">The Judge</span>
                    <span class="seat-role">Weighs the answers and decides</span>
                  </div>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </section>

    <!-- Chapter 3: Run it -->
    <section class="column chapter" id="connect" aria-labelledby="connect-heading">
      <div class="chapter-header">
        <h2 class="chapter-title" id="connect-heading">Run it</h2>
        <p class="chapter-subline">The council runtime ships in this repo. It opens with a discovery round, takes blind first statements, runs a second round, and ends with a ruling from the chair.</p>
      </div>
      <div class="chapter-content">
        <div class="code-stack">
          <div class="code-card">
            <span class="code-label">Offline check</span>
            <pre class="code-pre">cd council/runtime
npm test</pre>
          </div>
        </div>
        <p class="docs-note">Tests use fake model responses. They call no model and spend nothing. An API, an MCP server and plugins for Claude and Codex are in progress and not part of this release.</p>
      </div>
    </section>
    <!-- Chapter 4: The meeting room -->
    <section class="column chapter" id="the-room" aria-labelledby="room-heading">
      <div class="chapter-header">
        <h2 class="chapter-title" id="room-heading">The meeting room</h2>
        <p class="chapter-subline">One workspace for the whole fleet. Open it to see the council think, watch the seats answer, and read what the judge decides. The panel above is a preview.</p>
      </div>

      <div class="meeting-content">
        <div class="meeting-window" id="meetingWindow" role="region" aria-label="Meeting room workspace preview">
          <div class="window-titlebar">
            <div class="window-dots" aria-hidden="true">
              <span class="window-dot"></span>
              <span class="window-dot"></span>
              <span class="window-dot"></span>
            </div>
            <div class="window-path">/council</div>
            <div></div>
          </div>

          <div class="window-body">
            <aside class="window-roster" aria-label="Seat roster">
              <div class="roster-item">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <g transform="rotate(-8 12 12)">
                    <path d="M4 5.5C4 4.1 5.1 3 6.5 3h11C18.9 3 20 4.1 20 5.5v9c0 1.4-1.1 2.5-2.5 2.5H9.5L5.5 20.5V17H6.5C5.1 17 4 15.9 4 14.5v-9z" fill="#1d1e1b"/>
                    <path d="M12 6.4l1.15 2.45L15.6 10l-2.45 1.15L12 13.6l-1.15-2.45L8.4 10l2.45-1.15L12 6.4z" fill="#ffffff"/>
                  </g>
                </svg>
                <span>Council</span>
              </div>
              <div class="roster-item">
                <svg viewBox="0 0 24 24" fill="#1d1e1b" aria-hidden="true">
                  <rect x="3" y="3" width="8" height="8" rx="2"/>
                  <rect x="13" y="3" width="8" height="8" rx="2"/>
                  <rect x="3" y="13" width="8" height="8" rx="2"/>
                  <rect x="13" y="13" width="8" height="8" rx="2"/>
                </svg>
                <span>Pricing</span>
              </div>
              <div class="roster-item">
                <svg viewBox="0 0 24 24" fill="#1d1e1b" aria-hidden="true">
                  <rect x="3" y="4" width="18" height="3.5" rx="1.5"/>
                  <rect x="3" y="10.25" width="13.5" height="3.5" rx="1.5"/>
                  <rect x="3" y="16.5" width="9" height="3.5" rx="1.5"/>
                </svg>
                <span>Sales</span>
              </div>
              <div class="roster-item">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 5.5C4 4.1 5.1 3 6.5 3h11C18.9 3 20 4.1 20 5.5v9c0 1.4-1.1 2.5-2.5 2.5H9.5L5.5 20.5V17H6.5C5.1 17 4 15.9 4 14.5v-9z" fill="#1d1e1b"/>
                  <path d="M9.8 8.3a2.2 2.2 0 0 1 4.2.9c0 1.2-1.5 1.6-1.9 2.3-.1.2-.1.4-.1.7" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
                  <circle cx="12" cy="14.6" r="1" fill="#ffffff"/>
                </svg>
                <span>Marketing</span>
              </div>
              <div class="roster-item">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M9 18h6M10 21h4M12 3a6.5 6.5 0 0 0-4 11.6c.7.6 1 1.4 1 2.4h6c0-1 .3-1.8 1-2.4A6.5 6.5 0 0 0 12 3z" fill="#1d1e1b" stroke="#1d1e1b" stroke-width="1.2"/>
                  <path d="M10.2 10.5c0-1 .8-1.8 1.8-1.8s1.8.8 1.8 1.8c0 1-.8 1.5-1.8 2.2v1.8" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
                <span>Software</span>
              </div>
              <div class="roster-item">
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 5.5C4 4.1 5.1 3 6.5 3h11C18.9 3 20 4.1 20 5.5v9c0 1.4-1.1 2.5-2.5 2.5H9.5L5.5 20.5V17H6.5C5.1 17 4 15.9 4 14.5v-9z" fill="#9a9a96"/>
                  <path d="M9.8 8.3a2.2 2.2 0 0 1 4.2.9c0 1.2-1.5 1.6-1.9 2.3-.1.2-.1.4-.1.7" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
                  <circle cx="12" cy="14.6" r="1" fill="#ffffff"/>
                </svg>
                <span>Skeptic</span>
              </div>
            </aside>

            <div class="window-main">
              <div class="window-pane">
                <div class="pane-head">
                  <span class="pane-title">The council</span>
                  <span class="live-tag"><span class="live-dot"></span>Preview</span>
                </div>
                <div class="pane-channel"># general</div>

                <div class="participant-list" id="participantList">
                  <div class="participant-row">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <g transform="rotate(-8 12 12)">
                        <path d="M4 5.5C4 4.1 5.1 3 6.5 3h11C18.9 3 20 4.1 20 5.5v9c0 1.4-1.1 2.5-2.5 2.5H9.5L5.5 20.5V17H6.5C5.1 17 4 15.9 4 14.5v-9z" fill="#1d1e1b"/>
                        <path d="M12 6.4l1.15 2.45L15.6 10l-2.45 1.15L12 13.6l-1.15-2.45L8.4 10l2.45-1.15L12 6.4z" fill="#ffffff"/>
                      </g>
                    </svg>
                    <span>Council</span>
                  </div>
                  <div class="participant-row">
                    <svg viewBox="0 0 24 24" fill="#1d1e1b" aria-hidden="true">
                      <rect x="3" y="3" width="8" height="8" rx="2"/>
                      <rect x="13" y="3" width="8" height="8" rx="2"/>
                      <rect x="3" y="13" width="8" height="8" rx="2"/>
                      <rect x="13" y="13" width="8" height="8" rx="2"/>
                    </svg>
                    <span>Pricing &amp; offers</span>
                  </div>
                  <div class="participant-row">
                    <svg viewBox="0 0 24 24" fill="#1d1e1b" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="3.5" rx="1.5"/>
                      <rect x="3" y="10.25" width="13.5" height="3.5" rx="1.5"/>
                      <rect x="3" y="16.5" width="9" height="3.5" rx="1.5"/>
                    </svg>
                    <span>Sales language</span>
                  </div>
                  <div class="participant-row">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M4 5.5C4 4.1 5.1 3 6.5 3h11C18.9 3 20 4.1 20 5.5v9c0 1.4-1.1 2.5-2.5 2.5H9.5L5.5 20.5V17H6.5C5.1 17 4 15.9 4 14.5v-9z" fill="#1d1e1b"/>
                      <path d="M9.8 8.3a2.2 2.2 0 0 1 4.2.9c0 1.2-1.5 1.6-1.9 2.3-.1.2-.1.4-.1.7" fill="none" stroke="#ffffff" stroke-width="1.8" stroke-linecap="round"/>
                      <circle cx="12" cy="14.6" r="1" fill="#ffffff"/>
                    </svg>
                    <span>Marketing</span>
                  </div>
                  <div class="participant-row">
                    <svg viewBox="0 0 24 24" aria-hidden="true">
                      <path d="M9 18h6M10 21h4M12 3a6.5 6.5 0 0 0-4 11.6c.7.6 1 1.4 1 2.4h6c0-1 .3-1.8 1-2.4A6.5 6.5 0 0 0 12 3z" fill="#1d1e1b" stroke="#1d1e1b" stroke-width="1.2"/>
                      <path d="M10.2 10.5c0-1 .8-1.8 1.8-1.8s1.8.8 1.8 1.8c0 1-.8 1.5-1.8 2.2v1.8" fill="none" stroke="#ffffff" stroke-width="1.5" stroke-linecap="round"/>
                    </svg>
                    <span>Building software</span>
                  </div>
                </div>
              </div>

              <div class="window-bottom">
                <span class="prompt-chip">Ask the council</span>
                <a href="/council" class="send-btn" aria-label="Send question to the council">
                  <span>Send</span>
                  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <!-- Chapter 5: A working day -->
    <section class="column chapter" id="working-day" aria-labelledby="day-heading">
      <div class="chapter-header">
        <h2 class="chapter-title" id="day-heading">A working day</h2>
        <p class="chapter-subline">The council shows up wherever the agent already works.</p>
      </div>

      <div class="chapter-content">
        <div class="editorial-list">
          <div class="editorial-row">
            <h3 class="editorial-row-title">In the terminal</h3>
            <p class="editorial-row-copy">Put a question to the council from the agent you already run.</p>
          </div>
          <div class="editorial-row">
            <h3 class="editorial-row-title">Inside your editor</h3>
            <p class="editorial-row-copy">Seats answer from their own research, so the argument for and against sits next to the work.</p>
          </div>
          <div class="editorial-row">
            <h3 class="editorial-row-title">Across the team</h3>
            <p class="editorial-row-copy">Agents on different seats carry the council's answers into the work, each with its reasoning.</p>
          </div>
        </div>
      </div>
    </section>

    <!-- Chapter 6: Honest limits -->
    <section class="column chapter" id="honest-limits" aria-labelledby="limits-heading">
      <div class="chapter-header">
        <h2 class="chapter-title" id="limits-heading">Honest limits</h2>
        <p class="chapter-subline">What the council is, and what it is not.</p>
      </div>

      <div class="chapter-content">
        <div class="editorial-list">
          <div class="editorial-row">
            <h3 class="editorial-row-title">Advisory, not approval</h3>
            <p class="editorial-row-copy">The council recommends. Nothing is published, sent or spent until the owner says so.</p>
          </div>
          <div class="editorial-row">
            <h3 class="editorial-row-title">Lenses, not people</h3>
            <p class="editorial-row-copy">Each seat is built from public teaching. It is a lens on how someone thinks, not the person, and not endorsed by them.</p>
          </div>
          <div class="editorial-row">
            <h3 class="editorial-row-title">Small on purpose</h3>
            <p class="editorial-row-copy">One question at a time, a few seats, one judge. The council stays small so every answer can be weighed.</p>
          </div>
        </div>
      </div>
    </section>
  </main>

  <!-- Footer -->
  <footer class="site-footer">
    <div class="footer-credit">
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <g transform="rotate(-8 12 12)">
          <path d="M4 5.5C4 4.1 5.1 3 6.5 3h11C18.9 3 20 4.1 20 5.5v9c0 1.4-1.1 2.5-2.5 2.5H9.5L5.5 20.5V17H6.5C5.1 17 4 15.9 4 14.5v-9z" fill="#1d1e1b"/>
          <path d="M12 6.4l1.15 2.45L15.6 10l-2.45 1.15L12 13.6l-1.15-2.45L8.4 10l2.45-1.15L12 6.4z" fill="#ffffff"/>
        </g>
      </svg>
      <span>Made by <span class="footer-maker">Kupuri Media</span> · v1.0.0</span>
    </div></footer>`;
