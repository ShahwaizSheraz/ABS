/* ============================================================
   AUTH MODULE
   Lightweight client-side account system for ABS.
   Stores users in localStorage and keeps a single active
   session. Three roles are supported: admin, provider, user.
   This is a frontend-only demo (no real backend), so passwords
   are stored in plain text in localStorage purely for
   simulation purposes.
   ============================================================ */

const DEFAULT_USERS = [
  { name: 'System Admin', email: 'admin@abs.com', password: 'admin123', role: 'admin' },
  { name: 'Dr. Ayesha Khan', email: 'provider@abs.com', password: 'provider123', role: 'provider', category: 'Doctor' },
  { name: 'Shahwaiz', email: 'user@abs.com', password: 'user123', role: 'user' }
];

// Get all accounts, seeding default demo accounts on first run
function getUsers() {
  let users = JSON.parse(localStorage.getItem('absUsers'));
  if (!users || users.length === 0) {
    users = DEFAULT_USERS;
    localStorage.setItem('absUsers', JSON.stringify(users));
  }
  return users;
}

function saveUsers(users) {
  localStorage.setItem('absUsers', JSON.stringify(users));
}

// Current logged-in session (null if no one is logged in)
function getSession() {
  return JSON.parse(localStorage.getItem('absSession'));
}

function setSession(user) {
  const session = { name: user.name, email: user.email, role: user.role };
  localStorage.setItem('absSession', JSON.stringify(session));
  return session;
}

function logout() {
  localStorage.removeItem('absSession');
  window.location.href = 'login.html';
}

// Attempt login for a specific role. Returns the user object or null.
function loginUser(email, password, role) {
  const users = getUsers();
  return users.find(u =>
    u.email.toLowerCase() === email.trim().toLowerCase() &&
    u.password === password &&
    u.role === role
  ) || null;
}

function registerUser(newUser) {
  const users = getUsers();
  const exists = users.some(u => u.email.toLowerCase() === newUser.email.trim().toLowerCase());
  if (exists) {
    return { ok: false, message: 'An account with this email already exists.' };
  }
  users.push(newUser);
  saveUsers(users);
  return { ok: true };
}

function dashboardForRole(role) {
  if (role === 'admin') return 'admin.html';
  if (role === 'provider') return 'provider-dashboard.html';
  return 'dashboard.html';
}

function requireRole(role) {
  const session = getSession();
  if (!session || session.role !== role) {
    window.location.href = 'login.html';
    return null;
  }
  return session;
}

function initNav() {
  const session = getSession();
  const dashLink = document.querySelector('#navDashboardLink');
  const authLink = document.querySelector('#navAuthLink');

  if (dashLink) {
    if (session) {
      const labels = { admin: 'Admin Panel', provider: 'Provider Dashboard', user: 'Dashboard' };
      dashLink.href = dashboardForRole(session.role);
      dashLink.textContent = labels[session.role] || 'Dashboard';
      dashLink.hidden = false;
    } else {
      dashLink.hidden = true;
    }
  }

  if (authLink) {
    if (session) {
      const firstName = session.name.split(' ')[0];
      authLink.textContent = `Logout (${firstName})`;
      authLink.href = '#';
      authLink.onclick = (event) => {
        event.preventDefault();
        logout();
      };
    } else {
      authLink.textContent = 'Login';
      authLink.href = 'login.html';
      authLink.onclick = null;
    }
  }
}

document.addEventListener('DOMContentLoaded', initNav);

const providers = [
  {
    id: 1,
    name: 'Dr. Ayesha Khan',
    category: 'Doctor',
    specialization: 'Cardiologist',
    location: 'Lahore',
    availability: 'Available Today',
    rating: 4.9,
    image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 2,
    name: 'Sara Beauty Studio',
    category: 'Beautician',
    specialization: 'Bridal Makeup',
    location: 'Karachi',
    availability: 'Tomorrow',
    rating: 4.7,
    image: 'https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 3,
    name: 'Ali Raza',
    category: 'Tutor',
    specialization: 'Mathematics',
    location: 'Islamabad',
    availability: 'Available Today',
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 4,
    name: 'Glow Salon',
    category: 'Salon',
    specialization: 'Hair Styling',
    location: 'Lahore',
    availability: 'This Week',
    rating: 4.5,
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 5,
    name: 'Dr. Hamza Malik',
    category: 'Doctor',
    specialization: 'Dermatologist',
    location: 'Multan',
    availability: 'Tomorrow',
    rating: 4.6,
    image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    name: 'Career Guide PK',
    category: 'Consultant',
    specialization: 'Education Consultant',
    location: 'Lahore',
    availability: 'Available Today',
    rating: 4.4,
    image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=80'
  }
];


let appointments = JSON.parse(localStorage.getItem('absAppointments')) || [
  { id: 101, provider: 'Dr. Ayesha Khan', service: 'Cardiology Checkup', date: '2026-07-05', time: '10:00', status: 'Confirmed', payment: 'Paid' },
  { id: 102, provider: 'Ali Raza', service: 'Math Tutoring', date: '2026-07-08', time: '17:00', status: 'Pending', payment: 'Unpaid' }
];

const payments = [
  { id: 'TXN-991', service: 'Cardiology Checkup', amount: 'Rs 2500', status: 'Paid' },
  { id: 'TXN-992', service: 'Math Tutoring', amount: 'Rs 1500', status: 'Pending' }
];

const reviews = [
  { name: 'Maham', text: 'Booking was quick and the reminder helped me a lot.', rating: 5 },
  { name: 'Usman', text: 'Provider search and appointment status are very useful.', rating: 4 }
];


const menuBtn = document.querySelector('#menuBtn');
const navLinks = document.querySelector('#navLinks');

if (menuBtn && navLinks) {
  menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('show');
  });
}

function showToast(message) {
  const toast = document.querySelector('#toast');
  if (!toast) return;

  toast.textContent = message;
  toast.style.display = 'block';

  setTimeout(() => {
    toast.style.display = 'none';
  }, 3000);
}

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function openModal(title, message) {
  const modal = document.querySelector('#successModal');
  if (!modal) return;

  document.querySelector('#modalTitle').textContent = title;
  document.querySelector('#modalMessage').textContent = message;
  modal.style.display = 'flex';
}

function closeModal() {
  const modal = document.querySelector('#successModal');
  if (modal) modal.style.display = 'none';
}

function renderProviders(list = providers) {
  const providerList = document.querySelector('#providerList');
  if (!providerList) return;

  providerList.innerHTML = '';

  if (list.length === 0) {
    providerList.innerHTML = '<p>No provider found. Please try another filter.</p>';
    return;
  }

  list.forEach(provider => {
    const card = document.createElement('article');
    card.className = 'card provider-card';
    card.innerHTML = `
      <img src="${provider.image}" alt="${provider.name}">
      <h3>${provider.name}</h3>
      <p>${provider.category} - ${provider.specialization}</p>
      <div class="meta">
        <span>${provider.location}</span>
        <span class="rating">★ ${provider.rating}</span>
      </div>
      <span class="badge">${provider.availability}</span>
      <br><br>
      <a class="btn" href="booking.html?provider=${encodeURIComponent(provider.name)}">Book Now</a>
    `;
    providerList.appendChild(card);
  });
}

function filterProviders() {
  const search = document.querySelector('#searchProvider')?.value.toLowerCase() || '';
  const category = document.querySelector('#categoryFilter')?.value || '';
  const location = document.querySelector('#locationFilter')?.value || '';
  const availability = document.querySelector('#availabilityFilter')?.value || '';
  const rating = Number(document.querySelector('#ratingFilter')?.value || 0);

  const filtered = providers.filter(provider => {
    const matchSearch = provider.name.toLowerCase().includes(search) || provider.specialization.toLowerCase().includes(search);
    const matchCategory = !category || provider.category === category;
    const matchLocation = !location || provider.location === location;
    const matchAvailability = !availability || provider.availability === availability;
    const matchRating = provider.rating >= rating;

    return matchSearch && matchCategory && matchLocation && matchAvailability && matchRating;
  });

  renderProviders(filtered);
}

['searchProvider', 'categoryFilter', 'locationFilter', 'availabilityFilter', 'ratingFilter'].forEach(id => {
  const element = document.querySelector(`#${id}`);
  if (element) element.addEventListener('input', filterProviders);
});

function fillProviderOptions() {
  const providerSelect = document.querySelector('#providerSelect');
  if (!providerSelect) return;

  providers.forEach(provider => {
    const option = document.createElement('option');
    option.value = provider.name;
    option.textContent = `${provider.name} - ${provider.specialization}`;
    providerSelect.appendChild(option);
  });

  const urlParams = new URLSearchParams(window.location.search);
  const selectedProvider = urlParams.get('provider');
  if (selectedProvider) providerSelect.value = selectedProvider;
}


const bookingForm = document.querySelector('#bookingForm');
if (bookingForm) {
  bookingForm.addEventListener('submit', event => {
    event.preventDefault();

    const name = document.querySelector('#userName').value.trim();
    const email = document.querySelector('#email').value.trim();
    const phone = document.querySelector('#phone').value.trim();
    const provider = document.querySelector('#providerSelect').value;
    const service = document.querySelector('#serviceType').value.trim();
    const date = document.querySelector('#date').value;
    const time = document.querySelector('#time').value;
    const payment = document.querySelector('#paymentMethod').value;
    const errorBox = document.querySelector('#bookingError');

    try {
      if (!name || !email || !phone || !provider || !service || !date || !time || !payment) {
        throw new Error('Please fill all booking fields.');
      }

      if (!isValidEmail(email)) {
        throw new Error('Please enter a valid email address.');
      }

      const newAppointment = {
        id: Date.now(),
        provider,
        service,
        date,
        time,
        status: 'Confirmed',
        payment: payment === 'Cash' ? 'Pending' : 'Paid'
      };

      appointments.push(newAppointment);
      localStorage.setItem('absAppointments', JSON.stringify(appointments));
      bookingForm.reset();
      errorBox.textContent = '';
      openModal('Appointment Confirmed', 'Your booking confirmation and reminder notification has been generated successfully.');
      showToast('Payment and appointment record updated.');
    } catch (error) {
      errorBox.textContent = error.message;
    }
  });
}

function renderAppointments() {
  const tableBody = document.querySelector('#appointmentRows');
  if (!tableBody) return;

  tableBody.innerHTML = '';

  appointments.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.provider}</td>
      <td>${item.service}</td>
      <td>${item.date}</td>
      <td>${item.time}</td>
      <td><span class="badge ${item.status === 'Cancelled' ? 'cancelled' : item.status === 'Pending' ? 'pending' : ''}">${item.status}</span></td>
      <td>${item.payment}</td>
      <td>
        <button class="btn secondary" onclick="rescheduleAppointment(${item.id})">Reschedule</button>
        <button class="btn danger" onclick="cancelAppointment(${item.id})">Cancel</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

function rescheduleAppointment(id) {
  const appointment = appointments.find(item => item.id === id);
  if (!appointment) return;

  const newDate = prompt('Enter new date in YYYY-MM-DD format:', appointment.date);
  if (newDate) {
    appointment.date = newDate;
    appointment.status = 'Rescheduled';
    localStorage.setItem('absAppointments', JSON.stringify(appointments));
    renderAppointments();
    showToast('Appointment rescheduled successfully.');
  }
}

function cancelAppointment(id) {
  const appointment = appointments.find(item => item.id === id);
  if (!appointment) return;

  appointment.status = 'Cancelled';
  appointment.payment = 'Refund Processing';
  localStorage.setItem('absAppointments', JSON.stringify(appointments));
  renderAppointments();
  showToast('Appointment cancelled and refund request created.');
}

function renderPayments() {
  const paymentRows = document.querySelector('#paymentRows');
  if (!paymentRows) return;

  paymentRows.innerHTML = payments.map(payment => `
    <tr>
      <td>${payment.id}</td>
      <td>${payment.service}</td>
      <td>${payment.amount}</td>
      <td><span class="badge ${payment.status === 'Pending' ? 'pending' : ''}">${payment.status}</span></td>
    </tr>
  `).join('');
}

const reviewForm = document.querySelector('#reviewForm');
if (reviewForm) {
  reviewForm.addEventListener('submit', event => {
    event.preventDefault();
    const name = document.querySelector('#reviewName').value.trim();
    const text = document.querySelector('#reviewText').value.trim();
    const rating = document.querySelector('#reviewRating').value;

    if (!name || !text || !rating) {
      showToast('Please complete the review form.');
      return;
    }

    const reviewList = document.querySelector('#reviewList');
    const reviewCard = document.createElement('div');
    reviewCard.className = 'card';
    reviewCard.innerHTML = `<h3>${name}</h3><p>${text}</p><p class="rating">${'★'.repeat(Number(rating))}</p>`;
    reviewList.prepend(reviewCard);
    reviewForm.reset();
    showToast('Review submitted successfully.');
  });
}

function renderProviderBookings() {
  const tableBody = document.querySelector('#providerAppointmentRows');
  if (!tableBody) return;

  const session = getSession();
  const providerName = session ? session.name : null;
  const myBookings = providerName ? appointments.filter(item => item.provider === providerName) : [];

  tableBody.innerHTML = '';

  if (myBookings.length === 0) {
    tableBody.innerHTML = '<tr><td colspan="6">No booking requests yet.</td></tr>';
    return;
  }

  myBookings.forEach(item => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${item.service}</td>
      <td>${item.date}</td>
      <td>${item.time}</td>
      <td><span class="badge ${item.status === 'Cancelled' ? 'cancelled' : item.status === 'Pending' ? 'pending' : ''}">${item.status}</span></td>
      <td>${item.payment}</td>
      <td>
        <button class="btn secondary" onclick="acceptBooking(${item.id})">Accept</button>
        <button class="btn danger" onclick="declineBooking(${item.id})">Decline</button>
      </td>
    `;
    tableBody.appendChild(row);
  });
}

function acceptBooking(id) {
  const appointment = appointments.find(item => item.id === id);
  if (!appointment) return;

  appointment.status = 'Confirmed';
  localStorage.setItem('absAppointments', JSON.stringify(appointments));
  renderProviderBookings();
  showToast('Booking accepted.');
}

function declineBooking(id) {
  const appointment = appointments.find(item => item.id === id);
  if (!appointment) return;

  appointment.status = 'Cancelled';
  appointment.payment = 'Refund Processing';
  localStorage.setItem('absAppointments', JSON.stringify(appointments));
  renderProviderBookings();
  showToast('Booking declined and refund request created.');
}

function renderAdminUsers() {
  const tableBody = document.querySelector('#adminUserRows');
  if (!tableBody) return;

  const users = getUsers();
  tableBody.innerHTML = users.map(user => `
    <tr>
      <td>${user.name}</td>
      <td>${user.email}</td>
      <td><span class="badge">${user.role}</span></td>
      <td>${user.role === 'provider' ? (user.verified === false ? '<span class="badge pending">Pending</span>' : '<span class="badge">Verified</span>') : '—'}</td>
    </tr>
  `).join('');
}

const contactForm = document.querySelector('#contactForm');
if (contactForm) {
  contactForm.addEventListener('submit', event => {
    event.preventDefault();
    showToast('Your message has been sent successfully.');
    contactForm.reset();
  });
}


renderProviders();
fillProviderOptions();
renderAppointments();
renderPayments();
renderProviderBookings();
renderAdminUsers();




(function(){
  function getSession(){
    try { return JSON.parse(localStorage.getItem('absSession')); }
    catch(e){ return null; }
  }

  function showToast(msg){
    const toast = document.querySelector('#toast');
    if(toast){
      toast.textContent = msg;
      toast.style.display = 'block';
      setTimeout(()=>toast.style.display='none',3000);
    } else {
      alert(msg);
    }
  }

  window.addEventListener('load', () => {
    const form = document.querySelector('#bookingForm');

    if(form){
      form.addEventListener('submit', function(e){
        const session = getSession();

        if(!session){
          e.preventDefault();
          showToast('❌ Login required to book appointment');
          window.location.href = 'login.html';
          return false;
        }

        if(session.role !== 'user'){
          e.preventDefault();
          showToast('❌ Only customers can book appointments');
          return false;
        }
      }, true);
    }
  });

})();


// ================= DARK MODE =================
function createDarkModeToggle(){
  const btn = document.createElement('button');
  btn.innerText = "🌙 Dark Mode";
  btn.className = "btn";
  btn.style.marginLeft = "10px";

  btn.onclick = () => {
    document.body.classList.toggle('dark');
    if(document.body.classList.contains('dark')){
      localStorage.setItem('theme','dark');
      btn.innerText = "☀ Light Mode";
    } else {
      localStorage.setItem('theme','light');
      btn.innerText = "🌙 Dark Mode";
    }
  };

  return btn;
}

document.addEventListener("DOMContentLoaded", () => {
  const nav = document.querySelector(".navbar");
  if(nav){
    nav.appendChild(createDarkModeToggle());
  }

  const theme = localStorage.getItem('theme');
  if(theme === 'dark'){
    document.body.classList.add('dark');
  }
});
