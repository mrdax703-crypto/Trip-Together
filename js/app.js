/* =========================================================
   TRIP TOGETHER — Main Application Controller
   ========================================================= */

import { state, saveState, getInitials, getPersonById, loginDemoUser } from './state.js';
import {
  escapeHtml,
  renderBuddyCard,
  renderTripCard,
  renderChatWorkspace,
  renderDashboard,
  renderAuthModal,
  renderTravelerModal,
  renderTripDetailsModal,
  renderCreateGroupChatModal,
  renderLegalModal
} from './components.js';

// Local UI state for filters & chat
const ui = {
  tripCategory: 'All',
  chatTab: 'chat',
  chatSearch: '',
  pendingModalAction: null
};

// DOM References
const navbar = document.getElementById('navbar');
const navActions = document.getElementById('nav-actions');
const mobileDrawer = document.getElementById('mobile-drawer');
const mobileDrawerAuth = document.getElementById('mobile-drawer-auth');
const mobileMenuBtn = document.getElementById('mobile-menu-btn');
const mainView = document.getElementById('main-view');
const dashboardView = document.getElementById('dashboard-view');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalContent = document.getElementById('modal-content');
const toastContainer = document.getElementById('toast-container');

/* =========================================================
   TOAST NOTIFICATIONS
   ========================================================= */
function showToast(message, variant = 'default') {
  const el = document.createElement('div');
  el.className = `toast ${variant === 'success' ? 'toast-success' : variant === 'orange' ? 'toast-orange' : ''}`;
  el.textContent = message;
  toastContainer.appendChild(el);
  setTimeout(() => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(8px)';
    el.style.transition = '0.2s ease';
    setTimeout(() => el.remove(), 220);
  }, 3400);
}

/* =========================================================
   MODALS
   ========================================================= */
function openModal(html, wide = false) {
  modalContent.className = wide ? 'modal-card modal-wide' : 'modal-card';
  modalContent.innerHTML = html;
  modalBackdrop.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modalBackdrop.classList.add('hidden');
  modalContent.innerHTML = '';
  document.body.style.overflow = '';
}

function openAuthModal(mode = 'login') {
  openModal(renderAuthModal(mode), true);
}

/* =========================================================
   NAVBAR & AUTH BAR
   ========================================================= */
function renderNavbarAuth() {
  const user = state.currentUser;
  const pendingCount = state.requests.filter((r) => r.status === 'pending').length;

  if (user) {
    navActions.innerHTML = `
      <button type="button" class="user-pill-btn" data-action="open-dashboard">
        <span class="user-pill-avatar">${escapeHtml(user.initials)}</span>
        <span>Dashboard</span>
        ${pendingCount ? `<span class="notif-badge">${pendingCount}</span>` : ''}
      </button>
      <button type="button" class="btn btn-outline btn-sm nav-login-btn" data-action="logout">Log Out</button>
    `;
    mobileDrawerAuth.innerHTML = `
      <button type="button" class="btn btn-primary btn-sm" data-action="open-dashboard">My Dashboard</button>
      <button type="button" class="btn btn-outline btn-sm" data-action="logout">Log Out</button>
    `;
  } else {
    navActions.innerHTML = `
      <button type="button" class="btn btn-outline btn-sm nav-login-btn" data-action="open-auth" data-mode="login">Log In</button>
      <button type="button" class="btn btn-accent btn-sm" data-action="open-auth" data-mode="signup">Sign Up</button>
    `;
    mobileDrawerAuth.innerHTML = `
      <button type="button" class="btn btn-outline btn-sm" data-action="open-auth" data-mode="login">Log In</button>
      <button type="button" class="btn btn-accent btn-sm" data-action="open-auth" data-mode="signup">Sign Up</button>
    `;
  }
}

function switchView(mode) {
  state.viewMode = mode;
  if (mode === 'dashboard') {
    if (!state.currentUser) {
      openAuthModal('login');
      return;
    }
    mainView.classList.add('hidden');
    dashboardView.classList.remove('hidden');
    navbar.classList.add('navbar-solid');
    dashboardView.innerHTML = renderDashboard();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } else {
    dashboardView.classList.add('hidden');
    mainView.classList.remove('hidden');
    navbar.classList.remove('navbar-solid');
  }
}

/* =========================================================
   FIND TRAVEL BUDDIES FILTERING & RENDERING
   ========================================================= */
function renderBuddies() {
  const destQ = (document.getElementById('buddy-filter-dest')?.value || '').trim().toLowerCase();
  const monthQ = document.getElementById('buddy-filter-date')?.value || '';
  const budgetMax = Number(document.getElementById('buddy-filter-budget')?.value || 0);
  const interestQ = document.getElementById('buddy-filter-interest')?.value || '';

  const filtered = state.travelers.filter((t) => {
    const matchDest =
      !destQ ||
      t.name.toLowerCase().includes(destQ) ||
      t.location.toLowerCase().includes(destQ) ||
      t.preferredDestinations.some((d) => d.toLowerCase().includes(destQ));
    const matchMonth = !monthQ || t.travelMonth === monthQ;
    const matchBudget = !budgetMax || t.budget <= budgetMax;
    const matchInterest = !interestQ || t.interests.includes(interestQ);
    return matchDest && matchMonth && matchBudget && matchInterest;
  });

  const grid = document.getElementById('buddies-grid');
  const counter = document.getElementById('buddy-results-count');
  if (counter) {
    counter.textContent = `Showing ${filtered.length} ${filtered.length === 1 ? 'traveler' : 'travelers'}`;
  }

  if (!grid) return;
  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>No matching travelers found</h3>
        <p>Try broadening your destination, budget, or travel month filter.</p>
        <button type="button" class="btn btn-primary btn-sm" id="empty-buddy-reset">Reset Filters</button>
      </div>
    `;
    return;
  }
  grid.innerHTML = filtered.map((t) => renderBuddyCard(t)).join('');
}

/* =========================================================
   EXPLORE TRIPS FILTERING, SORTING & RENDERING
   ========================================================= */
function renderTrips() {
  const searchQ = (document.getElementById('trip-filter-search')?.value || '').trim().toLowerCase();
  const budgetMax = Number(document.getElementById('trip-filter-budget')?.value || 0);
  const sortBy = document.getElementById('trip-sort')?.value || 'featured';

  let list = state.trips.filter((trip) => {
    const matchCat = ui.tripCategory === 'All' || trip.category === ui.tripCategory;
    const matchSearch =
      !searchQ ||
      trip.title.toLowerCase().includes(searchQ) ||
      trip.destination.toLowerCase().includes(searchQ) ||
      trip.startLocation.toLowerCase().includes(searchQ);
    const matchBudget = !budgetMax || trip.budget <= budgetMax;
    return matchCat && matchSearch && matchBudget;
  });

  if (sortBy === 'budget-asc') {
    list = [...list].sort((a, b) => a.budget - b.budget);
  } else if (sortBy === 'date-asc') {
    list = [...list].sort((a, b) => new Date(a.departureDate) - new Date(b.departureDate));
  } else if (sortBy === 'spots') {
    list = [...list].sort(
      (a, b) => (b.maxTravelers - b.members.length) - (a.maxTravelers - a.members.length)
    );
  }

  const grid = document.getElementById('trips-grid');
  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="empty-state">
        <h3>No trips match those filters</h3>
        <p>Reset your category or budget filters, or create your own trip below!</p>
        <button type="button" class="btn btn-primary btn-sm" id="empty-trip-reset">Show All Trips</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = list.map((t) => renderTripCard(t)).join('');
}

/* =========================================================
   GROUP CHAT WORKSPACE
   ========================================================= */
function renderChat() {
  const container = document.getElementById('chat-workspace');
  if (!container) return;
  container.innerHTML = renderChatWorkspace(ui.chatTab, ui.chatSearch);

  const area = document.getElementById('chat-messages-area');
  if (area) {
    area.scrollTop = area.scrollHeight;
  }
}

function sendChatMessage(text, card = null) {
  const chat = state.chats.find((c) => c.id === state.activeChatId);
  if (!chat || !text.trim()) return;

  const sender = state.currentUser || {
    id: 'user-self',
    name: 'Guest Explorer',
    initials: 'GE',
    avatarColor: 'linear-gradient(135deg, #0EA5E9, #F97316)'
  };

  if (!chat.members.includes(sender.id)) {
    chat.members.push(sender.id);
  }

  const now = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  chat.messages.push({
    id: `msg-${Date.now()}`,
    senderId: sender.id,
    senderName: sender.name,
    initials: sender.initials,
    color: sender.avatarColor,
    time: now,
    text: text.trim(),
    card
  });

  saveState();
  renderChat();

  // Friendly simulated companion response so group chat feels alive
  const companionId = chat.members.find((id) => id !== sender.id) || 'u-aarav';
  const companion = getPersonById(companionId);
  if (companion) {
    const targetChatId = chat.id;
    setTimeout(() => {
      const targetChat = state.chats.find((c) => c.id === targetChatId);
      if (!targetChat) return;
      targetChat.messages.push({
        id: `msg-rep-${Date.now()}`,
        senderId: companion.id,
        senderName: companion.name,
        initials: companion.initials,
        color: companion.avatarColor,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        text: `Sounds awesome, ${sender.name.split(' ')[0]}! Let's pin that to our trip plan so everyone sees it.`
      });
      saveState();
      if (state.activeChatId === targetChatId && ui.chatTab === 'chat') {
        renderChat();
      }
    }, 900);
  }
}

/* =========================================================
   CREATE A TRIP — LIVE PREVIEW & SUBMISSION
   ========================================================= */
function updateLiveTripPreview() {
  const preview = document.getElementById('live-trip-preview');
  if (!preview) return;

  const title = document.getElementById('trip-title')?.value.trim() || 'Your Custom Group Adventure';
  const category = document.getElementById('trip-category')?.value || 'Adventure';
  const destination = document.getElementById('trip-destination')?.value.trim() || 'Bali, Indonesia';
  const startLocation = document.getElementById('trip-start-location')?.value.trim() || 'Bengaluru';
  const departureDate = document.getElementById('trip-depart-date')?.value || '2027-04-12';
  const returnDate = document.getElementById('trip-return-date')?.value || '2027-04-18';
  const budget = Number(document.getElementById('trip-budget')?.value || 750);
  const maxTravelers = Number(document.getElementById('trip-max-travelers')?.value || 6);
  const description =
    document.getElementById('trip-description')?.value.trim() ||
    'Share your route, stay style, and highlights to attract compatible travel companions.';
  const coverRadio = document.querySelector('input[name="trip-cover"]:checked');
  const image = coverRadio ? coverRadio.value : 'assets/images/trip-mountains.jpg';

  preview.innerHTML = renderTripCard(
    {
      id: 'preview',
      title,
      category,
      destination,
      startLocation,
      departureDate,
      returnDate,
      budget,
      maxTravelers,
      description,
      image,
      members: [state.currentUser?.id || 'u-aarav']
    },
    true
  );
}

function initCreateTripDefaults() {
  const departInput = document.getElementById('trip-depart-date');
  const returnInput = document.getElementById('trip-return-date');
  if (departInput && !departInput.value) departInput.value = '2027-04-12';
  if (returnInput && !returnInput.value) returnInput.value = '2027-04-18';
  updateLiveTripPreview();
}

/* =========================================================
   ACTION HANDLERS (DELEGATED)
   ========================================================= */
function handleConnectBuddy(buddyId) {
  const person = getPersonById(buddyId);
  if (!person) return;

  const idx = state.connectedIds.indexOf(buddyId);
  if (idx >= 0) {
    state.connectedIds.splice(idx, 1);
    showToast(`Removed connection with ${person.name}`);
  } else {
    state.connectedIds.push(buddyId);
    showToast(`Connected with ${person.name}! Say hi in Group Chat.`, 'success');
  }
  saveState();
  renderBuddies();
  if (state.viewMode === 'dashboard') {
    dashboardView.innerHTML = renderDashboard();
  }
}

function handleJoinTrip(tripId) {
  const trip = state.trips.find((t) => t.id === tripId);
  if (!trip) return;

  const userId = state.currentUser?.id || 'user-self';
  const alreadyJoined = state.joinedTripIds.includes(tripId);

  if (alreadyJoined) {
    state.joinedTripIds = state.joinedTripIds.filter((id) => id !== tripId);
    trip.members = trip.members.filter((m) => m !== userId);
    showToast(`You left "${trip.title}".`);
  } else {
    if (trip.members.length >= trip.maxTravelers) {
      showToast('This trip group is currently full!', 'orange');
      return;
    }
    state.joinedTripIds.push(tripId);
    if (!trip.members.includes(userId)) {
      trip.members.push(userId);
    }
    const chat = state.chats.find((c) => c.tripId === tripId);
    if (chat && !chat.members.includes(userId)) {
      chat.members.push(userId);
    }
    showToast(`You joined "${trip.title}"! Group Chat unlocked.`, 'success');
  }

  saveState();
  renderTrips();
  renderChat();
  if (state.viewMode === 'dashboard') {
    dashboardView.innerHTML = renderDashboard();
  }
}

function handleSaveTrip(tripId) {
  const idx = state.savedTripIds.indexOf(tripId);
  if (idx >= 0) {
    state.savedTripIds.splice(idx, 1);
    showToast('Removed from Saved Trips');
  } else {
    state.savedTripIds.push(tripId);
    showToast('Trip saved to your Dashboard!', 'success');
  }
  saveState();
  renderTrips();
  if (state.viewMode === 'dashboard') {
    dashboardView.innerHTML = renderDashboard();
  }
}

function openTripChat(tripId) {
  let chat = state.chats.find((c) => c.tripId === tripId);
  if (!chat) {
    const trip = state.trips.find((t) => t.id === tripId);
    if (trip) {
      chat = {
        id: `chat-${trip.id}`,
        tripId: trip.id,
        title: trip.title,
        subtitle: trip.destination,
        image: trip.image,
        unread: 0,
        members: [...trip.members],
        messages: [
          {
            id: `init-${Date.now()}`,
            senderId: trip.hostId,
            senderName: getPersonById(trip.hostId)?.name || 'Trip Host',
            initials: getPersonById(trip.hostId)?.initials || 'TH',
            color: 'linear-gradient(135deg, #0EA5E9, #0369A1)',
            time: 'Just now',
            text: `Welcome to the planning chat for ${trip.title}!`
          }
        ]
      };
      state.chats.unshift(chat);
      saveState();
    }
  }
  if (chat) {
    state.activeChatId = chat.id;
    chat.unread = 0;
    ui.chatTab = 'chat';
  }
  closeModal();
  switchView('landing');
  renderChat();
  document.getElementById('group-chat')?.scrollIntoView({ behavior: 'smooth' });
}

/* =========================================================
   GLOBAL EVENT LISTENERS
   ========================================================= */
function setupEventListeners() {
  // Navbar scroll effect
  window.addEventListener('scroll', () => {
    if (window.scrollY > 40) {
      navbar.classList.add('scrolled');
    } else {
      navbar.classList.remove('scrolled');
    }
  });

  // Mobile drawer toggle
  mobileMenuBtn?.addEventListener('click', () => {
    const isOpen = mobileDrawer.classList.toggle('open');
    mobileMenuBtn.setAttribute('aria-expanded', String(isOpen));
  });

  // Close mobile drawer when clicking a link
  mobileDrawer?.addEventListener('click', (e) => {
    if (e.target.closest('a') || e.target.closest('button')) {
      mobileDrawer.classList.remove('open');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
  });

  // Close modal on backdrop click or Escape
  modalBackdrop.addEventListener('click', (e) => {
    if (e.target === modalBackdrop) closeModal();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !modalBackdrop.classList.contains('hidden')) {
      closeModal();
    }
  });

  // Delegated click actions across the document
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('[data-action]');
    const legalBtn = e.target.closest('[data-legal]');
    const socialBtn = e.target.closest('[data-social]');
    const homeLink = e.target.closest('[data-nav-home], .nav-link, .mobile-nav-link');

    if (homeLink && state.viewMode === 'dashboard') {
      switchView('landing');
    }

    if (legalBtn) {
      openModal(renderLegalModal(legalBtn.dataset.legal));
      return;
    }

    if (socialBtn) {
      e.preventDefault();
      showToast(`Opening TRIP TOGETHER on ${socialBtn.dataset.social}...`);
      return;
    }

    if (!btn) return;
    const { action, id, mode, tab, target, decision, kind } = btn.dataset;

    switch (action) {
      case 'close-modal':
        closeModal();
        break;
      case 'open-auth':
        openAuthModal(mode || 'login');
        break;
      case 'switch-auth':
        openAuthModal(mode || 'login');
        break;
      case 'demo-login': {
        const user = loginDemoUser();
        closeModal();
        renderNavbarAuth();
        renderBuddies();
        renderTrips();
        renderChat();
        showToast(`Logged in as ${user.name}!`, 'success');
        switchView('dashboard');
        break;
      }
      case 'open-dashboard':
        switchView('dashboard');
        break;
      case 'close-dashboard':
        switchView('landing');
        break;
      case 'dash-tab':
        state.dashboardTab = tab;
        saveState();
        dashboardView.innerHTML = renderDashboard();
        break;
      case 'go-section':
        switchView('landing');
        setTimeout(() => {
          document.getElementById(target)?.scrollIntoView({ behavior: 'smooth' });
        }, 50);
        break;
      case 'logout':
        state.currentUser = null;
        saveState();
        renderNavbarAuth();
        switchView('landing');
        renderBuddies();
        renderTrips();
        renderChat();
        showToast('Logged out successfully.');
        break;
      case 'view-buddy': {
        const person = getPersonById(id);
        if (person) openModal(renderTravelerModal(person));
        break;
      }
      case 'connect-buddy':
        handleConnectBuddy(id);
        if (!modalBackdrop.classList.contains('hidden')) {
          const person = getPersonById(id);
          if (person) openModal(renderTravelerModal(person));
        }
        break;
      case 'message-buddy':
        closeModal();
        switchView('landing');
        document.getElementById('group-chat')?.scrollIntoView({ behavior: 'smooth' });
        showToast('Start a trip group chat or message your tribe here!');
        break;
      case 'view-trip': {
        const trip = state.trips.find((t) => t.id === id);
        if (trip) openModal(renderTripDetailsModal(trip), true);
        break;
      }
      case 'join-trip':
        handleJoinTrip(id);
        if (!modalBackdrop.classList.contains('hidden')) {
          const trip = state.trips.find((t) => t.id === id);
          if (trip) openModal(renderTripDetailsModal(trip), true);
        }
        break;
      case 'save-trip':
        handleSaveTrip(id);
        break;
      case 'open-trip-chat':
        openTripChat(id);
        break;
      case 'select-chat': {
        state.activeChatId = id;
        const chat = state.chats.find((c) => c.id === id);
        if (chat) chat.unread = 0;
        saveState();
        renderChat();
        break;
      }
      case 'chat-tab':
        ui.chatTab = tab;
        renderChat();
        break;
      case 'share-template': {
        const templates = {
          stay: {
            text: 'Found a top-rated boutique stay option with shared kitchen & fast Wi-Fi!',
            card: { title: 'Accommodation Idea', detail: '4-Bedroom Villa / Eco-Lodge — ~₹44/person per night.' }
          },
          budget: {
            text: 'Here is our updated shared transport & stay split estimate:',
            card: { title: 'Shared Budget Split', detail: 'Stays + Local Transport split across group saves ~30% per traveler.' }
          },
          schedule: {
            text: 'Proposed Day 2 schedule so everyone gets sunrise photos and relaxed lunch:',
            card: { title: 'Day 2 Proposed Schedule', detail: '06:30 Sunrise Viewpoint • 10:00 Brunch • 14:00 Guided Local Tour.' }
          }
        };
        const tpl = templates[kind];
        if (tpl) sendChatMessage(tpl.text, tpl.card);
        break;
      }
      case 'respond-request': {
        const req = state.requests.find((r) => r.id === id);
        if (!req) return;
        req.status = decision;
        if (decision === 'accepted') {
          if (req.type === 'invitation' && req.tripId) {
            if (!state.joinedTripIds.includes(req.tripId)) {
              handleJoinTrip(req.tripId);
            }
          } else if (req.type === 'connection' && req.fromId) {
            if (!state.connectedIds.includes(req.fromId)) {
              state.connectedIds.push(req.fromId);
            }
          }
          showToast('Request accepted!', 'success');
        } else {
          showToast('Request declined.');
        }
        saveState();
        renderNavbarAuth();
        dashboardView.innerHTML = renderDashboard();
        break;
      }
      default:
        break;
    }
  });

  // Hero Search Bar Submission
  document.getElementById('hero-search-form')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const dest = document.getElementById('hero-dest').value.trim();
    const dateVal = document.getElementById('hero-date').value;
    const budget = document.getElementById('hero-budget').value;
    const target = document.getElementById('hero-search-type').value;

    if (target === 'buddies') {
      document.getElementById('buddy-filter-dest').value = dest;
      document.getElementById('buddy-filter-date').value = dateVal;
      document.getElementById('buddy-filter-budget').value = budget;
      renderBuddies();
      document.getElementById('find-buddies')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Filtered travel buddies${dest ? ` for "${dest}"` : ''}.`);
    } else {
      document.getElementById('trip-filter-search').value = dest;
      document.getElementById('trip-filter-budget').value = budget;
      ui.tripCategory = 'All';
      document.querySelectorAll('#trip-category-pills .pill').forEach((p) => {
        p.classList.toggle('active', p.dataset.category === 'All');
      });
      renderTrips();
      document.getElementById('explore-trips')?.scrollIntoView({ behavior: 'smooth' });
      showToast(`Showing trips${dest ? ` matching "${dest}"` : ''}.`);
    }
  });

  // Buddy Filter Inputs
  ['buddy-filter-dest', 'buddy-filter-date', 'buddy-filter-budget', 'buddy-filter-interest'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', renderBuddies);
    document.getElementById(id)?.addEventListener('change', renderBuddies);
  });

  document.getElementById('buddy-reset-filters')?.addEventListener('click', () => {
    document.getElementById('buddy-filter-dest').value = '';
    document.getElementById('buddy-filter-date').value = '';
    document.getElementById('buddy-filter-budget').value = '';
    document.getElementById('buddy-filter-interest').value = '';
    renderBuddies();
  });

  // Empty-state reset buttons
  document.addEventListener('click', (e) => {
    if (e.target.id === 'empty-buddy-reset') {
      document.getElementById('buddy-reset-filters')?.click();
    }
    if (e.target.id === 'empty-trip-reset') {
      ui.tripCategory = 'All';
      document.getElementById('trip-filter-search').value = '';
      document.getElementById('trip-filter-budget').value = '';
      document.querySelectorAll('#trip-category-pills .pill').forEach((p) => {
        p.classList.toggle('active', p.dataset.category === 'All');
      });
      renderTrips();
    }
  });

  // Explore Trips Category & Filters
  document.getElementById('trip-category-pills')?.addEventListener('click', (e) => {
    const pill = e.target.closest('.pill');
    if (!pill) return;
    ui.tripCategory = pill.dataset.category;
    document.querySelectorAll('#trip-category-pills .pill').forEach((p) => p.classList.remove('active'));
    pill.classList.add('active');
    renderTrips();
  });

  ['trip-filter-search', 'trip-filter-budget', 'trip-sort'].forEach((id) => {
    document.getElementById(id)?.addEventListener('input', renderTrips);
    document.getElementById(id)?.addEventListener('change', renderTrips);
  });

  // Open Create Group Chat Modal
  document.getElementById('open-new-chat-modal')?.addEventListener('click', () => {
    openModal(renderCreateGroupChatModal());
  });

  // Chat Workspace Inputs & Forms (delegated)
  document.addEventListener('input', (e) => {
    if (e.target.id === 'chat-channel-search') {
      ui.chatSearch = e.target.value;
      renderChat();
      const input = document.getElementById('chat-channel-search');
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    }
  });

  // Create Trip Form Live Preview
  document.getElementById('create-trip-form')?.addEventListener('input', updateLiveTripPreview);
  document.getElementById('create-trip-form')?.addEventListener('change', updateLiveTripPreview);

  // Form Submissions (delegated for modals & dashboard + direct for landing forms)
  document.addEventListener('submit', (e) => {
    const form = e.target;

    // 1. Group Chat Message Composer
    if (form.id === 'chat-composer-form') {
      e.preventDefault();
      const input = document.getElementById('chat-message-input');
      if (input && input.value.trim()) {
        sendChatMessage(input.value);
      }
      return;
    }

    // 2. Create New Group Chat Modal
    if (form.id === 'create-chat-form') {
      e.preventDefault();
      const title = document.getElementById('new-chat-title').value.trim();
      const subtitle = document.getElementById('new-chat-subtitle').value.trim();
      const opening = document.getElementById('new-chat-msg').value.trim();
      if (!title || !subtitle || !opening) return;

      const user = state.currentUser || {
        id: 'user-self',
        name: 'Guest Explorer',
        initials: 'GE',
        avatarColor: 'linear-gradient(135deg, #0EA5E9, #F97316)'
      };

      const newChat = {
        id: `chat-${Date.now()}`,
        tripId: null,
        title,
        subtitle,
        image: 'assets/images/trip-destination.jpg',
        unread: 0,
        members: [user.id, 'u-aarav', 'u-elena'],
        messages: [
          {
            id: `m-${Date.now()}`,
            senderId: user.id,
            senderName: user.name,
            initials: user.initials,
            color: user.avatarColor,
            time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
            text: opening
          }
        ]
      };
      state.chats.unshift(newChat);
      state.activeChatId = newChat.id;
      ui.chatTab = 'chat';
      saveState();
      closeModal();
      renderChat();
      showToast(`Created group chat "${title}"!`, 'success');
      return;
    }

    // 3. Create Trip Form
    if (form.id === 'create-trip-form') {
      e.preventDefault();
      const title = document.getElementById('trip-title').value.trim();
      const category = document.getElementById('trip-category').value;
      const destination = document.getElementById('trip-destination').value.trim();
      const startLocation = document.getElementById('trip-start-location').value.trim();
      const departureDate = document.getElementById('trip-depart-date').value;
      const returnDate = document.getElementById('trip-return-date').value;
      const budget = Number(document.getElementById('trip-budget').value);
      const maxTravelers = Number(document.getElementById('trip-max-travelers').value);
      const description = document.getElementById('trip-description').value.trim();
      const cover = document.querySelector('input[name="trip-cover"]:checked')?.value || 'assets/images/trip-mountains.jpg';

      if (!title || !destination || !startLocation || !departureDate || !returnDate || !budget || !description) {
        showToast('Please fill in all required trip fields.', 'orange');
        return;
      }

      if (new Date(returnDate) < new Date(departureDate)) {
        showToast('Return date must be on or after the departure date.', 'orange');
        return;
      }

      const host = state.currentUser || {
        id: 'user-self',
        name: 'You (Trip Host)',
        initials: 'YH',
        avatarColor: 'linear-gradient(135deg, #0EA5E9, #F97316)'
      };

      const newTripId = `trip-${Date.now()}`;
      const newTrip = {
        id: newTripId,
        title,
        destination,
        startLocation,
        departureDate,
        returnDate,
        budget,
        maxTravelers,
        category,
        image: cover,
        hostId: host.id,
        members: [host.id],
        description,
        highlights: [`Departing from ${startLocation}`, `Up to ${maxTravelers} travel companions`, 'Shared itinerary & group chat'],
        itinerary: [
          { day: 'Day 1', title: `Depart ${startLocation} → ${destination}`, detail: 'Group meetup, check-in, and welcome dinner.' },
          { day: 'Day 2+', title: 'Explore Together', detail: description }
        ],
        budgetBreakdown: {
          stays: Math.round(budget * 0.42),
          transport: Math.round(budget * 0.28),
          food: Math.round(budget * 0.18),
          permitsAndActivities: Math.round(budget * 0.12)
        }
      };

      state.trips.unshift(newTrip);
      if (!state.joinedTripIds.includes(newTripId)) {
        state.joinedTripIds.push(newTripId);
      }

      const newChat = {
        id: `chat-${newTripId}`,
        tripId: newTripId,
        title: `${title.slice(0, 28)}`,
        subtitle: `${destination} • ${departureDate}`,
        image: cover,
        unread: 0,
        members: [host.id, 'u-aarav'],
        messages: [
          {
            id: `m-${Date.now()}`,
            senderId: host.id,
            senderName: host.name,
            initials: host.initials,
            color: host.avatarColor,
            time: 'Just now',
            text: `Trip created! Who's excited for ${destination}?`,
            card: {
              title: 'Trip Budget & Group Size',
              detail: `₹${budget}/person • Max ${maxTravelers} travelers • From ${startLocation}`
            }
          }
        ]
      };
      state.chats.unshift(newChat);
      state.activeChatId = newChat.id;

      saveState();
      form.reset();
      initCreateTripDefaults();
      renderTrips();
      renderChat();
      showToast(`"${title}" is live! Added to Explore Trips & Group Chat.`, 'success');
      document.getElementById('explore-trips')?.scrollIntoView({ behavior: 'smooth' });
      return;
    }

    // 4. Auth: Login
    if (form.id === 'auth-login-form') {
      e.preventDefault();
      const email = document.getElementById('login-email').value.trim().toLowerCase();
      const match = state.registeredUsers.find((u) => u.email.toLowerCase() === email);
      if (match) {
        state.currentUser = structuredClone(match);
      } else {
        const nameGuess = email.split('@')[0].replace(/[._]/g, ' ');
        const cleanName = nameGuess.replace(/\b\w/g, (c) => c.toUpperCase()) || 'Traveler';
        state.currentUser = {
          id: 'user-self',
          name: cleanName,
          email,
          initials: getInitials(cleanName),
          avatarColor: 'linear-gradient(135deg, #0EA5E9, #F97316)',
          age: 26,
          location: 'Remote Explorer',
          budget: 1300,
          interests: ['Adventure', 'Mountains', 'Photography'],
          preferredDestinations: ['Bali', 'Ladakh'],
          bio: 'Ready to explore the world with awesome new travel buddies!'
        };
      }
      saveState();
      closeModal();
      renderNavbarAuth();
      renderBuddies();
      renderTrips();
      renderChat();
      showToast(`Welcome back, ${state.currentUser.name}!`, 'success');
      switchView('dashboard');
      return;
    }

    // 5. Auth: Sign Up
    if (form.id === 'auth-signup-form') {
      e.preventDefault();
      const name = document.getElementById('su-name').value.trim();
      const age = Number(document.getElementById('su-age').value);
      const email = document.getElementById('su-email').value.trim();
      const location = document.getElementById('su-city').value.trim();
      const interests = document
        .getElementById('su-interests')
        .value.split(',')
        .map((s) => s.trim())
        .filter(Boolean);

      const newUser = {
        id: 'user-self',
        name,
        email,
        initials: getInitials(name),
        avatarColor: 'linear-gradient(135deg, #0EA5E9, #F97316)',
        age,
        location,
        budget: 1200,
        interests: interests.length ? interests : ['Adventure', 'Mountains'],
        preferredDestinations: ['Ladakh', 'Bali'],
        bio: `Traveler from ${location} excited to meet new friends and share adventures!`
      };

      state.currentUser = newUser;
      state.registeredUsers.push(newUser);
      saveState();
      closeModal();
      renderNavbarAuth();
      showToast(`Welcome to the tribe, ${name}!`, 'success');
      switchView('dashboard');
      return;
    }

    // 6. Auth: Forgot Password
    if (form.id === 'auth-forgot-form') {
      e.preventDefault();
      const email = document.getElementById('forgot-email').value.trim();
      showToast(`Password reset link sent to ${email}!`, 'success');
      openAuthModal('login');
      return;
    }

    // 7. Dashboard: Profile Update
    if (form.id === 'dash-profile-form') {
      e.preventDefault();
      if (!state.currentUser) return;
      state.currentUser.name = document.getElementById('prof-name').value.trim();
      state.currentUser.initials = getInitials(state.currentUser.name);
      state.currentUser.location = document.getElementById('prof-location').value.trim();
      state.currentUser.age = Number(document.getElementById('prof-age').value);
      state.currentUser.budget = Number(document.getElementById('prof-budget').value);
      state.currentUser.interests = document
        .getElementById('prof-interests')
        .value.split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      state.currentUser.preferredDestinations = document
        .getElementById('prof-destinations')
        .value.split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      state.currentUser.bio = document.getElementById('prof-bio').value.trim();
      saveState();
      renderNavbarAuth();
      dashboardView.innerHTML = renderDashboard();
      showToast('Profile updated successfully!', 'success');
      return;
    }

    // 8. Contact Form
    if (form.id === 'contact-form') {
      e.preventDefault();
      const name = document.getElementById('contact-name').value.trim();
      const email = document.getElementById('contact-email').value.trim();
      const subject = document.getElementById('contact-subject').value.trim();
      const msg = document.getElementById('contact-message').value.trim();

      if (!name || !email || !subject || !msg) {
        showToast('Please complete all fields before sending.', 'orange');
        return;
      }
      form.reset();
      showToast(`Thanks ${name}! Your message has been sent to our support team.`, 'success');
    }
  });
}

/* =========================================================
   SCROLL REVEAL ANIMATIONS & INITIALIZATION
   ========================================================= */
function initRevealObserver() {
  const reveals = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('visible'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
  );

  reveals.forEach((el) => observer.observe(el));
}

function init() {
  renderNavbarAuth();
  renderBuddies();
  renderTrips();
  renderChat();
  initCreateTripDefaults();
  setupEventListeners();
  initRevealObserver();
}

init();
