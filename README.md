# GSM Corporation Website

A responsive business website for GSM Corporation with:
- Public company website, product/service sections, contact details and enquiry form
- Express + MongoDB backend
- Enquiry storage and optional email notifications
- Password-protected admin login
- Admin dashboard for enquiry status and product management

## Requirements
- Node.js 20+
- MongoDB Atlas database (or another MongoDB instance)

## Run locally
1. Extract the project and open this folder in VS Code.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Copy `.env.example` to `.env` and fill in:
   - `MONGODB_URI`
   - `JWT_SECRET` (use a long random secret)
   - `ADMIN_EMAIL`
   - `ADMIN_PASSWORD` (strong unique password)
4. Start the server:
   ```bash
   npm start
   ```
5. Open `http://localhost:5000` for the website.
6. Open `http://localhost:5000/admin` for the admin dashboard.

The first server start creates the admin account from `ADMIN_NAME`, `ADMIN_EMAIL` and `ADMIN_PASSWORD` if it does not already exist. Changing the environment password later does not reset an existing account's password.

## Optional email notifications
Configure `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `ENQUIRY_TO_EMAIL` and `MAIL_FROM`. Without SMTP configuration, enquiries are still stored in MongoDB and visible in the admin dashboard; only email notifications are disabled.

## Deploy to AWS EC2
1. Create an Ubuntu EC2 instance and restrict inbound SSH to your own IP. Allow HTTP/HTTPS (80/443) for the website.
2. Install Node.js 20+, Git and Nginx.
3. Copy this project to the instance, create `.env` securely, and run `npm install --omit=dev`.
4. Run the app with a process manager such as PM2, listening on port 5000.
5. Configure Nginx as a reverse proxy from your domain to `http://127.0.0.1:5000`.
6. Point the GoDaddy DNS A record to the EC2 Elastic IP and configure HTTPS with Certbot/Let's Encrypt.
7. Keep `.env`, database credentials and private keys out of GitHub. Never share an unrestricted AWS private key.

## Before going live — client content checklist
- Confirm the exact company experience claim (the provided chat says 26 years; confirm whether to display “Since 2000” or “26+ years”).
- Confirm official address and business hours.
- Verify GSTIN, phone numbers and email address.
- Replace illustrative stock photos with actual GSM Corporation products and completed projects; confirm permission to use every image.
- Confirm the full product list, product specifications and service coverage.
- Add a privacy policy and consent wording suitable for the company's customer-data practices.
- Test enquiry submission, email delivery, admin login and mobile layouts.

## Notes
- The public site is designed with illustrative sample imagery and editable sample copy. Do not publish as final until the company verifies all details and replaces sample gallery images.
- Product images can be supplied as publicly accessible HTTPS image URLs in the admin panel. For a production image upload workflow, connect a managed storage service such as Cloudinary or S3.
- The admin area is protected by JWT authentication. Use HTTPS in production and keep the admin credentials private.
