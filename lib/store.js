// Shared in-memory store for TripSync (seeded with demo trip GOA2026)

const globalStore = globalThis.__tripSyncStore || {
  trips: {},
};

if (!globalThis.__tripSyncStore) {
  globalThis.__tripSyncStore = globalStore;
}

function seedDemoTrip() {
  if (globalStore.trips["GOA2026"]) return;

  globalStore.trips["GOA2026"] = {
    code: "GOA2026",
    title: "Goa Monsoon Escape",
    organizer: "Aarav",
    budgetPerPerson: 12000,
    startDate: "2026-07-10",
    endDate: "2026-07-13",
    destination: "North Goa",
    createdAt: "2026-06-01T10:00:00Z",
    members: [
      { id: "m1", name: "Aarav", phone: "9876543210", role: "organizer" },
      { id: "m2", name: "Meera", phone: "9876543211", role: "member" },
      { id: "m3", name: "Kiran", phone: "9876543212", role: "member" },
      { id: "m4", name: "Sana", phone: "9876543213", role: "member" },
    ],
    preferences: [
      {
        memberId: "m1",
        name: "Aarav",
        budget: 12000,
        mood: "Beach & Chill",
        availableDates: ["2026-07-10", "2026-07-11", "2026-07-12", "2026-07-13"],
      },
      {
        memberId: "m2",
        name: "Meera",
        budget: 10000,
        mood: "Cafe & Culture",
        availableDates: ["2026-07-10", "2026-07-11", "2026-07-12"],
      },
      {
        memberId: "m3",
        name: "Kiran",
        budget: 15000,
        mood: "Adventure",
        availableDates: ["2026-07-11", "2026-07-12", "2026-07-13"],
      },
    ],
    poll: {
      question: "Where should we go?",
      lockedWinner: null,
      options: [
        { id: "opt1", label: "North Goa", costEstimate: 11500, votes: ["m1", "m2"] },
        { id: "opt2", label: "Gokarna", costEstimate: 8500, votes: ["m3"] },
        { id: "opt3", label: "Pondicherry", costEstimate: 13000, votes: ["m4"] },
      ],
    },
    payments: [
      { id: "p1", memberId: "m1", name: "Aarav", amount: 5000, status: "paid", upiRef: "UPI-482910" },
      { id: "p2", memberId: "m2", name: "Meera", amount: 5000, status: "paid", upiRef: "UPI-482955" },
      { id: "p3", memberId: "m3", name: "Kiran", amount: 5000, status: "pending", upiRef: null },
      { id: "p4", memberId: "m4", name: "Sana", amount: 5000, status: "pending", upiRef: null },
    ],
    itinerary: [
      {
        id: "it1",
        day: 1,
        time: "10:00 AM",
        title: "Check-in at Anjuna Villa",
        notes: "Drop bags & freshen up",
        votes: 3,
        comments: [{ author: "Meera", text: "Can't wait!" }],
      },
      {
        id: "it2",
        day: 1,
        time: "04:30 PM",
        title: "Chapora Fort Sunset",
        notes: "Carry water & sunglasses",
        votes: 4,
        comments: [],
      },
      {
        id: "it3",
        day: 2,
        time: "11:00 AM",
        title: "Water Sports at Baga",
        notes: "Parasailing + jet ski group deal",
        votes: 2,
        comments: [],
      },
    ],
    expenses: [
      {
        id: "ex1",
        title: "Villa Advance",
        amount: 12000,
        paidBy: "Aarav",
        splitAmong: ["Aarav", "Meera", "Kiran", "Sana"],
      },
      {
        id: "ex2",
        title: "Scooter Rentals",
        amount: 3200,
        paidBy: "Meera",
        splitAmong: ["Aarav", "Meera", "Kiran", "Sana"],
      },
    ],
    bookings: [
      {
        id: "bk1",
        type: "Stay",
        provider: "Anjuna Palms Villa",
        ref: "BK-99210",
        status: "Confirmed",
      },
      {
        id: "bk2",
        type: "Bus",
        provider: "VRL Sleeper (BLR → GOA)",
        ref: "BUS-4412",
        status: "Confirmed",
      },
    ],
    packing: [
      { id: "pk1", item: "Sunscreen & sunglasses", assignedTo: "Meera", packed: true },
      { id: "pk2", item: "First-aid kit", assignedTo: "Aarav", packed: true },
      { id: "pk3", item: "Power bank & extension cord", assignedTo: "Kiran", packed: false },
      { id: "pk4", item: "Bluetooth speaker", assignedTo: "Sana", packed: false },
    ],
  };
}

seedDemoTrip();

export function getTrip(code) {
  seedDemoTrip();
  return globalStore.trips[code?.toUpperCase()] || null;
}

export function listTrips() {
  seedDemoTrip();
  return Object.values(globalStore.trips);
}

export function createTrip({ title, organizer, phone, budgetPerPerson = 10000 }) {
  seedDemoTrip();
  const code = Math.random().toString(36).substring(2, 8).toUpperCase();
  const trip = {
    code,
    title: title.trim(),
    organizer: organizer.trim(),
    budgetPerPerson: Number(budgetPerPerson) || 10000,
    startDate: "2026-08-14",
    endDate: "2026-08-17",
    destination: "TBD",
    createdAt: new Date().toISOString(),
    members: [
      {
        id: "m1",
        name: organizer.trim(),
        phone: phone?.trim() || "9999999999",
        role: "organizer",
      },
    ],
    preferences: [],
    poll: {
      question: "Where should we go?",
      lockedWinner: null,
      options: [
        { id: "opt1", label: "Goa", costEstimate: 11500, votes: [] },
        { id: "opt2", label: "Coorg", costEstimate: 8000, votes: [] },
        { id: "opt3", label: "Manali", costEstimate: 12500, votes: [] },
      ],
    },
    payments: [
      {
        id: "p1",
        memberId: "m1",
        name: organizer.trim(),
        amount: Math.round((Number(budgetPerPerson) || 10000) / 2),
        status: "pending",
        upiRef: null,
      },
    ],
    itinerary: [],
    expenses: [],
    bookings: [],
    packing: [
      { id: "pk1", item: "ID Proof & Tickets", assignedTo: organizer.trim(), packed: false },
    ],
  };
  globalStore.trips[code] = trip;
  return trip;
}
