/* =========================================================
   TRIP TOGETHER — Reactive State & LocalStorage Store
   ========================================================= */

import { TRAVELERS, TRIPS, INITIAL_CHATS, INITIAL_REQUESTS } from './data.js';

const STORAGE_KEY = 'trip_together_state_v1';

const DEFAULT_DEMO_USER = {
  id: 'user-self',
  name: 'Jordan Rivera',
  email: 'jordan@triptogether.travel',
  initials: 'JR',
  avatarColor: 'linear-gradient(135deg, #0EA5E9, #F97316)',
  age: 26,
  location: 'Austin, USA',
  budget: 1400,
  interests: ['Mountains', 'Adventure', 'Photography', 'Road Trips'],
  preferredDestinations: ['Ladakh', 'Bali', 'Santorini'],
  bio: 'Curious explorer who loves sunrise hikes, shared local meals, and spontaneous road trips with great music.'
};

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      const chats = (parsed.chats || structuredClone(INITIAL_CHATS)).map((chat) => ({
        ...chat,
        messages: (chat.messages || []).map((m) => ({
          ...m,
          text: typeof m.text === 'string' ? m.text.replace(/\$(\d)/g, '₹$1') : m.text,
          card: m.card
            ? {
                ...m.card,
                detail: typeof m.card.detail === 'string' ? m.card.detail.replace(/\$(\d)/g, '₹$1') : m.card.detail
              }
            : m.card
        }))
      }));
      return {
        currentUser: parsed.currentUser || null,
        registeredUsers: parsed.registeredUsers || [DEFAULT_DEMO_USER],
        travelers: TRAVELERS,
        trips: parsed.trips || structuredClone(TRIPS),
        chats,
        activeChatId: parsed.activeChatId || INITIAL_CHATS[0].id,
        connectedIds: parsed.connectedIds || ['u-aarav'],
        joinedTripIds: parsed.joinedTripIds || ['trip-ladakh'],
        savedTripIds: parsed.savedTripIds || ['trip-bali', 'trip-santorini'],
        requests: parsed.requests || structuredClone(INITIAL_REQUESTS),
        dashboardTab: parsed.dashboardTab || 'overview',
        viewMode: 'landing'
      };
    }
  } catch (err) {
    console.warn('Could not load saved state, resetting defaults.', err);
  }

  return {
    currentUser: null,
    registeredUsers: [DEFAULT_DEMO_USER],
    travelers: TRAVELERS,
    trips: structuredClone(TRIPS),
    chats: structuredClone(INITIAL_CHATS),
    activeChatId: INITIAL_CHATS[0].id,
    connectedIds: ['u-aarav'],
    joinedTripIds: ['trip-ladakh'],
    savedTripIds: ['trip-bali', 'trip-santorini'],
    requests: structuredClone(INITIAL_REQUESTS),
    dashboardTab: 'overview',
    viewMode: 'landing'
  };
}

export const state = loadState();

export function saveState() {
  try {
    const toPersist = {
      currentUser: state.currentUser,
      registeredUsers: state.registeredUsers,
      trips: state.trips,
      chats: state.chats,
      activeChatId: state.activeChatId,
      connectedIds: state.connectedIds,
      joinedTripIds: state.joinedTripIds,
      savedTripIds: state.savedTripIds,
      requests: state.requests,
      dashboardTab: state.dashboardTab
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(toPersist));
  } catch (err) {
    console.warn('Unable to persist state:', err);
  }
}

export function getInitials(name = 'Traveler') {
  const parts = name.trim().split(/\s+/);
  if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
  return name.slice(0, 2).toUpperCase();
}

export function getPersonById(id) {
  if (state.currentUser && id === state.currentUser.id) {
    return state.currentUser;
  }
  if (id === 'user-self') {
    return state.currentUser || DEFAULT_DEMO_USER;
  }
  return state.travelers.find((t) => t.id === id) || null;
}

export function loginDemoUser() {
  state.currentUser = structuredClone(state.registeredUsers[0] || DEFAULT_DEMO_USER);
  saveState();
  return state.currentUser;
}
