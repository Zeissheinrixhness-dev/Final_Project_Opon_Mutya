/* DodzWORKZ Cloud Storage demo interactions. Data stays in this browser. */
(() => {
  const $ = (s, root = document) => root.querySelector(s);
  const $$ = (s, root = document) => [...root.querySelectorAll(s)];
  const read = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
  const write = (key, value) => localStorage.setItem(key, JSON.stringify(value));
  const toast = (message) => { const node = $('.toast'); if (!node) return; node.textContent = message; node.classList.add('show'); clearTimeout(window.toastTimer); window.toastTimer = setTimeout(() => node.classList.remove('show'), 2800); };
  const account = read('dw-account', null);
  $$('[data-user-name]').forEach(node => node.textContent = account?.name?.split(' ')[0] || 'Derrick');
  const menu = $('.menu-toggle');
  menu?.addEventListener('click', () => { const open = menu.getAttribute('aria-expanded') !== 'true'; menu.setAttribute('aria-expanded', String(open)); $('.nav')?.classList.toggle('nav-open', open); });
  $$('[data-signout]').forEach(button => button.addEventListener('click', () => { localStorage.removeItem('dw-account'); toast('You have signed out.'); setTimeout(() => location.href = 'index.html', 700); }));
  $$('[data-social]').forEach(button => button.addEventListener('click', () => toast(`${button.dataset.social} sign in is a demo preview.`)));
  $$('[data-show-password], .show-password').forEach(button => button.addEventListener('click', () => { const input = button.parentElement.querySelector('input'); if (input) { input.type = input.type === 'password' ? 'text' : 'password'; button.setAttribute('aria-label', input.type === 'password' ? 'Show password' : 'Hide password'); } }));

  $('#signup-form')?.addEventListener('submit', event => {
    event.preventDefault(); const form = event.currentTarget; const data = new FormData(form);
    if (data.get('password') !== data.get('passwordConfirm')) return toast('Your passwords do not match.');
    if (data.get('phone') !== data.get('phoneConfirm')) return toast('Your contact numbers do not match.');
    write('dw-account', { name: data.get('name'), email: data.get('email') }); toast('Account created. Welcome to DodzWORKZ!'); setTimeout(() => location.href = 'dashboard.html', 900);
  });
  $('#login-form')?.addEventListener('submit', event => { event.preventDefault(); const data = new FormData(event.currentTarget); write('dw-account', { name: account?.name || data.get('email').split('@')[0], email: data.get('email') }); toast('Welcome back. Opening your cloud…'); setTimeout(() => location.href = 'dashboard.html', 800); });
  $('[data-contact-form]')?.addEventListener('submit', event => { event.preventDefault(); event.currentTarget.reset(); toast('Thanks. Your message is ready for the support team.'); });

  const demoFiles = [
    { name: 'Project proposal.pdf', type: 'document', date: '2026-12-12', size: '2.4 MB', icon: '▧' },
    { name: 'Product photography.jpg', type: 'image', date: '2026-12-10', size: '8.1 MB', icon: '▧' },
    { name: 'Everything is gonna be alright.mp3', type: 'audio', date: '2026-12-08', size: '5.6 MB', icon: '♫' },
    { name: 'Quarterly review.docx', type: 'document', date: '2026-12-06', size: '840 KB', icon: '▤' },
    { name: 'Demo walkthrough.mp4', type: 'video', date: '2026-12-04', size: '128 MB', icon: '▶' },
    { name: 'Cloud architecture.png', type: 'image', date: '2026-12-02', size: '3.2 MB', icon: '▧' },
    { name: 'Meeting notes.txt', type: 'document', date: '2026-11-29', size: '18 KB', icon: '▤' },
    { name: 'Brand guidelines.pdf', type: 'document', date: '2026-11-25', size: '4.8 MB', icon: '▧' }
  ];
  const files = read('dw-files', demoFiles); let filter = 'all', query = '', page = 1, sortKey = 'date', sortDir = -1;
  const renderFiles = () => {
    const body = $('#files-table-body'); if (!body) return;
    const rows = files.filter(f => (filter === 'all' || f.type === filter) && f.name.toLowerCase().includes(query)).sort((a,b) => String(a[sortKey]).localeCompare(String(b[sortKey])) * sortDir);
    const pages = Math.max(1, Math.ceil(rows.length / 8)); page = Math.min(page, pages); const shown = rows.slice((page-1)*8,page*8);
    body.innerHTML = shown.length ? shown.map((f,i) => `<tr><td><span class="file-icon">${f.icon || '▤'}</span> ${escapeHtml(f.name)}</td><td>${escapeHtml(f.type)}</td><td>${escapeHtml(f.date)}</td><td>${escapeHtml(f.size)}</td><td><span class="status-pill">Synced</span></td><td><button class="row-menu" data-preview="${(page-1)*8+i}" aria-label="Preview ${escapeHtml(f.name)}">•••</button></td></tr>`).join('') : '<tr><td colspan="6">No files match this search.</td></tr>';
    $('#file-total')?.replaceChildren(document.createTextNode(String(rows.length))); $('#file-range')?.replaceChildren(document.createTextNode(String(shown.length))); $('#file-page-label')?.replaceChildren(document.createTextNode(`Showing ${rows.length ? (page-1)*8+1 : 0}–${Math.min(page*8,rows.length)} of ${rows.length}`));
    $$('[data-preview]', body).forEach(button => button.addEventListener('click', () => { const file = shown[Number(button.dataset.preview) - (page-1)*8] || shown[Number(button.dataset.preview)]; const dialog = $('#preview-dialog'); if (dialog && file) { $('.dialog-body', dialog).innerHTML = `<p class="eyebrow">FILE PREVIEW</p><h2>${escapeHtml(file.name)}</h2><p>${escapeHtml(file.type)} · ${escapeHtml(file.size)} · Synced to your cloud drive</p>`; dialog.showModal(); } }));
  };
  function escapeHtml(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
  $$('[data-file-filter]').forEach(button => button.addEventListener('click', () => { filter = button.dataset.fileFilter; page=1; $$('.file-tab').forEach(x => x.classList.toggle('active', x === button)); renderFiles(); }));
  $('#file-search')?.addEventListener('input', event => { query = event.target.value.toLowerCase(); page=1; renderFiles(); });
  $$('[data-sort]').forEach(button => button.addEventListener('click', () => { if (sortKey === button.dataset.sort) sortDir *= -1; else { sortKey = button.dataset.sort; sortDir = 1; } renderFiles(); }));
  $('[data-page-prev]')?.addEventListener('click', () => { page=Math.max(1,page-1); renderFiles(); }); $('[data-page-next]')?.addEventListener('click', () => { page++; renderFiles(); });
  $$('[data-upload-files]').forEach(input => input.addEventListener('change', () => { const additions = [...input.files].map(f => ({ name:f.name, type:f.type.startsWith('image/')?'image':f.type.startsWith('audio/')?'audio':f.type.startsWith('video/')?'video':'document', date:new Date().toISOString().slice(0,10), size:f.size > 1e6 ? `${(f.size/1e6).toFixed(1)} MB` : `${Math.ceil(f.size/1024)} KB`, icon:f.type.startsWith('image/')?'▧':f.type.startsWith('audio/')?'♫':f.type.startsWith('video/')?'▶':'▤' })); files.unshift(...additions); write('dw-files',files); renderFiles(); toast(`${additions.length} file${additions.length===1?'':'s'} added to this browser preview.`); input.value=''; }));
  renderFiles();

  const audio = $('#cloud-audio'); $('[data-player-play]')?.addEventListener('click', () => audio?.paused ? audio.play() : audio?.pause()); $('[data-player-volume]')?.addEventListener('click', () => { if (audio) audio.muted = !audio.muted; toast(audio?.muted ? 'Player muted.' : 'Player volume restored.'); }); $$('[data-player-next],[data-player-prev]').forEach(button => button.addEventListener('click', () => toast('Only one sample track is loaded in this preview.')));
  $$('[data-action="close-dialog"]').forEach(button => button.addEventListener('click', () => button.closest('dialog')?.close()));
  $('#client-search')?.addEventListener('input', event => { const term=event.target.value.toLowerCase(); $$('#clients-table-body tr').forEach(row => row.hidden = !row.textContent.toLowerCase().includes(term)); });
  $$('[data-admin-save]').forEach(button => button.addEventListener('click', () => { const values = $$('[data-setting]').map(input => [input.name || input.id, input.type === 'checkbox' ? input.checked : input.value]); write('dw-admin-settings', values); toast('Workspace settings saved on this device.'); }));
  const planPrices = { normal:[50,100], pro:[150,290], premium:[300,550], gold:[600,1190], package:[1050,2360], upgrade:[500,500] };
  let yearly = false, cart = read('dw-cart', []);
  const updateCart = () => { $$('.cart-count').forEach(n=>n.textContent=cart.reduce((sum,item)=>sum+item.qty,0)); const items=$('#summary-items'); if(items) items.innerHTML=cart.length?cart.map(item=>`<div class="summary-line"><span>${escapeHtml(item.name)} × ${item.qty}</span><strong>₱${(item.price*item.qty).toLocaleString()}</strong></div>`).join(''):'<p>Your cart is empty. Add a plan above to get started.</p>'; const total=cart.reduce((sum,item)=>sum+item.price*item.qty,0); $('#summary-subtotal')?.replaceChildren(document.createTextNode(`₱${total.toLocaleString()}`)); $('#summary-total')?.replaceChildren(document.createTextNode(`₱${Math.round(total*.95).toLocaleString()}`)); write('dw-cart',cart); };
  const updatePrices = () => { $$('[data-price]').forEach(node=>{ const prices=planPrices[node.dataset.price]; if(prices) node.textContent=`₱${prices[yearly?1:0].toLocaleString()}`; }); $$('.plan-price span').forEach(span=>span.textContent=yearly?'/ year':'/ month'); };
  $$('[data-cycle]').forEach(button=>button.addEventListener('click',()=>{yearly=button.dataset.cycle==='yearly';$$('[data-cycle]').forEach(b=>b.classList.toggle('active',b===button));updatePrices();}));
  $$('[data-add-plan]').forEach(button=>button.addEventListener('click',()=>{const key=button.dataset.addPlan;const names={normal:'NORMAL · 128 GB',pro:'PRO · 256 GB',premium:'PREMIUM · 512 GB',gold:'GOLD · 1 TB',package:'PACKAGE · 2 TB',upgrade:`Extra storage · ${$('#upgrade-size')?.value||128} GB`};const price=key==='upgrade'?500:planPrices[key]?.[yearly?1:0];if(!price)return;const name=names[key];const existing=cart.find(item=>item.key===key);if(existing){existing.qty++;existing.price=price}else cart.push({key,name,qty:1,price});updateCart();toast(`${name} added to your cart.`);}));
  $('[data-action="cart"]')?.addEventListener('click',()=>{const dialog=$('#cart-dialog');if(!dialog)return;$('.dialog-body',dialog).innerHTML=`<p class="eyebrow">YOUR CLOUD PLAN</p><h2>Cart summary</h2>${cart.length?cart.map(item=>`<p>${escapeHtml(item.name)} × ${item.qty} <strong>₱${(item.price*item.qty).toLocaleString()}</strong></p>`).join(''):'<p>Your cart is empty. Choose a storage plan to continue.</p>'}<p class="summary-total">Total today: ₱${Math.round(cart.reduce((sum,item)=>sum+item.price*item.qty,0)*.95).toLocaleString()}</p><a class="button button-dark" href="billing.html#checkout">Continue to billing ↗</a>`;dialog.showModal();});
  $('#checkout-form')?.addEventListener('submit',event=>{event.preventDefault();if(!cart.length)return toast('Add a storage plan to your cart first.');event.currentTarget.reset();cart=[];updateCart();toast('Demo order confirmed. No payment was processed.');});
  $('#recent-files-body')?.replaceChildren(...files.slice(0,5).map(file=>{const row=document.createElement('tr');row.innerHTML=`<td>${escapeHtml(file.name)}</td><td>${escapeHtml(file.type)}</td><td>${escapeHtml(file.date)}</td><td>${escapeHtml(file.size)}</td><td><span class="status-pill">Synced</span></td><td></td>`;return row;}));
  const stockDefaults=[['NORMAL','128 GB','₱50','₱100',842],['PRO','256 GB','₱150','₱290',524],['PREMIUM','512 GB','₱300','₱550',318],['GOLD','1 TB','₱600','₱1,190',96],['PACKAGE','2 TB','₱1,050','₱2,360',52]];
  const renderStock=()=>{const body=$('#plan-stock-body');if(!body)return;const stock=read('dw-stock',stockDefaults);body.innerHTML=stock.map(row=>`<tr>${row.slice(0,4).map(value=>`<td>${escapeHtml(value)}</td>`).join('')}<td><input class="stock-input" type="number" min="0" value="${Number(row[4])}" aria-label="${escapeHtml(row[0])} available seats"></td><td><span class="status-pill">Available</span></td></tr>`).join('');};
  renderStock();$('[data-action="add-plan-row"]')?.addEventListener('click',()=>{const stock=read('dw-stock',stockDefaults);stock.push(['CUSTOM','Custom','₱500','₱500',0]);write('dw-stock',stock);renderStock();toast('Custom plan row added.');});
  $$('[data-admin-save]').forEach(button=>button.addEventListener('click',()=>{const stock=$$('#plan-stock-body tr').map(row=>[...row.cells].slice(0,4).map(cell=>cell.textContent.trim()).concat([Number($('input',row)?.value||0)]));write('dw-stock',stock.length?stock:stockDefaults);write('dw-admin-settings',$$('.setting-row input').map(input=>[input.previousElementSibling?.textContent,input.checked]));toast('Workspace stock and settings saved on this device.');}));
  $$('[data-cycle]').length && updatePrices();updateCart();
  $('#newsletter-form')?.addEventListener('submit', event => { event.preventDefault(); event.currentTarget.reset(); toast('You’re on the updates list.'); });
})();
