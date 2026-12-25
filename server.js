require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const helmet = require('helmet');
const cors = require('cors');
const rateLimit = require('express-rate-limit');
const path = require('path');
const { Resend } = require('resend');

const app = express();
app.set('trust proxy', 1);
app.disable('x-powered-by');
app.use(helmet({ contentSecurityPolicy: false }));
app.use(cors({ origin: process.env.CLIENT_ORIGIN ? process.env.CLIENT_ORIGIN.split(',').map(x => x.trim()) : true }));
app.use(express.json({ limit: '1mb' }));
app.use('/api/', rateLimit({ windowMs: 15 * 60 * 1000, limit: 180, standardHeaders: 'draft-7', legacyHeaders: false }));

const productSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 120 },
  category: { type: String, default: 'Aluminium & Glass' },
  description: { type: String, required: true, maxlength: 1200 },
  image: { type: String, default: '' }, featured: { type: Boolean, default: false }, active: { type: Boolean, default: true }
}, { timestamps: true });
const enquirySchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true, maxlength: 100 }, mobile: { type: String, required: true, trim: true, maxlength: 20 },
  email: { type: String, trim: true, lowercase: true, maxlength: 150 }, product: { type: String, required: true, maxlength: 100 },
  city: { type: String, required: true, maxlength: 100 }, message: { type: String, maxlength: 2000 },
  status: { type: String, enum: ['New', 'Pending', 'Contacted', 'Converted', 'Closed'], default: 'New' }
}, { timestamps: true });
const adminSchema = new mongoose.Schema({ name: String, email: { type: String, unique: true, lowercase: true }, passwordHash: String }, { timestamps: true });
const Product = mongoose.model('Product', productSchema);
const Enquiry = mongoose.model('Enquiry', enquirySchema);
const Admin = mongoose.model('Admin', adminSchema);
let dbPromise;
let adminSeedPromise;
async function ensureDatabase(req, res, next) {
  try { if (mongoose.connection.readyState !== 1) { if (!process.env.MONGODB_URI) throw new Error('MONGODB_URI is not configured'); if (!dbPromise) dbPromise = mongoose.connect(process.env.MONGODB_URI).catch(err => { dbPromise = null; throw err; }); await dbPromise; }
    if (process.env.ADMIN_EMAIL && process.env.ADMIN_PASSWORD && !adminSeedPromise) { adminSeedPromise = (async () => { const email = process.env.ADMIN_EMAIL.toLowerCase(); const exists = await Admin.findOne({ email }); if (!exists) await Admin.create({ name: process.env.ADMIN_NAME || 'GSM Admin', email, passwordHash: await bcrypt.hash(process.env.ADMIN_PASSWORD, 12) }); })().catch(err => { adminSeedPromise = null; throw err; }); }
    if (adminSeedPromise) await adminSeedPromise; next(); }
  catch (err) { console.error('Database connection failed:', err.message); res.status(503).json({ message: 'The service is temporarily unavailable. Please try again shortly.' }); }
}
app.use('/api', ensureDatabase);
const cleanText = (v, max = 1000) => String(v || '').trim().slice(0, max);
function auth(req, res, next) {
  const header = req.headers.authorization || ''; const token = header.startsWith('Bearer ') ? header.slice(7) : '';
  try { req.admin = jwt.verify(token, process.env.JWT_SECRET); next(); }
  catch { res.status(401).json({ message: 'Please log in to continue.' }); }
}
async function sendEnquiryEmail(enquiry) {
  if (!process.env.RESEND_API_KEY || !process.env.ENQUIRY_TO_EMAIL || !process.env.RESEND_FROM_EMAIL) {
    console.warn('Email notification skipped: configure RESEND_API_KEY, RESEND_FROM_EMAIL and ENQUIRY_TO_EMAIL.'); return;
  }
  const resend = new Resend(process.env.RESEND_API_KEY);
  const safe = v => String(v || 'Not provided').replace(/[<>]/g, '');
  const { error } = await resend.emails.send({
    from: process.env.RESEND_FROM_EMAIL, to: [process.env.ENQUIRY_TO_EMAIL],
    replyTo: enquiry.email || undefined,
    subject: `New website enquiry: ${safe(enquiry.product)}`,
    text: `A new enquiry was submitted on the GSM Corporation website.\n\nName: ${safe(enquiry.name)}\nMobile: ${safe(enquiry.mobile)}\nEmail: ${safe(enquiry.email)}\nProduct/service: ${safe(enquiry.product)}\nCity: ${safe(enquiry.city)}\nMessage: ${safe(enquiry.message)}\n\nEnquiry ID: ${enquiry._id}`
  });
  if (error) throw new Error(error.message || 'Resend email failed');
}

app.get('/sitemap.xml', (req, res) => { const base = (process.env.SITE_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, ''); res.type('application/xml').send(`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${['','about','products','services','gallery','faq','contact'].map(p => `<url><loc>${base}/${p}</loc><changefreq>monthly</changefreq></url>`).join('')}</urlset>`); });
app.get('/robots.txt', (req, res) => { const base = (process.env.SITE_URL || `${req.protocol}://${req.get('host')}`).replace(/\/$/, ''); res.type('text/plain').send(`User-agent: *\nAllow: /\nDisallow: /admin\nSitemap: ${base}/sitemap.xml`); });
app.get('/api/health', (req, res) => res.json({ status: 'ok', database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected' }));
app.get('/api/products', async (req, res) => { try { res.json(await Product.find({ active: true }).sort({ featured: -1, createdAt: -1 }).lean()); } catch { res.status(500).json({ message: 'Could not load products.' }); } });
app.post('/api/enquiries', rateLimit({ windowMs: 60 * 60 * 1000, limit: 8, message: { message: 'Too many enquiries. Please try again later.' } }), async (req, res) => {
  try {
    const name = cleanText(req.body.name, 100), mobile = cleanText(req.body.mobile, 20), email = cleanText(req.body.email, 150), product = cleanText(req.body.product, 100), city = cleanText(req.body.city, 100), message = cleanText(req.body.message, 2000);
    if (!name || !/^[-+()\d\s]{8,20}$/.test(mobile) || !product || !city) return res.status(400).json({ message: 'Please provide a valid name, mobile number, product and city.' });
    if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ message: 'Please enter a valid email address.' });
    const enquiry = await Enquiry.create({ name, mobile, email, product, city, message });
    // Save the lead first; email delivery is asynchronous and cannot discard the enquiry.
    sendEnquiryEmail(enquiry).catch(err => console.error('Email notification failed:', err.message));
    res.status(201).json({ message: 'Thank you. Your enquiry has been submitted successfully.', id: enquiry._id });
  } catch { res.status(500).json({ message: 'Unable to submit your enquiry. Please call us directly.' }); }
});
app.post('/api/admin/login', async (req, res) => {
  try { const email = cleanText(req.body.email, 150).toLowerCase(), password = String(req.body.password || ''); const admin = await Admin.findOne({ email });
    if (!admin || !(await bcrypt.compare(password, admin.passwordHash))) return res.status(401).json({ message: 'Incorrect email or password.' });
    const token = jwt.sign({ id: admin._id, email: admin.email, name: admin.name }, process.env.JWT_SECRET, { expiresIn: '8h' }); res.json({ token, admin: { name: admin.name, email: admin.email } });
  } catch { res.status(500).json({ message: 'Login is temporarily unavailable.' }); }
});
app.get('/api/admin/summary', auth, async (req, res) => { try { const [total, fresh, contacted, converted, products] = await Promise.all([Enquiry.countDocuments(), Enquiry.countDocuments({ status: 'New' }), Enquiry.countDocuments({ status: 'Contacted' }), Enquiry.countDocuments({ status: 'Converted' }), Product.countDocuments({ active: true })]); res.json({ total, fresh, contacted, converted, products }); } catch { res.status(500).json({ message: 'Could not load dashboard.' }); } });
app.get('/api/admin/enquiries', auth, async (req, res) => { try { const filter = req.query.status && req.query.status !== 'All' ? { status: req.query.status } : {}; res.json(await Enquiry.find(filter).sort({ createdAt: -1 }).limit(500).lean()); } catch { res.status(500).json({ message: 'Could not load enquiries.' }); } });
app.patch('/api/admin/enquiries/:id', auth, async (req, res) => { try { const allowed = ['New', 'Pending', 'Contacted', 'Converted', 'Closed']; if (!allowed.includes(req.body.status)) return res.status(400).json({ message: 'Invalid status.' }); const row = await Enquiry.findByIdAndUpdate(req.params.id, { status: req.body.status }, { new: true }); if (!row) return res.status(404).json({ message: 'Enquiry not found.' }); res.json(row); } catch { res.status(400).json({ message: 'Could not update enquiry.' }); } });
app.get('/api/admin/products', auth, async (req, res) => { try { res.json(await Product.find().sort({ createdAt: -1 }).lean()); } catch { res.status(500).json({ message: 'Could not load products.' }); } });
app.post('/api/admin/products', auth, async (req, res) => { try { const name = cleanText(req.body.name, 120), description = cleanText(req.body.description, 1200); if (!name || !description) return res.status(400).json({ message: 'Product name and description are required.' }); const p = await Product.create({ name, description, category: cleanText(req.body.category, 100), image: cleanText(req.body.image, 1000), featured: Boolean(req.body.featured) }); res.status(201).json(p); } catch { res.status(400).json({ message: 'Could not create product.' }); } });
app.put('/api/admin/products/:id', auth, async (req, res) => { try { const update = { name: cleanText(req.body.name, 120), description: cleanText(req.body.description, 1200), category: cleanText(req.body.category, 100), image: cleanText(req.body.image, 1000), featured: Boolean(req.body.featured), active: req.body.active !== false }; const p = await Product.findByIdAndUpdate(req.params.id, update, { new: true, runValidators: true }); if (!p) return res.status(404).json({ message: 'Product not found.' }); res.json(p); } catch { res.status(400).json({ message: 'Could not update product.' }); } });
app.delete('/api/admin/products/:id', auth, async (req, res) => { try { const p = await Product.findByIdAndUpdate(req.params.id, { active: false }, { new: true }); if (!p) return res.status(404).json({ message: 'Product not found.' }); res.json({ message: 'Product removed.' }); } catch { res.status(400).json({ message: 'Could not remove product.' }); } });

const dist = path.join(__dirname, 'dist');
app.use(express.static(dist));
app.get('/admin', (req, res) => res.sendFile(path.join(__dirname, 'public', 'admin.html')));
app.get('*', (req, res) => res.sendFile(path.join(dist, 'index.html')));

if (require.main === module && !process.env.VERCEL) {
  (async () => {
    for (const key of ['MONGODB_URI', 'JWT_SECRET', 'ADMIN_EMAIL', 'ADMIN_PASSWORD']) if (!process.env[key]) throw new Error(`Missing required environment variable: ${key}`);
    await mongoose.connect(process.env.MONGODB_URI);
    const email = process.env.ADMIN_EMAIL.toLowerCase(); const exists = await Admin.findOne({ email });
    if (!exists) await Admin.create({ name: process.env.ADMIN_NAME || 'GSM Admin', email, passwordHash: await bcrypt.hash(process.env.ADMIN_PASSWORD, 12) });
    const port = Number(process.env.PORT || 5000); app.listen(port, '0.0.0.0', () => console.log(`GSM Corporation website running on port ${port}`));
  })().catch(err => { console.error('Startup error:', err.message); process.exit(1); });
}
module.exports = app;
