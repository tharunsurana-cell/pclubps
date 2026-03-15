Tharun Study Room - Booking System
A lightweight, browser-based management system for a two-story study center. This application allows administrators or students to book specific tables across multiple rooms, track availability in real-time, and maintain a digital booking register.

🚀 Features
Interactive Floor Plan: Visual representation of the Ground Floor (3 tables per room) and First Floor (4 tables per room).

Real-Time Status: Tables change color based on availability (Black for available, Red for booked).

Dynamic Search: Filter availability by date and specific time slots (2-hour windows).

Automatic Cleanup: The system automatically purges expired bookings from previous days to keep the local storage clean.

Master Register: A comprehensive table at the bottom of the page that lists all active bookings across the system.

Persistent Storage: Uses localStorage to save data, ensuring bookings remain even after refreshing the page.

🛠️ Technical Stack
HTML5: Semantic structure for the booking interface.

CSS3: Custom styling with a warm, professional color palette and responsive flexbox layouts.

JavaScript (Vanilla): Core logic for CRUD operations on bookings, DOM manipulation, and date management.

📂 File Structure
index.html: The main entry point containing the UI layout.

a.css: Stylesheet defining the aesthetics, including the room grids and hover effects.

a.js: The "brain" of the app handling booking logic, storage keys, and UI updates.

📖 How to Use
Search: Enter the student's name and select the desired date and time slot. Click Search.

View Availability: The floor plan will appear. The Notice Board will show a summary of occupied vs. available seats for that specific slot.

Book a Table: Click on any Black square. Confirm the prompt to reserve the seat.

Cancel a Booking: Click on any Red square. Confirm the prompt to remove the reservation.

Identify Bookings: Hover over a Red square to see the name of the student who reserved it.

Review Register: Scroll to the bottom to see the Master Booking Register, which displays every reservation stored in the system.

⚙️ Configuration
The room counts are easily adjustable in a.js:

JavaScript
const groundroomstotal = 5; // Total rooms on Ground Floor
const firstroomstotal = 5;  // Total rooms on First Floor
📝 Future Enhancements
[ ] User authentication for admins.

[ ] Export booking register to CSV/PDF.

[ ] Mobile-responsive table grid adjustments.
