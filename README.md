# GSM Corporation Website

Responsive seven-page business website for GSM Corporation with smooth Framer Motion transitions, scroll reveals, responsive navigation, product/gallery interactions, Express + MongoDB enquiry API, and protected admin area.

## Requirements
- Node.js 20+
- MongoDB Atlas (or another MongoDB instance)

## Run locally
1. Extract the project and open `GSM_Corporation_Updated` in VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and fill in the required environment values.
4. Run `npm run build`.
5. Run `npm start`.
6. Open `http://localhost:5000`.
7. Admin: `http://localhost:5000/admin`.

## Pages
- Home `/`
- About `/about`
- Products `/products`
- Services `/services`
- Gallery `/gallery`
- FAQs `/faq`
- Contact `/contact`

## Motion and accessibility
The site uses Framer Motion for page transitions and scroll reveals, plus CSS transitions for navigation, cards, buttons and form controls. Reduced-motion preferences are respected. Keep animations subtle to preserve readability and performance.

## Security
- Keep `.env` out of GitHub.
- Use a long, unique `JWT_SECRET` and a strong admin password.
- Rotate any credentials previously shared in screenshots or chat.
- Use HTTPS in production.

## Before publishing
Confirm company details, replace illustrative gallery imagery with approved GSM project photos, and test enquiry submission, admin login, mobile layouts and email delivery.
