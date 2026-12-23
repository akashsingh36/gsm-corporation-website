const menuButton = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
menuButton?.addEventListener('click', () => { const open = nav.classList.toggle('open'); menuButton.setAttribute('aria-expanded', String(open)); });
nav?.querySelectorAll('a').forEach(a => a.addEventListener('click', () => { nav.classList.remove('open'); menuButton?.setAttribute('aria-expanded', 'false'); }));
document.getElementById('year').textContent = new Date().getFullYear();

document.querySelectorAll('[data-product]').forEach(link => link.addEventListener('click', () => {
  const select = document.querySelector('select[name="product"]');
  if (select) select.value = link.dataset.product;
}));

// Load admin-managed products when the API is available; the four designed cards remain as a fallback.
async function loadProducts() {
  try {
    const response = await fetch('/api/products');
    if (!response.ok) return;
    const products = await response.json();
    if (!products.length) return;
    const grid = document.getElementById('productGrid');
    grid.innerHTML = products.map((p, i) => `<article class="product-card"><div class="product-photo" style="background-image:url('${escapeAttribute(p.image || '')}')"><span>${String(i + 1).padStart(2, '0')} / ${(p.category || 'PRODUCT').toUpperCase()}</span></div><div class="product-info"><h3>${escapeHtml(p.name)}</h3><p>${escapeHtml(p.description)}</p><a href="#enquiry" data-product="${escapeAttribute(p.name)}">Enquire about this <span>↗</span></a></div></article>`).join('');
    grid.querySelectorAll('[data-product]').forEach(link => link.addEventListener('click', () => { const s = document.querySelector('select[name="product"]'); if (s) { const option = [...s.options].find(o => o.value === link.dataset.product); if (!option) s.add(new Option(link.dataset.product, link.dataset.product)); s.value = link.dataset.product; } }));
  } catch { /* API unavailable: show the built-in product cards. */ }
}
function escapeHtml(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function escapeAttribute(value) { return escapeHtml(value).replace(/`/g, '&#96;'); }
loadProducts();

const form = document.getElementById('enquiryForm');
form?.addEventListener('submit', async event => {
  event.preventDefault();
  const button = form.querySelector('button[type="submit"]');
  const status = document.getElementById('formMessage');
  const payload = Object.fromEntries(new FormData(form).entries());
  button.disabled = true; button.textContent = 'Submitting…'; status.className = 'form-message'; status.textContent = '';
  try {
    const response = await fetch('/api/enquiries', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(payload) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || 'Could not submit your enquiry.');
    status.className = 'form-message success'; status.textContent = result.message; form.reset();
  } catch (error) {
    status.className = 'form-message error'; status.textContent = error.message || 'Something went wrong. Please call us.';
  } finally { button.disabled = false; button.innerHTML = 'Submit Enquiry <span>↗</span>'; }
});
