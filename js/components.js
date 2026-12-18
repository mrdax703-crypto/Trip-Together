/* =========================================================
   TRIP TOGETHER — UI Component Renderers
   ========================================================= */

import { state, getPersonById } from './state.js';

export function escapeHtml(str = '') {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function formatDateRange(depart, ret) {
  if (!depart || !ret) return 'Flexible Dates';
  const opts = { month: 'short', day: 'numeric' };
  const d1 = new Date(`${depart}T00:00:00`);
  const d2 = new Date(`${ret}T00:00:00`);
  if (Number.isNaN(d1.getTime()) || Number.isNaN(d2.getTime())) return `${depart} – ${ret}`;
  return `${d1.toLocaleDateString('en-US', opts)} – ${d2.toLocaleDateString('en-US', { ...opts, year: 'numeric' })}`;
}

export function formatMonthLabel(ym) {
  if (!ym) return 'Flexible';
  const [y, m] = ym.split('-');
  const d = new Date(Number(y), Number(m) - 1, 1);
  if (Number.isNaN(d.getTime())) return ym;
  return d.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export function renderBuddyCard(traveler) {
  const isConnected = state.connectedIds.includes(traveler.id);
  const interests = traveler.interests.slice(0, 3).map((i) => `<span class="chip chip-sky">${escapeHtml(i)}</span>`).join('');
  return `
    <article class="buddy-card" data-buddy-id="${escapeHtml(traveler.id)}">
      <div class="buddy-card-top">
        <div class="avatar-wrap">
          <div class="avatar-circle" style="background:${traveler.avatarColor}">${escapeHtml(traveler.initials)}</div>
          ${traveler.verified ? '<span class="verified-badge" title="Verified Traveler">✓</span>' : ''}
        </div>
        <div class="buddy-meta">
          <div class="buddy-name-row">
            <h3 class="buddy-name">${escapeHtml(traveler.name)}, ${traveler.age}</h3>
            <span class="match-pill">${traveler.match}% Match</span>
          </div>
          <p class="buddy-location">${escapeHtml(traveler.location)}</p>
        </div>
      </div>

      <p class="buddy-bio">${escapeHtml(traveler.bio)}</p>

      <div class="chip-list">${interests}</div>

      <div class="buddy-details-list">
        <div class="buddy-detail-item">
          <span>Destinations</span>
          <strong>${escapeHtml(traveler.preferredDestinations.slice(0, 2).join(', '))}</strong>
        </div>
        <div class="buddy-detail-item">
          <span>Target Month</span>
          <strong>${formatMonthLabel(traveler.travelMonth)}</strong>
        </div>
        <div class="buddy-detail-item">
          <span>Est. Budget</span>
          <strong>₹${Number(traveler.budget).toLocaleString()}</strong>
        </div>
      </div>

      <div class="card-actions">
        <button type="button" class="btn btn-outline btn-sm" data-action="view-buddy" data-id="${escapeHtml(traveler.id)}">View Profile</button>
        <button type="button" class="btn btn-sm ${isConnected ? 'btn-connected' : 'btn-primary'}" data-action="connect-buddy" data-id="${escapeHtml(traveler.id)}">
          ${isConnected ? '✓ Connected' : 'Connect'}
        </button>
      </div>
    </article>
  `;
}

export function renderTripCard(trip, isPreview = false) {
  const isJoined = !isPreview && state.joinedTripIds.includes(trip.id);
  const isSaved = !isPreview && state.savedTripIds.includes(trip.id);
  const memberList = trip.members || ['u-aarav'];
  const spotsLeft = Math.max(0, Number(trip.maxTravelers) - memberList.length);

  const stackHtml = memberList.slice(0, 4).map((mId) => {
    const p = getPersonById(mId);
    const initials = p ? p.initials : 'TT';
    const color = p ? p.avatarColor : 'linear-gradient(135deg, #0EA5E9, #0F172A)';
    return `<span class="avatar-stack-dot" style="background:${color}" title="${escapeHtml(p?.name || 'Traveler')}">${escapeHtml(initials)}</span>`;
  }).join('');

  return `
    <article class="trip-card" data-trip-id="${escapeHtml(trip.id)}">
      <div class="trip-card-media">
        <img src="${escapeHtml(trip.image)}" alt="${escapeHtml(trip.destination)}" />
        <span class="trip-cat-badge">${escapeHtml(trip.category)}</span>
        ${!isPreview ? `
          <button type="button" class="trip-save-btn ${isSaved ? 'saved' : ''}" data-action="save-trip" data-id="${escapeHtml(trip.id)}" aria-label="${isSaved ? 'Remove from saved trips' : 'Save trip'}">
            ${isSaved ? '♥' : '♡'}
          </button>
        ` : ''}
        <span class="trip-budget-badge">₹${Number(trip.budget || 0).toLocaleString()} / person</span>
      </div>

      <div class="trip-card-body">
        <div class="trip-dest-line">
          <span>📍 ${escapeHtml(trip.destination)}</span>
          <span>📅 ${formatDateRange(trip.departureDate, trip.returnDate)}</span>
        </div>

        <h3 class="trip-title">${escapeHtml(trip.title)}</h3>
        <p class="trip-desc">${escapeHtml(trip.description)}</p>

        <div class="trip-meta-row">
          <div class="avatar-stack">
            ${stackHtml}
            <span style="margin-left:8px;font-weight:600;">${memberList.length}/${trip.maxTravelers} Travelers</span>
          </div>
          <span class="spots-left">${spotsLeft > 0 ? `${spotsLeft} spots left` : 'Full Group'}</span>
        </div>

        <div class="card-actions">
          <button type="button" class="btn btn-outline btn-sm" ${isPreview ? 'disabled' : ''} data-action="view-trip" data-id="${escapeHtml(trip.id)}">View Details</button>
          <button type="button" class="btn btn-sm ${isJoined ? 'btn-joined' : 'btn-accent'}" ${isPreview ? 'disabled' : ''} data-action="join-trip" data-id="${escapeHtml(trip.id)}">
            ${isJoined ? '✓ Joined' : 'Join Trip'}
          </button>
        </div>
      </div>
    </article>
  `;
}

export function renderChatWorkspace(activeTab = 'chat', searchQuery = '') {
  const chats = state.chats.filter((c) =>
    !searchQuery || c.title.toLowerCase().includes(searchQuery.toLowerCase()) || c.subtitle.toLowerCase().includes(searchQuery.toLowerCase())
  );
  const activeChat = state.chats.find((c) => c.id === state.activeChatId) || state.chats[0];
  const linkedTrip = state.trips.find((t) => t.id === activeChat?.tripId);

  const channelListHtml = chats.map((chat) => {
    const lastMsg = chat.messages[chat.messages.length - 1];
    return `
      <button type="button" class="chat-channel-item ${chat.id === activeChat?.id ? 'active' : ''}" data-action="select-chat" data-id="${escapeHtml(chat.id)}">
        <img src="${escapeHtml(chat.image)}" alt="${escapeHtml(chat.title)}" class="chat-channel-thumb" />
        <div class="chat-channel-meta">
          <div class="chat-channel-title-row">
            <span class="chat-channel-title">${escapeHtml(chat.title)}</span>
            ${chat.unread > 0 ? `<span class="chat-unread">${chat.unread}</span>` : ''}
          </div>
          <div class="chat-channel-preview">${escapeHtml(lastMsg ? `${lastMsg.senderName.split(' ')[0]}: ${lastMsg.text}` : chat.subtitle)}</div>
        </div>
      </button>
    `;
  }).join('');

  let mainBodyHtml = '';
  if (!activeChat) {
    mainBodyHtml = `<div class="chat-subpanel"><p>No group chat selected.</p></div>`;
  } else if (activeTab === 'chat') {
    const msgsHtml = activeChat.messages.map((m) => {
      const isSelf = state.currentUser ? m.senderId === state.currentUser.id : m.senderId === 'user-self';
      return `
        <div class="chat-msg ${isSelf ? 'self' : ''}">
          <div class="chat-msg-avatar" style="background:${m.color}">${escapeHtml(m.initials)}</div>
          <div class="chat-msg-bubble">
            <div class="chat-msg-head">
              <strong>${escapeHtml(m.senderName)}</strong>
              <span>${escapeHtml(m.time)}</span>
            </div>
            <div class="chat-msg-text">${escapeHtml(m.text)}</div>
            ${m.card ? `
              <div class="chat-plan-card">
                <strong>📌 ${escapeHtml(m.card.title)}</strong>
                <div>${escapeHtml(m.card.detail)}</div>
              </div>
            ` : ''}
          </div>
        </div>
      `;
    }).join('');

    mainBodyHtml = `
      <div class="chat-messages-area" id="chat-messages-area">${msgsHtml}</div>
      <div class="chat-composer-wrap">
        <div class="chat-quick-actions">
          <button type="button" class="chat-quick-btn" data-action="share-template" data-kind="stay">🏨 Share Stay Idea</button>
          <button type="button" class="chat-quick-btn" data-action="share-template" data-kind="budget">💰 Share Budget Split</button>
          <button type="button" class="chat-quick-btn" data-action="share-template" data-kind="schedule">🗓️ Share Day Plan</button>
        </div>
        <form id="chat-composer-form" class="chat-composer-form">
          <input type="text" id="chat-message-input" placeholder="Message ${escapeHtml(activeChat.title)}..." autocomplete="off" required />
          <button type="submit" class="btn btn-primary btn-sm">Send</button>
        </form>
      </div>
    `;
  } else if (activeTab === 'plan') {
    const items = linkedTrip?.itinerary || [
      { day: 'Day 1', title: 'Arrival & Group Welcome', detail: 'Airport meetup, check-in, and dinner briefing.' },
      { day: 'Day 2', title: 'Main Exploration Day', detail: 'Full-day guided excursion and shared local lunch.' }
    ];
    mainBodyHtml = `
      <div class="chat-subpanel">
        <h4 style="margin-bottom:14px;">Shared Trip Schedule &amp; Highlights</h4>
        ${items.map((item) => `
          <div class="itinerary-item">
            <span class="itinerary-day">${escapeHtml(item.day)}</span>
            <div>
              <strong style="display:block;margin-bottom:4px;">${escapeHtml(item.title)}</strong>
              <p style="font-size:0.88rem;color:var(--text-muted);">${escapeHtml(item.detail)}</p>
            </div>
          </div>
        `).join('')}
      </div>
    `;
  } else if (activeTab === 'budget') {
    const bd = linkedTrip?.budgetBreakdown || { stays: 320, transport: 210, food: 140, permitsAndActivities: 90 };
    const total = bd.stays + bd.transport + bd.food + bd.permitsAndActivities;
    mainBodyHtml = `
      <div class="chat-subpanel">
        <h4 style="margin-bottom:14px;">Estimated Per-Person Budget Breakdown (₹${total})</h4>
        <div class="budget-split-grid">
          <div class="budget-stat-box"><span>Shared Stays &amp; Villas</span><strong>₹${bd.stays}</strong></div>
          <div class="budget-stat-box"><span>Local Transport &amp; Fuel</span><strong>₹${bd.transport}</strong></div>
          <div class="budget-stat-box"><span>Group Meals &amp; Cafes</span><strong>₹${bd.food}</strong></div>
          <div class="budget-stat-box"><span>Activities &amp; Permits</span><strong>₹${bd.permitsAndActivities}</strong></div>
        </div>
        <p style="font-size:0.86rem;color:var(--text-muted);">Splitting stays and transport across ${activeChat.members.length} group members saves an estimated 32% compared to solo booking.</p>
      </div>
    `;
  } else if (activeTab === 'members') {
    const membersFull = activeChat.members.map((mId, idx) => {
      const p = getPersonById(mId);
      if (!p) return '';
      return `
        <div class="chat-member-row" data-action="view-buddy" data-id="${escapeHtml(p.id)}">
          <div class="chat-msg-avatar" style="background:${p.avatarColor}">${escapeHtml(p.initials)}</div>
          <div class="chat-member-info">
            <strong>${escapeHtml(p.name)}</strong>
            <span>${escapeHtml(p.location)} • ${(p.interests || []).slice(0, 2).join(', ')}</span>
          </div>
          ${idx === 0 ? '<span class="role-tag">Host</span>' : ''}
        </div>
      `;
    }).join('');
    mainBodyHtml = `<div class="chat-subpanel"><h4 style="margin-bottom:14px;">Group Members (${activeChat.members.length})</h4><div style="display:grid;gap:10px;">${membersFull}</div></div>`;
  }

  const rightMembersHtml = (activeChat?.members || []).map((mId, idx) => {
    const p = getPersonById(mId);
    if (!p) return '';
    return `
      <div class="chat-member-row" data-action="view-buddy" data-id="${escapeHtml(p.id)}">
        <div class="chat-msg-avatar" style="background:${p.avatarColor}">${escapeHtml(p.initials)}</div>
        <div class="chat-member-info">
          <strong>${escapeHtml(p.name)}</strong>
          <span>${escapeHtml(p.location)}</span>
        </div>
        ${idx === 0 ? '<span class="role-tag">Host</span>' : ''}
      </div>
    `;
  }).join('');

  return `
    <aside class="chat-sidebar">
      <div class="chat-sidebar-head">
        <h3>Trip Channels (${state.chats.length})</h3>
        <input type="text" id="chat-channel-search" class="chat-search-input" placeholder="Search trip chats..." value="${escapeHtml(searchQuery)}" />
      </div>
      <div class="chat-channel-list">${channelListHtml || '<p style="padding:12px;font-size:0.85rem;color:var(--text-muted);">No matching chats.</p>'}</div>
    </aside>

    <div class="chat-main">
      <div class="chat-main-header">
        <div class="chat-main-title">
          <h3>${escapeHtml(activeChat?.title || 'Trip Chat')}</h3>
          <span>${escapeHtml(activeChat?.subtitle || '')} • ${activeChat?.members.length || 0} members</span>
        </div>
        <div class="chat-tabs">
          <button type="button" class="chat-tab-btn ${activeTab === 'chat' ? 'active' : ''}" data-action="chat-tab" data-tab="chat">Chat</button>
          <button type="button" class="chat-tab-btn ${activeTab === 'plan' ? 'active' : ''}" data-action="chat-tab" data-tab="plan">Itinerary</button>
          <button type="button" class="chat-tab-btn ${activeTab === 'budget' ? 'active' : ''}" data-action="chat-tab" data-tab="budget">Budget</button>
          <button type="button" class="chat-tab-btn ${activeTab === 'members' ? 'active' : ''}" data-action="chat-tab" data-tab="members">Members</button>
        </div>
      </div>
      ${mainBodyHtml}
    </div>

    <aside class="chat-members-panel">
      <div class="chat-members-head">
        <h4>Group Members (${activeChat?.members.length || 0})</h4>
      </div>
      <div class="chat-members-list">${rightMembersHtml}</div>
    </aside>
  `;
}

export function renderDashboard() {
  const user = state.currentUser;
  if (!user) return '';

  const pendingCount = state.requests.filter((r) => r.status === 'pending').length;
  const joinedTrips = state.trips.filter((t) => state.joinedTripIds.includes(t.id));
  const savedTrips = state.trips.filter((t) => state.savedTripIds.includes(t.id));
  const tab = state.dashboardTab || 'overview';

  let contentHtml = '';
  if (tab === 'overview') {
    contentHtml = `
      <div class="dash-kpi-grid">
        <div class="dash-kpi"><span>Joined Trips</span><strong>${joinedTrips.length}</strong></div>
        <div class="dash-kpi"><span>Travel Buddies</span><strong>${state.connectedIds.length}</strong></div>
        <div class="dash-kpi"><span>Saved Trips</span><strong>${savedTrips.length}</strong></div>
        <div class="dash-kpi"><span>Pending Requests</span><strong>${pendingCount}</strong></div>
      </div>

      <h3 style="margin-bottom:14px;">Edit Your Traveler Profile</h3>
      <form id="dash-profile-form" class="create-trip-form" style="box-shadow:none;padding:24px;">
        <div class="form-row-2">
          <div class="form-field">
            <label for="prof-name">Full Name</label>
            <input type="text" id="prof-name" value="${escapeHtml(user.name)}" required />
          </div>
          <div class="form-field">
            <label for="prof-location">Home City</label>
            <input type="text" id="prof-location" value="${escapeHtml(user.location || '')}" required />
          </div>
        </div>
        <div class="form-row-2">
          <div class="form-field">
            <label for="prof-age">Age</label>
            <input type="number" id="prof-age" min="18" max="90" value="${Number(user.age || 25)}" />
          </div>
          <div class="form-field">
            <label for="prof-budget">Typical Trip Budget (₹)</label>
            <input type="number" id="prof-budget" min="100" max="20000" value="${Number(user.budget || 1200)}" />
          </div>
        </div>
        <div class="form-field">
          <label for="prof-interests">Travel Interests (comma-separated)</label>
          <input type="text" id="prof-interests" value="${escapeHtml((user.interests || []).join(', '))}" />
        </div>
        <div class="form-field">
          <label for="prof-destinations">Preferred Destinations (comma-separated)</label>
          <input type="text" id="prof-destinations" value="${escapeHtml((user.preferredDestinations || []).join(', '))}" />
        </div>
        <div class="form-field">
          <label for="prof-bio">Travel Bio</label>
          <textarea id="prof-bio" rows="3">${escapeHtml(user.bio || '')}</textarea>
        </div>
        <button type="submit" class="btn btn-primary">Save Profile Changes</button>
      </form>
    `;
  } else if (tab === 'joined') {
    contentHtml = `
      <div class="section-header-row" style="margin-bottom:20px;">
        <div><h3>My Joined &amp; Hosted Trips (${joinedTrips.length})</h3><p style="color:var(--text-muted);font-size:0.9rem;">Access itineraries or jump directly into your group chats.</p></div>
        <button type="button" class="btn btn-primary btn-sm" data-action="go-section" data-target="create-trip">+ Create New Trip</button>
      </div>
      <div class="dash-list-grid">
        ${joinedTrips.length ? joinedTrips.map((t) => renderTripCard(t)).join('') : '<div class="empty-state"><h3>No trips joined yet</h3><p>Explore upcoming group trips and reserve your spot.</p></div>'}
      </div>
    `;
  } else if (tab === 'saved') {
    contentHtml = `
      <div style="margin-bottom:20px;"><h3>Saved Trips (${savedTrips.length})</h3><p style="color:var(--text-muted);font-size:0.9rem;">Trips you bookmarked to compare dates and budgets.</p></div>
      <div class="dash-list-grid">
        ${savedTrips.length ? savedTrips.map((t) => renderTripCard(t)).join('') : '<div class="empty-state"><h3>No saved trips</h3><p>Tap the heart icon on any trip card to save it for later.</p></div>'}
      </div>
    `;
  } else if (tab === 'buddies') {
    contentHtml = `
      <div style="margin-bottom:20px;"><h3>Discover Travel Buddies</h3><p style="color:var(--text-muted);font-size:0.9rem;">Connect with travelers matching your interests and budget.</p></div>
      <div class="dash-list-grid">
        ${state.travelers.slice(0, 6).map((b) => renderBuddyCard(b)).join('')}
      </div>
    `;
  } else if (tab === 'requests') {
    contentHtml = `
      <div style="margin-bottom:20px;"><h3>Trip Requests &amp; Invitations</h3><p style="color:var(--text-muted);font-size:0.9rem;">Accept or decline invitations from fellow travelers.</p></div>
      <div style="display:grid;gap:14px;">
        ${state.requests.map((req) => {
          const from = getPersonById(req.fromId);
          return `
            <div class="request-card">
              <div style="display:flex;align-items:center;gap:14px;flex:1;min-width:240px;">
                <div class="avatar-circle" style="width:46px;height:46px;font-size:0.95rem;background:${from?.avatarColor || '#0EA5E9'}">${escapeHtml(from?.initials || 'TT')}</div>
                <div>
                  <strong style="display:block;">${escapeHtml(req.title)}</strong>
                  <p style="font-size:0.86rem;color:var(--text-muted);margin:2px 0;">"${escapeHtml(req.message)}"</p>
                  <span style="font-size:0.76rem;color:var(--sky-600);font-weight:600;">${escapeHtml(req.time)} • Status: ${escapeHtml(req.status.toUpperCase())}</span>
                </div>
              </div>
              <div style="display:flex;gap:8px;">
                ${req.status === 'pending' ? `
                  <button type="button" class="btn btn-primary btn-sm" data-action="respond-request" data-id="${escapeHtml(req.id)}" data-decision="accepted">Accept</button>
                  <button type="button" class="btn btn-outline btn-sm" data-action="respond-request" data-id="${escapeHtml(req.id)}" data-decision="declined">Decline</button>
                ` : `<span class="chip ${req.status === 'accepted' ? 'chip-sky' : ''}">${req.status === 'accepted' ? '✓ Accepted' : 'Declined'}</span>`}
              </div>
            </div>
          `;
        }).join('')}
      </div>
    `;
  }

  return `
    <div class="container">
      <div class="section-header-row" style="margin-bottom:24px;">
        <div>
          <span class="section-eyebrow">Personal Travel Hub</span>
          <h2 class="section-title" style="margin-bottom:4px;">Welcome back, ${escapeHtml(user.name)}</h2>
          <p class="section-desc">Manage your profile, trips, invitations, and group chats from one place.</p>
        </div>
        <button type="button" class="btn btn-outline btn-sm" data-action="close-dashboard">← Back to Explore</button>
      </div>

      <div class="dashboard-shell">
        <aside class="dashboard-sidebar">
          <div class="dash-user-card">
            <div class="avatar-circle" style="width:48px;height:48px;font-size:1rem;background:${user.avatarColor}">${escapeHtml(user.initials)}</div>
            <div>
              <strong style="display:block;">${escapeHtml(user.name)}</strong>
              <span style="font-size:0.8rem;color:var(--text-muted);">${escapeHtml(user.location || 'Global Explorer')}</span>
            </div>
          </div>

          <nav class="dash-nav">
            <button type="button" class="dash-nav-btn ${tab === 'overview' ? 'active' : ''}" data-action="dash-tab" data-tab="overview">My Profile &amp; Overview</button>
            <button type="button" class="dash-nav-btn ${tab === 'joined' ? 'active' : ''}" data-action="dash-tab" data-tab="joined">Joined Trips <span>${joinedTrips.length}</span></button>
            <button type="button" class="dash-nav-btn ${tab === 'buddies' ? 'active' : ''}" data-action="dash-tab" data-tab="buddies">Discover Buddies</button>
            <button type="button" class="dash-nav-btn ${tab === 'requests' ? 'active' : ''}" data-action="dash-tab" data-tab="requests">Requests &amp; Invites ${pendingCount ? `<span class="notif-badge">${pendingCount}</span>` : ''}</button>
            <button type="button" class="dash-nav-btn ${tab === 'saved' ? 'active' : ''}" data-action="dash-tab" data-tab="saved">Saved Trips <span>${savedTrips.length}</span></button>
            <button type="button" class="dash-nav-btn" data-action="go-section" data-target="group-chat">Access Group Chats →</button>
            <button type="button" class="dash-nav-btn" data-action="go-section" data-target="create-trip">+ Create New Trip</button>
            <button type="button" class="dash-nav-btn" style="color:var(--rose-500);margin-top:8px;" data-action="logout">Log Out</button>
          </nav>
        </aside>

        <div class="dash-main">${contentHtml}</div>
      </div>
    </div>
  `;
}

export function renderAuthModal(mode = 'login') {
  return `
    <button type="button" class="modal-close-btn" data-action="close-modal" aria-label="Close">&times;</button>
    <div class="auth-split">
      <div class="auth-banner">
        <img src="assets/images/trip-beach.jpg" alt="Tropical travel" class="auth-banner-img" />
        <div class="auth-banner-content">
          <span class="section-eyebrow eyebrow-light">TRIP TOGETHER</span>
          <h2 style="font-size:1.75rem;margin-bottom:10px;">Don't Travel Alone, Find Your Travel Tribe!</h2>
          <p style="font-size:0.92rem;color:#E2E8F0;">Unlock verified traveler profiles, join curated group itineraries, and collaborate in live trip chats.</p>
        </div>
        <div class="auth-banner-content" style="font-size:0.84rem;color:#BAE6FD;">
          ✓ 12,400+ Travelers &nbsp;•&nbsp; ✓ Zero Booking Fees
        </div>
      </div>

      <div class="auth-form-pane">
        <div class="auth-tabs">
          <button type="button" class="auth-tab ${mode === 'login' ? 'active' : ''}" data-action="switch-auth" data-mode="login">Log In</button>
          <button type="button" class="auth-tab ${mode === 'signup' ? 'active' : ''}" data-action="switch-auth" data-mode="signup">Sign Up</button>
          <button type="button" class="auth-tab ${mode === 'forgot' ? 'active' : ''}" data-action="switch-auth" data-mode="forgot">Forgot Password</button>
        </div>

        ${mode === 'login' ? `
          <form id="auth-login-form" style="display:grid;gap:14px;">
            <div class="form-field">
              <label for="login-email">Email Address</label>
              <input type="email" id="login-email" required placeholder="jordan@triptogether.travel" />
            </div>
            <div class="form-field">
              <label for="login-password">Password</label>
              <input type="password" id="login-password" required placeholder="Enter your password" />
            </div>
            <div style="display:flex;justify-content:space-between;align-items:center;font-size:0.84rem;">
              <label style="display:flex;align-items:center;gap:6px;cursor:pointer;"><input type="checkbox" checked /> Remember me</label>
              <button type="button" class="footer-link-btn" style="color:var(--sky-600);font-weight:600;" data-action="switch-auth" data-mode="forgot">Forgot password?</button>
            </div>
            <button type="submit" class="btn btn-primary btn-full">Log In to Dashboard</button>
            <button type="button" class="btn btn-outline btn-full" data-action="demo-login">⚡ One-Click Demo Traveler Login</button>
          </form>
        ` : mode === 'signup' ? `
          <form id="auth-signup-form" style="display:grid;gap:12px;">
            <div class="form-row-2">
              <div class="form-field"><label for="su-name">Full Name *</label><input type="text" id="su-name" required placeholder="Priya Sharma" /></div>
              <div class="form-field"><label for="su-age">Age *</label><input type="number" id="su-age" min="18" max="90" value="24" required /></div>
            </div>
            <div class="form-row-2">
              <div class="form-field"><label for="su-email">Email *</label><input type="email" id="su-email" required placeholder="priya@example.com" /></div>
              <div class="form-field"><label for="su-city">Home City *</label><input type="text" id="su-city" required placeholder="Pune, India" /></div>
            </div>
            <div class="form-field">
              <label for="su-interests">Top Travel Interests</label>
              <input type="text" id="su-interests" placeholder="Mountains, Photography, Beaches" value="Mountains, Adventure, Photography" />
            </div>
            <div class="form-field">
              <label for="su-password">Password *</label>
              <input type="password" id="su-password" minlength="6" required placeholder="At least 6 characters" />
            </div>
            <button type="submit" class="btn btn-accent btn-full">Create My Free Account</button>
          </form>
        ` : `
          <form id="auth-forgot-form" style="display:grid;gap:14px;">
            <p style="font-size:0.9rem;color:var(--text-muted);">Enter the email associated with your TRIP TOGETHER account and we will send you password reset instructions.</p>
            <div class="form-field">
              <label for="forgot-email">Account Email *</label>
              <input type="email" id="forgot-email" required placeholder="you@example.com" />
            </div>
            <button type="submit" class="btn btn-primary btn-full">Send Reset Link</button>
            <button type="button" class="btn btn-outline btn-full" data-action="switch-auth" data-mode="login">Back to Log In</button>
          </form>
        `}
      </div>
    </div>
  `;
}

export function renderTravelerModal(traveler) {
  const isConnected = state.connectedIds.includes(traveler.id);
  return `
    <button type="button" class="modal-close-btn" data-action="close-modal" aria-label="Close">&times;</button>
    <div class="modal-body-pad">
      <div class="buddy-card-top" style="margin-bottom:18px;">
        <div class="avatar-wrap">
          <div class="avatar-circle" style="width:74px;height:74px;font-size:1.5rem;background:${traveler.avatarColor}">${escapeHtml(traveler.initials)}</div>
          ${traveler.verified ? '<span class="verified-badge">✓</span>' : ''}
        </div>
        <div>
          <h2 style="font-size:1.5rem;">${escapeHtml(traveler.name)}, ${traveler.age}</h2>
          <p style="color:var(--text-muted);">${escapeHtml(traveler.location)} • ${escapeHtml(traveler.travelStyle || 'Social Traveler')}</p>
          <div style="margin-top:6px;display:flex;gap:8px;flex-wrap:wrap;">
            <span class="match-pill">${traveler.match || 90}% Tribe Match</span>
            <span class="chip chip-orange">★ ${traveler.rating || 4.9} (${traveler.pastTrips || 8} Trips)</span>
          </div>
        </div>
      </div>

      <p style="margin-bottom:18px;color:var(--navy-800);">${escapeHtml(traveler.bio)}</p>

      <div class="buddy-details-list" style="margin-bottom:18px;">
        <div class="buddy-detail-item"><span>Preferred Destinations</span><strong>${escapeHtml((traveler.preferredDestinations || []).join(', '))}</strong></div>
        <div class="buddy-detail-item"><span>Target Travel Month</span><strong>${formatMonthLabel(traveler.travelMonth)}</strong></div>
        <div class="buddy-detail-item"><span>Budget Comfort</span><strong>₹${Number(traveler.budget || 1000).toLocaleString()}</strong></div>
        <div class="buddy-detail-item"><span>Languages</span><strong>${escapeHtml((traveler.languages || ['English']).join(', '))}</strong></div>
      </div>

      <h4 style="margin-bottom:8px;">Travel Interests</h4>
      <div class="chip-list" style="margin-bottom:24px;">
        ${(traveler.interests || []).map((i) => `<span class="chip chip-sky">${escapeHtml(i)}</span>`).join('')}
      </div>

      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <button type="button" class="btn ${isConnected ? 'btn-connected' : 'btn-primary'}" data-action="connect-buddy" data-id="${escapeHtml(traveler.id)}">
          ${isConnected ? '✓ Connected' : 'Connect as Travel Buddy'}
        </button>
        <button type="button" class="btn btn-outline" data-action="message-buddy" data-id="${escapeHtml(traveler.id)}">Open Group Chat</button>
      </div>
    </div>
  `;
}

export function renderTripDetailsModal(trip) {
  const host = getPersonById(trip.hostId);
  const isJoined = state.joinedTripIds.includes(trip.id);
  const spotsLeft = Math.max(0, Number(trip.maxTravelers) - (trip.members?.length || 1));

  return `
    <button type="button" class="modal-close-btn" data-action="close-modal" aria-label="Close">&times;</button>
    <img src="${escapeHtml(trip.image)}" alt="${escapeHtml(trip.destination)}" class="modal-hero-img" />
    <div class="modal-body-pad">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:16px;flex-wrap:wrap;margin-bottom:14px;">
        <div>
          <span class="chip chip-sky" style="margin-bottom:8px;display:inline-block;">${escapeHtml(trip.category)}</span>
          <h2 style="font-size:1.55rem;">${escapeHtml(trip.title)}</h2>
          <p style="color:var(--sky-600);font-weight:600;">📍 ${escapeHtml(trip.destination)} • From ${escapeHtml(trip.startLocation)}</p>
        </div>
        <div style="text-align:right;">
          <strong style="font-size:1.5rem;color:var(--orange-600);">₹${Number(trip.budget).toLocaleString()}</strong>
          <div style="font-size:0.8rem;color:var(--text-muted);">per person • ${spotsLeft} spots open</div>
        </div>
      </div>

      <p style="margin-bottom:18px;color:var(--navy-700);">${escapeHtml(trip.description)}</p>

      <div class="buddy-details-list" style="margin-bottom:18px;">
        <div class="buddy-detail-item"><span>Travel Dates</span><strong>${formatDateRange(trip.departureDate, trip.returnDate)}</strong></div>
        <div class="buddy-detail-item"><span>Trip Host</span><strong>${escapeHtml(host?.name || 'Community Host')}</strong></div>
        <div class="buddy-detail-item"><span>Group Size</span><strong>${trip.members?.length || 1} / ${trip.maxTravelers} Travelers</strong></div>
      </div>

      ${trip.highlights?.length ? `
        <h4 style="margin-bottom:8px;">Included Highlights</h4>
        <div class="chip-list" style="margin-bottom:18px;">
          ${trip.highlights.map((h) => `<span class="chip">✓ ${escapeHtml(h)}</span>`).join('')}
        </div>
      ` : ''}

      <h4 style="margin-bottom:10px;">Itinerary Overview</h4>
      <div style="margin-bottom:22px;">
        ${(trip.itinerary || [{ day: 'Day 1', title: 'Meetup & Kickoff', detail: 'Group arrival and orientation.' }]).map((item) => `
          <div class="itinerary-item">
            <span class="itinerary-day">${escapeHtml(item.day)}</span>
            <div><strong>${escapeHtml(item.title)}</strong><p style="font-size:0.85rem;color:var(--text-muted);">${escapeHtml(item.detail)}</p></div>
          </div>
        `).join('')}
      </div>

      <div style="display:flex;gap:12px;flex-wrap:wrap;">
        <button type="button" class="btn ${isJoined ? 'btn-joined' : 'btn-accent'}" data-action="join-trip" data-id="${escapeHtml(trip.id)}">
          ${isJoined ? '✓ Joined This Trip' : 'Join Trip Now'}
        </button>
        <button type="button" class="btn btn-primary" data-action="open-trip-chat" data-id="${escapeHtml(trip.id)}">Open Trip Group Chat</button>
      </div>
    </div>
  `;
}

export function renderCreateGroupChatModal() {
  return `
    <button type="button" class="modal-close-btn" data-action="close-modal" aria-label="Close">&times;</button>
    <div class="modal-body-pad">
      <h2 style="margin-bottom:6px;">Create a New Trip Group Chat</h2>
      <p style="color:var(--text-muted);margin-bottom:20px;font-size:0.92rem;">Spin up a dedicated room to discuss destinations, dates, stays, and shared costs.</p>
      <form id="create-chat-form" style="display:grid;gap:14px;">
        <div class="form-field">
          <label for="new-chat-title">Group Chat Name *</label>
          <input type="text" id="new-chat-title" required placeholder="e.g. Kyoto Cherry Blossom Crew" />
        </div>
        <div class="form-field">
          <label for="new-chat-subtitle">Destination &amp; Target Dates *</label>
          <input type="text" id="new-chat-subtitle" required placeholder="e.g. Kyoto &amp; Osaka • Apr 2–9, 2027" />
        </div>
        <div class="form-field">
          <label for="new-chat-msg">Opening Message *</label>
          <textarea id="new-chat-msg" rows="3" required placeholder="Hey everyone! Let's share flight ideas and neighborhood preferences here."></textarea>
        </div>
        <button type="submit" class="btn btn-primary btn-full">Create Group Chat</button>
      </form>
    </div>
  `;
}

export function renderLegalModal(type) {
  const titles = {
    privacy: 'Privacy Policy',
    terms: 'Terms & Conditions',
    safety: 'Community Safety Guidelines'
  };
  const bodies = {
    privacy: 'TRIP TOGETHER collects only the profile details, travel preferences, and trip communications you choose to share to match you with compatible travelers. Your email and password are never publicly visible, and you can edit or remove your profile data at any time from your Dashboard.',
    terms: 'By using TRIP TOGETHER, you agree to provide accurate identity information, treat fellow community members with respect, and independently verify travel bookings, visas, and insurance before departing on community-organized trips.',
    safety: 'Always start conversations inside TRIP TOGETHER group chats, schedule a quick video call with trip companions prior to booking shared accommodation, share your itinerary with a trusted emergency contact, and report any suspicious behavior to hello@triptogether.travel.'
  };
  return `
    <button type="button" class="modal-close-btn" data-action="close-modal" aria-label="Close">&times;</button>
    <div class="modal-body-pad">
      <span class="section-eyebrow" style="margin-bottom:10px;">TRIP TOGETHER Trust Center</span>
      <h2 style="margin-bottom:14px;">${titles[type] || 'Policy'}</h2>
      <p style="color:var(--navy-700);line-height:1.75;margin-bottom:22px;">${bodies[type] || ''}</p>
      <button type="button" class="btn btn-primary" data-action="close-modal">Got It</button>
    </div>
  `;
}
