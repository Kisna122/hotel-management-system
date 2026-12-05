// Sample data and state management
let currentUser = null;
let currentBooking = null;
let users = JSON.parse(localStorage.getItem("hotelUsers") || "[]");
let bookings = JSON.parse(localStorage.getItem("hotelBookings") || "[]");

const rooms = [
  {
    id: 1,
    name: "Deluxe Suite",
    price: 299,
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    amenities: ["King Bed", "City View", "Mini Bar", "WiFi", "Marble Bathroom"],
    capacity: 2,
    description: "Luxurious suite with panoramic city views",
  },
  {
    id: 2,
    name: "Executive Room",
    price: 199,
    image:
      "https://images.unsplash.com/photo-1631049307264-da0ec9d70304?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    amenities: ["Queen Bed", "Work Desk", "WiFi", "Coffee Maker", "Smart TV"],
    capacity: 2,
    description: "Perfect blend of comfort and productivity",
  },
  {
    id: 3,
    name: "Family Suite",
    price: 399,
    image:
      "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    amenities: ["2 Bedrooms", "Living Area", "Kitchen", "Balcony", "Game Area"],
    capacity: 4,
    description: "Spacious family accommodation with all amenities",
  },
  {
    id: 4,
    name: "Standard Room",
    price: 149,
    image:
      "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    amenities: ["Double Bed", "WiFi", "TV", "AC", "Private Bath"],
    capacity: 2,
    description: "Comfortable and affordable luxury experience",
  },
  {
    id: 5,
    name: "Presidential Suite",
    price: 599,
    image:
      "https://images.unsplash.com/photo-1578683010236-d716f9a3f461?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80",
    amenities: [
      "Master Suite",
      "Jacuzzi",
      "Butler Service",
      "Panoramic View",
      "Champagne",
    ],
    capacity: 2,
    description: "Ultimate luxury with personalized service",
  },
  {
    id: 6,
    name: "Business Room",
    price: 249,
    image:
      "https://images.unsplash.com/photo-1560472354-b33ff0c44a43?ixlib=rb-4.0.3&auto=format&fit=crop&w=1426&q=80",
    amenities: [
      "Work Station",
      "Meeting Area",
      "High-Speed WiFi",
      "Printer",
      "Projector",
    ],
    capacity: 1,
    description: "Designed for the modern business traveler",
  },
];

// Initialize the app
function init() {
  setMinDates();
  if (localStorage.getItem("currentUser")) {
    currentUser = JSON.parse(localStorage.getItem("currentUser"));
    showDashboard();
  }
}

function setMinDates() {
  const today = new Date().toISOString().split("T")[0];
  document.getElementById("checkin-date").min = today;
  document.getElementById("checkout-date").min = today;
  document.getElementById("checkin-date").value = today;

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  document.getElementById("checkout-date").value = tomorrow
    .toISOString()
    .split("T")[0];
}

// Authentication functions
function showLogin() {
  hideAllSections();
  document.getElementById("login-form").classList.remove("hidden");
}

function showRegister() {
  hideAllSections();
  document.getElementById("register-form").classList.remove("hidden");
}

function handleLogin(event) {
  event.preventDefault();
  const email = document.getElementById("login-email").value;
  const password = document.getElementById("login-password").value;

  const user = users.find((u) => u.email === email && u.password === password);
  if (user) {
    currentUser = user;
    localStorage.setItem("currentUser", JSON.stringify(user));
    showDashboard();
    showNotification("Login successful!", "success");
  } else {
    showNotification("Invalid email or password", "error");
  }
}

function handleRegister(event) {
  event.preventDefault();
  const name = document.getElementById("register-name").value;
  const email = document.getElementById("register-email").value;
  const phone = document.getElementById("register-phone").value;
  const password = document.getElementById("register-password").value;

  if (users.find((u) => u.email === email)) {
    showNotification("Email already registered", "error");
    return;
  }

  const newUser = {
    id: Date.now(),
    name,
    email,
    phone,
    password,
    joinDate: new Date().toISOString(),
  };

  users.push(newUser);
  localStorage.setItem("hotelUsers", JSON.stringify(users));

  currentUser = newUser;
  localStorage.setItem("currentUser", JSON.stringify(newUser));
  showDashboard();
  showNotification("Registration successful!", "success");
}

function logout() {
  currentUser = null;
  localStorage.removeItem("currentUser");
  hideAllSections();
  document.getElementById("welcome-section").classList.remove("hidden");
  document.getElementById("nav-buttons").classList.remove("hidden");
  document.getElementById("user-menu").classList.add("hidden");
  showNotification("Logged out successfully", "success");
}

// Dashboard functions
function showDashboard() {
  hideAllSections();
  document.getElementById("dashboard").classList.remove("hidden");
  document.getElementById("nav-buttons").classList.add("hidden");
  document.getElementById("user-menu").classList.remove("hidden");
  document.getElementById(
    "welcome-text"
  ).textContent = `Welcome, ${currentUser.name}!`;

  showSection("rooms");
  loadRooms();
}

function showSection(section) {
  // Update tab styles
  document.querySelectorAll('[id$="-tab"]').forEach((tab) => {
    tab.className =
      "px-6 py-3 rounded-lg font-semibold transition-colors text-gray-600 hover:bg-gray-100";
  });
  document.getElementById(`${section}-tab`).className =
    "px-6 py-3 rounded-lg font-semibold transition-colors bg-blue-600 text-white";

  // Show selected section
  document.querySelectorAll(".dashboard-section").forEach((sec) => {
    sec.classList.add("hidden");
  });
  document.getElementById(`${section}-section`).classList.remove("hidden");

  if (section === "bookings") {
    loadBookings();
  } else if (section === "profile") {
    loadProfile();
  }
}

// Room functions
function searchRooms() {
  const checkin = document.getElementById("checkin-date").value;
  const checkout = document.getElementById("checkout-date").value;
  const guests = parseInt(document.getElementById("guests-count").value);

  if (!checkin || !checkout) {
    showNotification("Please select check-in and check-out dates", "error");
    return;
  }

  if (new Date(checkin) >= new Date(checkout)) {
    showNotification("Check-out date must be after check-in date", "error");
    return;
  }

  loadRooms(guests);
  showNotification("Rooms updated based on your search", "success");
}

function loadRooms(minCapacity = 1) {
  const roomsList = document.getElementById("rooms-list");
  const filteredRooms = rooms.filter((room) => room.capacity >= minCapacity);

  roomsList.innerHTML = filteredRooms
    .map(
      (room, index) => `
                <div class="room-card bg-white rounded-lg shadow-md overflow-hidden">
                    <!-- Room Image -->
                    <div class="relative">
                        <img src="${room.image}" 
                             alt="${room.name}" 
                             class="w-full h-48 object-cover"
                             onerror="this.src=''; this.alt='Room image failed to load'; this.style.display='none';">
                        <div class="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold">
                            $${room.price}/night
                        </div>
                    </div>
                    
                    <!-- Room Content -->
                    <div class="p-6">
                        <h4 class="text-xl font-bold mb-2">${room.name}</h4>
                        <p class="text-gray-600 mb-4">${room.description}</p>
                        
                        <div class="mb-4">
                            <h5 class="font-semibold text-gray-800 mb-2">Amenities</h5>
                            <div class="flex flex-wrap gap-2">
                                ${room.amenities
                                  .map(
                                    (amenity) => `
                                    <span class="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm">
                                        ${amenity}
                                    </span>
                                `
                                  )
                                  .join("")}
                            </div>
                        </div>
                        
                        <div class="flex items-center justify-between mb-4">
                            <div class="text-gray-600">
                                <span class="font-semibold">Up to ${
                                  room.capacity
                                } guest${room.capacity > 1 ? "s" : ""}</span>
                            </div>
                            <div class="text-green-600 font-semibold">
                                Available
                            </div>
                        </div>
                        
                        <button onclick="bookRoom(${
                          room.id
                        })" class="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors">
                            Book This Room
                        </button>
                    </div>
                </div>
            `
    )
    .join("");
}

function bookRoom(roomId) {
  const room = rooms.find((r) => r.id === roomId);
  const checkin = document.getElementById("checkin-date").value;
  const checkout = document.getElementById("checkout-date").value;
  const guests = document.getElementById("guests-count").value;

  if (!checkin || !checkout) {
    showNotification("Please select check-in and check-out dates", "error");
    return;
  }

  if (new Date(checkin) >= new Date(checkout) || checkin < document.getElementById("checkin-date").min) {
    showNotification("Choose valid future stay dates", "error");
    return;
  }
  if (!room || Number(guests) < 1 || Number(guests) > room.capacity) {
    showNotification("Guest count exceeds room capacity", "error");
    return;
  }

  const nights = Math.ceil(
    (new Date(checkout) - new Date(checkin)) / (1000 * 60 * 60 * 24)
  );
  const total = room.price * nights;

  currentBooking = {
    roomId,
    room,
    checkin,
    checkout,
    guests: parseInt(guests),
    nights,
    total,
  };

  document.getElementById("booking-details").innerHTML = `
                <div class="space-y-3">
                    <div class="flex justify-between">
                        <span class="font-semibold">Room:</span>
                        <span>${room.name}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="font-semibold">Check-in:</span>
                        <span>${new Date(checkin).toLocaleDateString()}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="font-semibold">Check-out:</span>
                        <span>${new Date(checkout).toLocaleDateString()}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="font-semibold">Guests:</span>
                        <span>${guests}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="font-semibold">Nights:</span>
                        <span>${nights}</span>
                    </div>
                    <div class="border-t pt-3">
                        <div class="flex justify-between text-lg font-bold">
                            <span>Total:</span>
                            <span class="text-blue-600">$${total}</span>
                        </div>
                    </div>
                </div>
            `;

  document.getElementById("booking-modal").classList.remove("hidden");
}

function closeBookingModal() {
  document.getElementById("booking-modal").classList.add("hidden");
  currentBooking = null;
}

function confirmBooking() {
  if (!currentBooking) return;

  const booking = {
    id: Date.now(),
    userId: currentUser.id,
    ...currentBooking,
    bookingDate: new Date().toISOString(),
    status: "Confirmed",
  };

  bookings.push(booking);
  localStorage.setItem("hotelBookings", JSON.stringify(bookings));

  closeBookingModal();
  showNotification("Booking confirmed successfully!", "success");
  showSection("bookings");
}

// Booking functions
function loadBookings() {
  const userBookings = bookings.filter((b) => b.userId === currentUser.id);
  const bookingsList = document.getElementById("bookings-list");

  if (userBookings.length === 0) {
    bookingsList.innerHTML = `
                    <div class="text-center py-8">
                        <div class="text-6xl mb-4">📅</div>
                        <h4 class="text-xl font-semibold mb-2">No Bookings Yet</h4>
                        <p class="text-gray-600 mb-4">Start planning your stay with us!</p>
                        <button onclick="showSection('rooms')" class="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">Browse Rooms</button>
                    </div>
                `;
    return;
  }

  bookingsList.innerHTML = userBookings
    .map(
      (booking) => `
                <div class="border border-gray-200 rounded-lg p-6 mb-4 hover:shadow-md transition-shadow">
                    <div class="flex justify-between items-start mb-4">
                        <div>
                            <h4 class="text-xl font-semibold">${
                              booking.room.name
                            }</h4>
                            <p class="text-gray-600">Booking #${booking.id}</p>
                        </div>
                        <span class="px-3 py-1 rounded-full text-sm font-semibold ${
                          booking.status === "Confirmed"
                            ? "bg-green-100 text-green-800"
                            : "bg-yellow-100 text-yellow-800"
                        }">${booking.status}</span>
                    </div>
                    <div class="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                        <div>
                            <p class="text-sm text-gray-500">Check-in</p>
                            <p class="font-semibold">${new Date(
                              booking.checkin
                            ).toLocaleDateString()}</p>
                        </div>
                        <div>
                            <p class="text-sm text-gray-500">Check-out</p>
                            <p class="font-semibold">${new Date(
                              booking.checkout
                            ).toLocaleDateString()}</p>
                        </div>
                        <div>
                            <p class="text-sm text-gray-500">Guests</p>
                            <p class="font-semibold">${booking.guests}</p>
                        </div>
                        <div>
                            <p class="text-sm text-gray-500">Total</p>
                            <p class="font-semibold text-blue-600">$${
                              booking.total
                            }</p>
                        </div>
                    </div>
                    <div class="flex space-x-2">
                        <button onclick="viewBookingDetails(${
                          booking.id
                        })" class="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm transition-colors">View Details</button>
                        <button onclick="showCancelConfirmation(${
                          booking.id
                        })" class="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg text-sm transition-colors">Cancel</button>
                    </div>
                </div>
            `
    )
    .join("");
}

function viewBookingDetails(bookingId) {
  const booking = bookings.find((b) => b.id === bookingId);
  if (!booking) return;

  const checkinDate = new Date(booking.checkin);
  const checkoutDate = new Date(booking.checkout);
  const bookingDate = new Date(booking.bookingDate);
  const today = new Date();

  // Check if booking can be cancelled (at least 24 hours before check-in)
  const canCancel =
    booking.status === "Confirmed" &&
    checkinDate > new Date(today.getTime() + 24 * 60 * 60 * 1000);

  document.getElementById("detailed-booking-info").innerHTML = `
                <div class="bg-gradient-to-r from-blue-50 to-indigo-50 p-6 rounded-lg mb-6">
                    <div class="flex items-center justify-between mb-4">
                        <h4 class="text-2xl font-bold text-gray-800">${
                          booking.room.name
                        }</h4>
                        <span class="px-4 py-2 rounded-full text-sm font-semibold ${
                          booking.status === "Confirmed"
                            ? "bg-green-100 text-green-800"
                            : booking.status === "Cancelled"
                            ? "bg-red-100 text-red-800"
                            : "bg-yellow-100 text-yellow-800"
                        }">${booking.status}</span>
                    </div>
                    <img src="${booking.room.image}" 
                         alt="${booking.room.name}" 
                         class="w-full h-48 object-cover rounded-lg"
                         onerror="this.src=''; this.alt='Room image failed to load'; this.style.display='none';">
                </div>

                <div class="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                    <div class="space-y-4">
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <h5 class="font-semibold text-gray-700 mb-2">📅 Stay Details</h5>
                            <div class="space-y-2 text-sm">
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Check-in:</span>
                                    <span class="font-semibold">${checkinDate.toLocaleDateString(
                                      "en-US",
                                      {
                                        weekday: "short",
                                        year: "numeric",
                                        month: "short",
                                        day: "numeric",
                                      }
                                    )}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Check-out:</span>
                                    <span class="font-semibold">${checkoutDate.toLocaleDateString(
                                      "en-US",
                                      {
                                        weekday: "short",
                                        year: "numeric",
                                        month: "short",
                                        day: "numeric",
                                      }
                                    )}</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Duration:</span>
                                    <span class="font-semibold">${
                                      booking.nights
                                    } night${
    booking.nights > 1 ? "s" : ""
  }</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Guests:</span>
                                    <span class="font-semibold">${
                                      booking.guests
                                    } guest${
    booking.guests > 1 ? "s" : ""
  }</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div class="space-y-4">
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <h5 class="font-semibold text-gray-700 mb-2">💰 Payment Details</h5>
                            <div class="space-y-2 text-sm">
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Room Rate:</span>
                                    <span class="font-semibold">$${
                                      booking.room.price
                                    }/night</span>
                                </div>
                                <div class="flex justify-between">
                                    <span class="text-gray-600">Subtotal:</span>
                                    <span class="font-semibold">$${
                                      booking.total
                                    }</span>
                                </div>
                                <div class="border-t pt-2 mt-2">
                                    <div class="flex justify-between">
                                        <span class="text-gray-800 font-semibold">Total Paid:</span>
                                        <span class="font-bold text-blue-600 text-lg">$${
                                          booking.total
                                        }</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="bg-gray-50 p-4 rounded-lg mb-4">
                    <h5 class="font-semibold text-gray-700 mb-2">🏨 Room Amenities</h5>
                    <div class="flex flex-wrap gap-2">
                        ${booking.room.amenities
                          .map(
                            (amenity) => `
                            <span class="bg-white text-gray-700 px-3 py-1 rounded-full text-sm border">${amenity}</span>
                        `
                          )
                          .join("")}
                    </div>
                </div>

                <div class="bg-blue-50 p-4 rounded-lg">
                    <h5 class="font-semibold text-gray-700 mb-2">📋 Booking Information</h5>
                    <div class="space-y-2 text-sm">
                        <div class="flex justify-between">
                            <span class="text-gray-600">Booking ID:</span>
                            <span class="font-mono font-semibold">#${
                              booking.id
                            }</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Booked on:</span>
                            <span class="font-semibold">${bookingDate.toLocaleDateString(
                              "en-US",
                              {
                                year: "numeric",
                                month: "short",
                                day: "numeric",
                                hour: "2-digit",
                                minute: "2-digit",
                              }
                            )}</span>
                        </div>
                        <div class="flex justify-between">
                            <span class="text-gray-600">Guest Name:</span>
                            <span class="font-semibold">${
                              escapeHtml(currentUser.name)
                            }</span>
                        </div>
                    </div>
                </div>

                ${
                  !canCancel && booking.status === "Confirmed"
                    ? `
                    <div class="bg-yellow-50 border border-yellow-200 p-4 rounded-lg mt-4">
                        <p class="text-sm text-yellow-800">
                            <strong>Note:</strong> This booking cannot be cancelled as it's within 24 hours of check-in or has already started.
                        </p>
                    </div>
                `
                    : ""
                }

                ${
                  booking.status === "Cancelled"
                    ? `
                    <div class="bg-red-50 border border-red-200 p-4 rounded-lg mt-4">
                        <p class="text-sm text-red-800">
                            <strong>Cancelled:</strong> This booking has been cancelled. No real payment or refund occurred.
                        </p>
                    </div>
                `
                    : ""
                }
            `;

  // Set up cancel button
  const cancelBtn = document.getElementById("cancel-booking-btn");
  if (canCancel) {
    cancelBtn.style.display = "block";
    cancelBtn.onclick = () => showCancelConfirmation(bookingId);
  } else {
    cancelBtn.style.display = "none";
  }

  document.getElementById("booking-details-modal").classList.remove("hidden");
}

function closeBookingDetailsModal() {
  document.getElementById("booking-details-modal").classList.add("hidden");
}

function canCancelBooking(booking) {
  return !!(currentUser && booking && booking.userId === currentUser.id &&
    booking.status === "Confirmed" && new Date(booking.checkin) > new Date(Date.now() + 86400000));
}

function showCancelConfirmation(bookingId) {
  const booking = bookings.find((b) => b.id === bookingId);
  if (!canCancelBooking(booking)) {
    showNotification("Cancellation is unavailable for this booking", "error");
    return;
  }

  document.getElementById("cancel-booking-summary").innerHTML = `
                <div class="space-y-2">
                    <div class="flex justify-between">
                        <span class="font-semibold">Room:</span>
                        <span>${booking.room.name}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="font-semibold">Check-in:</span>
                        <span>${new Date(
                          booking.checkin
                        ).toLocaleDateString()}</span>
                    </div>
                    <div class="flex justify-between">
                        <span class="font-semibold">Total Amount:</span>
                        <span class="text-red-600 font-bold">$${
                          booking.total
                        }</span>
                    </div>
                </div>
            `;

  document.getElementById("confirm-cancel-btn").onclick = () =>
    cancelBooking(bookingId);
  document
    .getElementById("cancel-confirmation-modal")
    .classList.remove("hidden");
}

function closeCancelModal() {
  document.getElementById("cancel-confirmation-modal").classList.add("hidden");
}

function cancelBooking(bookingId) {
  const bookingIndex = bookings.findIndex((b) => b.id === bookingId);
  if (bookingIndex !== -1 && canCancelBooking(bookings[bookingIndex])) {
    bookings[bookingIndex].status = "Cancelled";
    bookings[bookingIndex].cancelledDate = new Date().toISOString();
    localStorage.setItem("hotelBookings", JSON.stringify(bookings));

    // Close all modals
    closeCancelModal();
    closeBookingDetailsModal();

    // Refresh bookings list
    loadBookings();
    showNotification(
      "Demo booking cancelled. No real payment or refund occurred.",
      "success"
    );
  }
}

// Profile functions
function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"})[c]);
}

function loadProfile() {
  const userBookings = bookings.filter((b) => b.userId === currentUser.id);
  const totalSpent = userBookings.filter(b => b.status === "Confirmed").reduce(
    (sum, booking) => sum + booking.total,
    0
  );

  document.getElementById("profile-info").innerHTML = `
                <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div class="space-y-4">
                        <h4 class="text-lg font-semibold">Personal Information</h4>
                        <div>
                            <label class="block text-gray-700 text-sm font-bold mb-2">Full Name</label>
                            <input type="text" value="${
                              escapeHtml(currentUser.name)
                            }" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" readonly>
                        </div>
                        <div>
                            <label class="block text-gray-700 text-sm font-bold mb-2">Email</label>
                            <input type="email" value="${
                              escapeHtml(currentUser.email)
                            }" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" readonly>
                        </div>
                        <div>
                            <label class="block text-gray-700 text-sm font-bold mb-2">Phone</label>
                            <input type="tel" value="${
                              escapeHtml(currentUser.phone)
                            }" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" readonly>
                        </div>
                        <div>
                            <label class="block text-gray-700 text-sm font-bold mb-2">Member Since</label>
                            <input type="text" value="${new Date(
                              currentUser.joinDate
                            ).toLocaleDateString()}" class="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500" readonly>
                        </div>
                    </div>
                    <div class="space-y-4">
                        <h4 class="text-lg font-semibold">Booking Statistics</h4>
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <div class="text-2xl font-bold text-blue-600">${
                              userBookings.length
                            }</div>
                            <div class="text-gray-600">Total Bookings</div>
                        </div>
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <div class="text-2xl font-bold text-green-600">$${totalSpent}</div>
                            <div class="text-gray-600">Total Spent</div>
                        </div>
                        <div class="bg-gray-50 p-4 rounded-lg">
                            <div class="text-2xl font-bold text-purple-600">${
                              userBookings.filter(
                                (b) => b.status === "Confirmed"
                              ).length
                            }</div>
                            <div class="text-gray-600">Active Bookings</div>
                        </div>
                    </div>
                </div>
            `;
}

// Utility functions
function hideAllSections() {
  document.getElementById("welcome-section").classList.add("hidden");
  document.getElementById("login-form").classList.add("hidden");
  document.getElementById("register-form").classList.add("hidden");
  document.getElementById("dashboard").classList.add("hidden");
}

function showNotification(message, type = "info") {
  const notification = document.createElement("div");
  notification.className = `fixed top-4 right-4 px-6 py-3 rounded-lg text-white font-semibold z-50 fade-in ${
    type === "success"
      ? "bg-green-500"
      : type === "error"
      ? "bg-red-500"
      : "bg-blue-500"
  }`;
  notification.textContent = message;

  document.body.appendChild(notification);

  setTimeout(() => {
    notification.remove();
  }, 3000);
}

// Initialize the application
init();
