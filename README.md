# Worlds of Wonder - Universal Water Resort Booking System

A beautiful, modern, and fully responsive ticket booking system for water resorts built with Bootstrap 5. Features stunning animations, high-quality images, and a universal design that works for any water resort.

## 🌟 Features

- 🎨 **Modern Bootstrap 5 Design** - Fully responsive and mobile-first
- 📱 **Universal Responsive Design** - Works perfectly on all devices (mobile, tablet, desktop)
- 🎬 **Smooth Animations** - CSS animations and transitions throughout
- 🖼️ **High-Quality Images** - Beautiful water park images from Unsplash
- 🎫 **Universal Booking System** - Works for any water resort
- 💰 **Real-Time Price Calculation** - Animated price updates
- ✅ **Form Validation** - Comprehensive client-side validation
- 📧 **Booking Confirmation** - Beautiful confirmation page
- 🎯 **User-Friendly Interface** - Intuitive and easy to use
- ⚡ **Fast Performance** - Optimized for speed

## 📁 File Structure

```
WOW/
├── index.html          # Home page with hero, features, gallery, pricing
├── booking.html         # Dedicated universal booking page
├── confirmation.html   # Booking confirmation page
├── styles.css           # Custom CSS with animations
├── script.js            # JavaScript for interactivity
└── README.md           # This file
```

## 🚀 Getting Started

1. **Open the project**: Simply open `index.html` in a web browser
2. **Navigate**: Use the navigation menu to explore different sections
3. **Book Tickets**: Click "Book Now" to go to the booking page
4. **Fill Form**: Complete the booking form with your details
5. **Confirm**: Review and confirm your booking

## 🎨 Pages Overview

### Home Page (`index.html`)
- **Hero Section**: Stunning full-screen hero with wave animations
- **Attractions**: Feature cards showcasing water park attractions
- **Gallery**: Image gallery with hover effects
- **Pricing**: Ticket pricing cards with animations
- **About**: Information about the water resort
- **Contact**: Contact information cards

### Booking Page (`booking.html`)
- **Universal Booking Form**: Works for any water resort
- **Personal Information**: Name, email, phone fields
- **Visit Details**: Date and time selection
- **Ticket Selection**: Adult, Child, Senior tickets with quantity controls
- **Add-ons**: Optional extras (Locker, Towel, Fast Pass, Meal)
- **Payment Summary**: Real-time price calculation with animations

### Confirmation Page (`confirmation.html`)
- **Success Message**: Animated confirmation
- **Booking Details**: Complete booking summary
- **Action Buttons**: Book another or return home

## 💻 Technologies Used

- **Bootstrap 5.3.2** - Responsive framework
- **Bootstrap Icons** - Icon library
- **Google Fonts (Poppins)** - Typography
- **Vanilla JavaScript** - No dependencies
- **CSS3 Animations** - Smooth transitions and effects
- **Unsplash Images** - High-quality water park photos

## 🎯 Key Features Breakdown

### Responsive Design
- **Mobile First**: Optimized for mobile devices
- **Bootstrap Grid**: Responsive layout system
- **Flexible Images**: Images adapt to screen size
- **Touch Friendly**: Large buttons and touch targets

### Animations
- **Fade In**: Smooth page load animations
- **Slide Up**: Content appears on scroll
- **Scale In**: Success icons and buttons
- **Pulse**: Call-to-action buttons
- **Hover Effects**: Interactive card animations
- **Wave Animation**: Hero section background waves

### Booking System
- **Ticket Types**: Adult ($45), Child ($30), Senior ($35)
- **Add-ons**: Locker ($5), Towel ($3), Fast Pass ($15), Meal ($12)
- **Real-time Calculation**: Instant price updates
- **Form Validation**: Email, phone, required fields
- **Date Picker**: Minimum date set to today

## 🎨 Customization

### Colors
Edit CSS variables in `styles.css`:
```css
:root {
    --primary-color: #0d6efd;
    --primary-dark: #0a58ca;
    --success-color: #198754;
    /* ... */
}
```

### Ticket Prices
Modify in `script.js`:
```javascript
const ticketPrices = {
    adult: 45,
    child: 30,
    senior: 35
};
```

### Add-ons
Edit in `booking.html` and update prices in `script.js`

## 📱 Browser Compatibility

- ✅ Chrome (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Edge (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

## 🔧 Customization Guide

### Change Resort Name
1. Search and replace "Worlds of Wonder" in all HTML files
2. Update logo/branding in navigation

### Update Images
Replace Unsplash URLs in HTML files with your own images:
```html
<img src="your-image-url.jpg" alt="Description">
```

### Modify Colors
Update Bootstrap theme colors or CSS variables in `styles.css`

### Add More Ticket Types
1. Add new ticket card in `booking.html`
2. Add price to `ticketPrices` in `script.js`
3. Update quantity input IDs

## 📝 Notes

- **Front-end Only**: No backend integration included
- **Session Storage**: Booking data stored temporarily in browser
- **Images**: Uses Unsplash placeholder images (replace with your own)
- **Production Ready**: Can be integrated with any backend API

## 🎉 Features Highlights

1. **Universal Design**: Works for any water resort
2. **Bootstrap 5**: Latest responsive framework
3. **Smooth Animations**: Professional CSS animations
4. **High-Quality Images**: Beautiful water park photos
5. **Fully Responsive**: Perfect on all devices
6. **User-Friendly**: Intuitive interface
7. **Fast Loading**: Optimized performance
8. **Accessible**: Semantic HTML and ARIA labels

## 📞 Support

For questions or customization help, refer to the code comments or Bootstrap documentation.

---

**Built with ❤️ using Bootstrap 5**
