// Initial items (loaded only first time, then overridden by localStorage)
const initialItems = {
  "bush Orange red color": 74.34,
  "soap oil ayurgen 5lit": 158.12,
  "black garbage bags. 42*45 5kg": 546.34,
  "amul butter salted 500gms": 548.1,
  "nandini ghee 1lit": 577.0,
  "peanuts 1kg": 186.0,
  "fortune refined sunflower oil pack of 16": 2371.0,
  "itc corn flour 1kg": 59.85,
  "maida 10kgs": 441.0,
  "fresh fried onions 1kg": 340.0,
  "adh cumin seeds jeera whole 1kg": 267.75,
  "adh coriander seeds (daniya) 1kg": 127.05,
  "east made cardimum (elachi) 100gms": 340.2,
  "east made red chilli powder 1kg": 257.25,
  "ajinomoto tasting salt 500gms": 109.5,
  "chinns dark soya sauce 750gms": 58.0,
  "chinns red chilli sauce 680gms": 58.8,
  "get more green chilli sauce 1.1kg": 70.35,
  "golden crown tomato ketchup 5kg": 288.75,
  "tata crystal salt 1kg": 17.0,
  "tata salt 1kg": 29.0,
  "chana dal 1kg": 98.0,
  "fried dal 1kg": 112.0,
  "toor dal 1kg": 118.0,
  "cashew baby kajju 1kg": 716.0,
  "economy cashew 4 piece 1kg": 912.45,
  "suprabhat basin 1kg": 113.0,
  "suprabhat rice flour 1kg": 57.5,
  "white sesame seeds 1kg": 187.95,
  "gunter chilli while without steam 1kg": 316.05,
  "east made sajira 500gms": 564.9,
  "east made cinnamon 500gms": 217.35,
  "east made clove 100gms": 93.0,
  "black pepper whole 500gms": 434.7,
  "poppy seeds gasagasalu 200gms": 332.85,
  "star zing while chines pepper powder 500gms": 67.2,
  "trust clasic white sugar 1kg": 70.6,
  "pappad 200gms": 53.8,
  "premium billiing 78mm pack of 5": 178.18,
  "cashew 2 piece 1kg": 992.25,
  "fortune mustard oil 1lit": 240.45,
  "maggaj tumba watermelon seeds 1kg": 543.9,
  "everest Kashmir lal chilli powder 1lg": 823.2,
  "mdh kitchen king masala 100gms": 81.9,
  "kasuri methi 425gms": 261.45,
  "double horse minapa gundlu 1kg": 140.7,
  "black night ride gloves powder free pack of 100": 306.8,
  "disposable plastic gloves standard pack of 100": 113.28,
  "kitchen head caps pack of 100": 111.0,
  "amul fresh": 0.0,
  "bale leaves 100gms": 21.0,
  "dry coconut": 336.0,
  "idle rawa": 43.46,
  "Atta": 50.0,
  "turmeric": 223.0,
  "chicken masala": 386.0,
  "garam masala": 84.0,
  "emle": 208.0,
  "baking soda 400gms": 78.0,
  "ing 60gms": 81.0,
  "sambar powder": 66.0,
  "pappad 100gms": 0.0,
  "mustard seeds": 123.0,
  "star flower": 273.0
};

function loadItemsFromStorage() {
  const stored = localStorage.getItem('ne_items');
  if (stored) {
    try {
      const parsed = JSON.parse(stored);
      if (parsed && typeof parsed === 'object') {
        return parsed;
      }
    } catch (e) {
      console.error('Error parsing stored items, using defaults', e);
    }
  }
  // First time: load defaults
  localStorage.setItem('ne_items', JSON.stringify(initialItems));
  return { ...initialItems };
}

function saveItemsToStorage(items) {
  localStorage.setItem('ne_items', JSON.stringify(items));
}

// Global state
let items = loadItemsFromStorage();
let bill = [];

function initCommon() {
  const yearSpan = document.getElementById('year');
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }
}

function initBilling() {
  initCommon();
  const invoiceNoInput = document.getElementById('invoice-no');
  const invoiceDateInput = document.getElementById('invoice-date');

  if (invoiceNoInput) {
    invoiceNoInput.value = 'INV-' + new Date().getTime();
  }
  if (invoiceDateInput) {
    const today = new Date().toISOString().split('T')[0];
    invoiceDateInput.value = today;
  }

  populateItemSelect();
  renderBill();
}

function populateItemSelect() {
  const select = document.getElementById('item-select');
  if (!select) return;
  select.innerHTML = '';

  const names = Object.keys(items).sort();
  names.forEach(name => {
    const price = items[name];
    const option = document.createElement('option');
    option.value = name;
    option.textContent = name + ' - Rs. ' + Number(price).toFixed(2);
    select.appendChild(option);
  });
}

function addToBill() {
  const select = document.getElementById('item-select');
  const qtyInput = document.getElementById('qty');
  if (!select || !qtyInput) return;

  const name = select.value;
  const qty = parseFloat(qtyInput.value);
  if (!name) {
    alert('Please select an item.');
    return;
  }
  if (!qty || qty <= 0) {
    alert('Please enter a valid quantity.');
    return;
  }
  const price = Number(items[name] || 0);

  bill.push({ name, qty, price });
  renderBill();
}

function removeBillItem(index) {
  bill.splice(index, 1);
  renderBill();
}

function renderBill() {
  const tbody = document.querySelector('#bill-table tbody');
  const totalSpan = document.getElementById('final-total');
  if (!tbody || !totalSpan) return;

  tbody.innerHTML = '';
  let grandTotal = 0;

  bill.forEach((item, idx) => {
    const lineTotal = item.qty * item.price;
    grandTotal += lineTotal;

    const tr = document.createElement('tr');

    const tdIndex = document.createElement('td');
    tdIndex.textContent = idx + 1;
    tr.appendChild(tdIndex);

    const tdName = document.createElement('td');
    tdName.textContent = item.name;
    tr.appendChild(tdName);

    const tdQty = document.createElement('td');
    tdQty.textContent = item.qty;
    tr.appendChild(tdQty);

    const tdPrice = document.createElement('td');
    tdPrice.textContent = item.price.toFixed(2);
    tr.appendChild(tdPrice);

    const tdTotal = document.createElement('td');
    tdTotal.textContent = lineTotal.toFixed(2);
    tr.appendChild(tdTotal);

    const tdAction = document.createElement('td');
    const btn = document.createElement('button');
    btn.textContent = 'Remove';
    btn.className = 'danger';
    btn.onclick = () => removeBillItem(idx);
    tdAction.appendChild(btn);
    tr.appendChild(tdAction);

    tbody.appendChild(tr);
  });

  totalSpan.textContent = 'Grand Total: Rs. ' + grandTotal.toFixed(2);
}

// Admin functions
function initAdmin() {
  initCommon();
  renderAdminTable();
}

function renderAdminTable() {
  const tbody = document.querySelector('#admin-table tbody');
  if (!tbody) return;
  tbody.innerHTML = '';

  const names = Object.keys(items).sort();
  names.forEach((name, idx) => {
    const tr = document.createElement('tr');

    const tdIndex = document.createElement('td');
    tdIndex.textContent = idx + 1;
    tr.appendChild(tdIndex);

    const tdName = document.createElement('td');
    tdName.textContent = name;
    tr.appendChild(tdName);

    const tdPrice = document.createElement('td');
    const input = document.createElement('input');
    input.type = 'number';
    input.step = '0.01';
    input.value = Number(items[name]).toFixed(2);
    input.onchange = () => {
      const newVal = parseFloat(input.value);
      items[name] = isNaN(newVal) ? 0 : newVal;
      saveItemsToStorage(items);
      populateItemSelect(); // in case billing page is open in another tab
    };
    tdPrice.appendChild(input);
    tr.appendChild(tdPrice);

    const tdAction = document.createElement('td');
    const btn = document.createElement('button');
    btn.textContent = 'Delete';
    btn.className = 'danger';
    btn.onclick = () => {
      if (confirm('Delete item "' + name + '"?')) {
        delete items[name];
        saveItemsToStorage(items);
        renderAdminTable();
        populateItemSelect();
      }
    };
    tdAction.appendChild(btn);
    tr.appendChild(tdAction);

    tbody.appendChild(tr);
  });
}

function addItem() {
  const nameInput = document.getElementById('new-name');
  const priceInput = document.getElementById('new-price');
  if (!nameInput || !priceInput) return;

  const name = nameInput.value.trim();
  const price = parseFloat(priceInput.value);

  if (!name) {
    alert('Please enter item name.');
    return;
  }
  if (!price || price <= 0) {
    alert('Please enter a valid price.');
    return;
  }

  items[name] = price;
  saveItemsToStorage(items);
  nameInput.value = '';
  priceInput.value = '';

  renderAdminTable();
  populateItemSelect();
}

// PDF generation using jsPDF + autoTable
function generatePDF() {
  if (!bill.length) {
    alert('Please add at least one item to the bill before generating PDF.');
    return;
  }
  if (!window.jspdf || !window.jspdf.jsPDF) {
    alert('PDF libraries not loaded.');
    return;
  }

  const { jsPDF } = window.jspdf;
  const doc = new jsPDF({
    unit: 'pt',
    format: 'a4'
  });

  const pageWidth = doc.internal.pageSize.getWidth();
  const marginLeft = 40;
  const marginRight = 40;

  const name = (document.getElementById('customer-name') || {}).value || 'Walk-in Customer';
  const phone = (document.getElementById('customer-phone') || {}).value || '-';
  const invoiceNo = (document.getElementById('invoice-no') || {}).value || '';
  const dateVal = (document.getElementById('invoice-date') || {}).value;
  const dateStr = dateVal || new Date().toLocaleDateString();

  let y = 40;

  // Header box
  doc.setLineWidth(1);
  doc.roundedRect(marginLeft, y, pageWidth - marginLeft - marginRight, 80, 6, 6);
  y += 20;

  doc.setFontSize(18);
  doc.text('Harika Enterprises', pageWidth / 2, y, { align: 'center' });
  y += 16;

  doc.setFontSize(11);
  doc.text('mig, BHEL, HYD - 500032', pageWidth / 2, y, { align: 'center' });
  y += 14;
  doc.text('Phone: 9704436349', pageWidth / 2, y, { align: 'center' });
  y += 18;

  doc.setFontSize(13);
  doc.text('Grocery Invoice', pageWidth / 2, y, { align: 'center' });
  y += 20;

  // Customer + invoice info box
  const infoTop = y;
  const infoHeight = 60;
  doc.roundedRect(marginLeft, infoTop, pageWidth - marginLeft - marginRight, infoHeight, 4, 4);

  doc.setFontSize(10);
  let infoY = infoTop + 18;
  doc.text('Customer: ' + name, marginLeft + 10, infoY);
  infoY += 14;
  doc.text('Customer Phone: ' + phone, marginLeft + 10, infoY);

  infoY = infoTop + 18;
  const rightInfoX = pageWidth - marginRight - 180;
  if (invoiceNo) {
    doc.text('Invoice #: ' + invoiceNo, rightInfoX, infoY);
    infoY += 14;
  }
  doc.text('Date: ' + dateStr, rightInfoX, infoY);

  y = infoTop + infoHeight + 20;

  // Table data
  const head = [['S.No', 'Item', 'Qty', 'Price (Rs.)', 'Total (Rs.)']];
  const body = [];
  let grandTotal = 0;

  bill.forEach((row, idx) => {
    const lineTotal = row.qty * row.price;
    grandTotal += lineTotal;
    body.push([
      String(idx + 1),
      row.name,
      String(row.qty),
      row.price.toFixed(2),
      lineTotal.toFixed(2)
    ]);
  });

  // Use autoTable - plugin attaches itself to jsPDF prototype when loaded
  doc.autoTable({
    startY: y,
    head: head,
    body: body,
    margin: { left: marginLeft, right: marginRight },
    styles: {
      fontSize: 9,
      cellPadding: 4
    },
    headStyles: {
      fillColor: [44, 62, 80],
      textColor: 255,
      halign: 'center'
    },
    columnStyles: {
      0: { cellWidth: 40, halign: 'center' },
      1: { cellWidth: 220 },
      2: { cellWidth: 60, halign: 'center' },
      3: { cellWidth: 80, halign: 'right' },
      4: { cellWidth: 80, halign: 'right' }
    }
  });

  const finalY = doc.lastAutoTable.finalY + 10;

  // Grand total box
  const totalBoxWidth = 200;
  const totalBoxX = pageWidth - marginRight - totalBoxWidth;
  const totalBoxY = finalY;
  const totalBoxHeight = 30;

  doc.setLineWidth(0.8);
  doc.roundedRect(totalBoxX, totalBoxY, totalBoxWidth, totalBoxHeight, 4, 4);

  doc.setFontSize(11);
  doc.text('Grand Total:', totalBoxX + 10, totalBoxY + 19);
  doc.text('Rs. ' + grandTotal.toFixed(2), totalBoxX + totalBoxWidth - 10, totalBoxY + 19, { align: 'right' });

  // Footer note
  const footerY = doc.internal.pageSize.getHeight() - 40;
  doc.setFontSize(9);
  doc.text('Thank you for shopping with us!', pageWidth / 2, footerY, { align: 'center' });

  const fileName = invoiceNo ? 'Invoice_' + invoiceNo + '.pdf' : 'Invoice.pdf';
  doc.save(fileName);
}

// Initialize depending on page
window.addEventListener('DOMContentLoaded', () => {
  const path = window.location.pathname.toLowerCase();
  if (path.endsWith('admin.html')) {
    initAdmin();
  } else {
    initBilling();
  }
});
