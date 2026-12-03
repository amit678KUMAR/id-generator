// Identity Studio - live ID card generator
const $ = (id) => document.getElementById(id);
const fields = ['cardType','fullName','personId','department','organization','bloodGroup','phone','email','validFrom','validUntil'];
let currentSide = 'front';
let uploadedPhoto = '';
let qrCode = null;

function value(id, fallback = '') { return $(id).value.trim() || fallback; }
function prettyDate(raw) {
  if (!raw) return 'Not specified';
  const date = new Date(`${raw}T00:00:00`);
  return date.toLocaleDateString('en-IN', {day:'2-digit', month:'short', year:'numeric'});
}
function updateCard() {
  const name = value('fullName', 'Your Name').toUpperCase();
  const id = value('personId', 'ID NUMBER');
  const org = value('organization', 'YOUR INSTITUTION').toUpperCase();
  $('frontCategory').textContent = value('cardType');
  $('cardName').textContent = name;
  $('cardId').textContent = id;
  $('cardDepartment').textContent = value('department', 'Department / Course');
  $('cardOrg').textContent = org;
  $('backOrg').textContent = org;
  $('backOrgShort').textContent = org;
  $('backPhone').textContent = value('phone', 'Not provided');
  $('backEmail').textContent = value('email', 'Not provided');
  $('backBlood').textContent = value('bloodGroup', 'Not specified');
  const from = prettyDate(value('validFrom'));
  const until = prettyDate(value('validUntil'));
  $('backValidity').textContent = value('validFrom') || value('validUntil') ? `${from} – ${until}` : 'Not specified';
  updateQr();
}
function updateQr() {
  const holder = $('qrcode');
  holder.innerHTML = '';
  const payload = [
    `Name: ${value('fullName','Not provided')}`,
    `ID: ${value('personId','Not provided')}`,
    `Organization: ${value('organization','Not provided')}`,
    `Category: ${value('cardType')}`,
    `Department: ${value('department','Not provided')}`,
    `Phone: ${value('phone','Not provided')}`,
    `Email: ${value('email','Not provided')}`,
    `Blood group: ${value('bloodGroup','Not specified')}`
  ].join('\n');
  if (window.QRCode) {
    qrCode = new QRCode(holder, {text:payload, width:88, height:88, colorDark:'#183445', colorLight:'#ffffff', correctLevel:QRCode.CorrectLevel.M});
  } else {
    holder.textContent = 'QR library unavailable';
  }
}
function setSide(side) {
  currentSide = side;
  $('idCardFront').classList.toggle('hidden', side !== 'front');
  $('idCardBack').classList.toggle('hidden', side !== 'back');
  $('idCardFront').setAttribute('aria-hidden', side !== 'front');
  $('idCardBack').setAttribute('aria-hidden', side !== 'back');
  document.querySelectorAll('.side-tab').forEach(btn => btn.classList.toggle('active', btn.dataset.side === side));
  $('previewCaption').textContent = `${side.toUpperCase()} SIDE ·  CR80 FORMAT`;
}

fields.forEach(id => $(id).addEventListener('input', updateCard));
fields.forEach(id => $(id).addEventListener('change', updateCard));
document.querySelectorAll('.side-tab').forEach(btn => btn.addEventListener('click', () => setSide(btn.dataset.side)));

$('photoInput').addEventListener('change', (event) => {
  const file = event.target.files[0];
  if (!file) return;
  if (!file.type.startsWith('image/')) { alert('Please choose an image file.'); return; }
  if (file.size > 5 * 1024 * 1024) { alert('Please choose an image smaller than 5 MB.'); event.target.value = ''; return; }
  const reader = new FileReader();
  reader.onload = () => {
    uploadedPhoto = reader.result;
    $('cardPhoto').src = uploadedPhoto;
  };
  reader.readAsDataURL(file);
});

async function exportCard(element, filename) {
  if (!window.html2canvas) { alert('The export library could not be loaded. Check your internet connection and try again.'); return; }
  try {
    const canvas = await html2canvas(element, {scale:3, backgroundColor:null, useCORS:true, logging:false});
    const link = document.createElement('a');
    link.download = filename;
    link.href = canvas.toDataURL('image/png');
    link.click();
  } catch (error) {
    console.error('PNG export failed:', error);
    alert('Could not export this card. Please try again.');
  }
}
$('downloadBtn').addEventListener('click', () => {
  const side = currentSide === 'front' ? $('idCardFront') : $('idCardBack');
  const safeName = value('fullName','id-card').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  exportCard(side, `${safeName}-${currentSide}-id-card.png`);
});
$('printBtn').addEventListener('click', () => {
  // Print stylesheet reveals both sides at the correct CR80 proportions.
  setTimeout(() => window.print(), 100);
});
$('resetBtn').addEventListener('click', () => {
  $('cardForm').reset();
  uploadedPhoto = '';
  $('cardPhoto').removeAttribute('src');
  updateCard();
  setSide('front');
});

// Initial preview and QR data.
updateCard();
