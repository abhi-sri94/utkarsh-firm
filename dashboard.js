// Default Mock Data for Demonstration if Empty
const defaultMockBookings = [
  {
    id: "ALF-2026-7842",
    name: "David L. Miller",
    email: "david.miller@nexgensystems.com",
    phone: "(212) 555-8910",
    category: "Intellectual Property",
    date: "2026-05-24",
    time: "Morning (9:00 AM - 12:00 PM)",
    details: "We have received a cease and desist letter from a competitor claiming our new SaaS reporting engine violates their US Patent 8,924,102. Need immediate consultation to evaluate defensive options and potential design-around strategies.",
    status: "Pending",
    createdAt: new Date(Date.now() - 3600000 * 2).toISOString() // 2 hours ago
  },
  {
    id: "ALF-2026-1249",
    name: "Elena Rostova",
    email: "elena@rostovadevelopment.co",
    phone: "(312) 555-4422",
    category: "Real Estate",
    date: "2026-05-26",
    time: "Midday (12:00 PM - 3:00 PM)",
    details: "Requesting help with zoning variance hearings for our new mixed-use development at 440 Hudson Street. We have a hearing coming up with the community board next month and need aggressive representation.",
    status: "Confirmed",
    createdAt: new Date(Date.now() - 3600000 * 24).toISOString() // 1 day ago
  },
  {
    id: "ALF-2026-9051",
    name: "Marcus Vance",
    email: "mvance@capitalholdings.ltd",
    phone: "(415) 555-0982",
    category: "Corporate & Business",
    date: "2026-05-28",
    time: "Afternoon (3:00 PM - 5:00 PM)",
    details: "Drafting shareholder buyout terms. A founding partner wants to exit the limited partnership, requiring a structured valuation review and drafting of binding exit covenants.",
    status: "Completed",
    createdAt: new Date(Date.now() - 3600000 * 48).toISOString() // 2 days ago
  }
];

let bookings = [];

document.addEventListener('DOMContentLoaded', () => {
  loadBookings();
  initFilters();
});

/* ==========================================================================
   Data Management & State Loading
   ========================================================================== */
function loadBookings() {
  try {
    const stored = localStorage.getItem('aman_law_consultations');
    if (stored) {
      bookings = JSON.parse(stored);
    } else {
      // Seed default mock bookings for demonstration purposes
      bookings = [...defaultMockBookings];
      localStorage.setItem('aman_law_consultations', JSON.stringify(bookings));
    }
  } catch(err) {
    bookings = [...defaultMockBookings];
  }
  
  // Sort by created date descending
  bookings.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  
  renderTable(bookings);
  updateMetrics();
}

/* ==========================================================================
   Table Rendering
   ========================================================================== */
function renderTable(dataList) {
  const tbody = document.getElementById('bookings-table-body');
  tbody.innerHTML = '';
  
  if (dataList.length === 0) {
    tbody.innerHTML = `
      <tr>
        <td colspan="6">
          <div class="empty-state">
            <div class="empty-state-icon">📂</div>
            <h3>No Consultations Found</h3>
            <p>No requests match the current search or filters.</p>
          </div>
        </td>
      </tr>
    `;
    return;
  }
  
  dataList.forEach(booking => {
    const row = document.createElement('tr');
    row.style.cursor = 'pointer';
    
    // Status Badge
    let statusClass = 'badge-pending';
    if (booking.status === 'Confirmed') statusClass = 'badge-confirmed';
    if (booking.status === 'Completed') statusClass = 'badge-completed';
    if (booking.status === 'Cancelled') statusClass = 'badge-cancelled';
    
    // Format date nicely
    const dateFormatted = new Date(booking.date).toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
    
    row.innerHTML = `
      <td onclick="openDetails('${booking.id}')" style="font-weight: 600; color: var(--accent);">${booking.id}</td>
      <td onclick="openDetails('${booking.id}')">
        <div style="font-weight: 500; color: var(--white);">${booking.name}</div>
        <div style="font-size: 11px; color: var(--text-muted);">${booking.email} | ${booking.phone}</div>
      </td>
      <td onclick="openDetails('${booking.id}')">${booking.category}</td>
      <td onclick="openDetails('${booking.id}')">
        <div>${dateFormatted}</div>
        <div style="font-size: 11px; color: var(--text-muted);">${booking.time.split(' ')[0] || booking.time}</div>
      </td>
      <td onclick="openDetails('${booking.id}')"><span class="badge ${statusClass}">${booking.status}</span></td>
      <td>
        <div class="action-btn-group">
          ${booking.status === 'Pending' ? `<button class="btn-action btn-confirm" onclick="event.stopPropagation(); changeStatus('${booking.id}', 'Confirmed')">Confirm</button>` : ''}
          ${booking.status === 'Confirmed' ? `<button class="btn-action btn-complete" onclick="event.stopPropagation(); changeStatus('${booking.id}', 'Completed')">Complete</button>` : ''}
          ${booking.status !== 'Completed' && booking.status !== 'Cancelled' ? `<button class="btn-action btn-cancel" onclick="event.stopPropagation(); changeStatus('${booking.id}', 'Cancelled')">Cancel</button>` : ''}
          <button class="btn-action btn-delete" onclick="event.stopPropagation(); deleteBooking('${booking.id}')">Delete</button>
        </div>
      </td>
    `;
    
    tbody.appendChild(row);
  });
}

/* ==========================================================================
   Metrics Management
   ========================================================================== */
function updateMetrics() {
  const totalEl = document.getElementById('metric-total');
  const pendingEl = document.getElementById('metric-pending');
  const confirmedEl = document.getElementById('metric-confirmed');
  const completedEl = document.getElementById('metric-completed');
  
  totalEl.textContent = bookings.length;
  pendingEl.textContent = bookings.filter(b => b.status === 'Pending').length;
  confirmedEl.textContent = bookings.filter(b => b.status === 'Confirmed').length;
  completedEl.textContent = bookings.filter(b => b.status === 'Completed').length;
}

/* ==========================================================================
   Filter & Search Handler
   ========================================================================== */
function initFilters() {
  const searchInput = document.getElementById('search-input');
  const categoryFilter = document.getElementById('filter-category');
  const statusFilter = document.getElementById('filter-status');
  const resetBtn = document.getElementById('reset-filters');
  
  const handleFilters = () => {
    const searchVal = searchInput.value.toLowerCase().trim();
    const catVal = categoryFilter.value;
    const statVal = statusFilter.value;
    
    const filtered = bookings.filter(booking => {
      const matchesSearch = booking.name.toLowerCase().includes(searchVal) ||
                            booking.email.toLowerCase().includes(searchVal) ||
                            booking.id.toLowerCase().includes(searchVal);
                            
      const matchesCategory = catVal === 'ALL' || booking.category === catVal;
      const matchesStatus = statVal === 'ALL' || booking.status === statVal;
      
      return matchesSearch && matchesCategory && matchesStatus;
    });
    
    renderTable(filtered);
  };
  
  searchInput.addEventListener('keyup', handleFilters);
  categoryFilter.addEventListener('change', handleFilters);
  statusFilter.addEventListener('change', handleFilters);
  
  resetBtn.addEventListener('click', () => {
    searchInput.value = '';
    categoryFilter.value = 'ALL';
    statusFilter.value = 'ALL';
    renderTable(bookings);
  });
}

/* ==========================================================================
   Actions: Update Status / Delete / Details Modal
   ========================================================================== */
window.changeStatus = function(id, newStatus) {
  const bookingIndex = bookings.findIndex(b => b.id === id);
  if (bookingIndex > -1) {
    bookings[bookingIndex].status = newStatus;
    localStorage.setItem('aman_law_consultations', JSON.stringify(bookings));
    loadBookings();
  }
};

window.deleteBooking = function(id) {
  if (confirm(`Are you sure you want to permanently delete booking reference: ${id}?`)) {
    bookings = bookings.filter(b => b.id !== id);
    localStorage.setItem('aman_law_consultations', JSON.stringify(bookings));
    loadBookings();
  }
};

window.openDetails = function(id) {
  const modal = document.getElementById('details-modal');
  const booking = bookings.find(b => b.id === id);
  if (!booking) return;
  
  document.getElementById('modal-client-name').textContent = booking.name;
  document.getElementById('modal-ref-id').textContent = booking.id;
  document.getElementById('modal-email').textContent = booking.email;
  document.getElementById('modal-phone').textContent = booking.phone;
  document.getElementById('modal-category').textContent = booking.category;
  
  const dateFormatted = new Date(booking.date).toLocaleDateString('en-US', {
    weekday: 'long',
    month: 'long',
    day: 'numeric',
    year: 'numeric'
  });
  document.getElementById('modal-appointment').textContent = `${dateFormatted} (${booking.time})`;
  document.getElementById('modal-details').textContent = booking.details || "No details provided.";
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
};

window.closeDetailsModal = function() {
  const modal = document.getElementById('details-modal');
  modal.classList.remove('active');
  document.body.style.overflow = '';
};
