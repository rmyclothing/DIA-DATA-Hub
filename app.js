
// ==========================================
// DIA DATA HUB
// YOUR TRUSTED DATA PLUG
// ==========================================

// IMPORTANT:
// Replace this with the official business WhatsApp number.
// Use 234 followed by the number, without + or leading 0.
const WHATSAPP_NUMBER = "234XXXXXXXXXX";

// DEMO DATA ONLY.
// Replace these sample prices with verified provider prices
// before accepting real customer orders.

const DATA_PLANS = {
  MTN: [
    { id: "m1", name: "500MB", validity: "30 Days", price: 250 },
    { id: "m2", name: "1GB", validity: "30 Days", price: 500 },
    { id: "m3", name: "2GB", validity: "30 Days", price: 1000 },
    { id: "m4", name: "5GB", validity: "30 Days", price: 2400 }
  ],

  AIRTEL: [
    { id: "a1", name: "500MB", validity: "30 Days", price: 250 },
    { id: "a2", name: "1GB", validity: "30 Days", price: 500 },
    { id: "a3", name: "2GB", validity: "30 Days", price: 1000 },
    { id: "a4", name: "5GB", validity: "30 Days", price: 2400 }
  ],

  GLO: [
    { id: "g1", name: "500MB", validity: "30 Days", price: 200 },
    { id: "g2", name: "1GB", validity: "30 Days", price: 450 },
    { id: "g3", name: "2GB", validity: "30 Days", price: 900 },
    { id: "g4", name: "5GB", validity: "30 Days", price: 2200 }
  ],

  "9MOBILE": [
    { id: "n1", name: "500MB", validity: "30 Days", price: 250 },
    { id: "n2", name: "1GB", validity: "30 Days", price: 500 },
    { id: "n3", name: "2GB", validity: "30 Days", price: 1000 },
    { id: "n4", name: "5GB", validity: "30 Days", price: 2400 }
  ]
};

let currentNetwork = "MTN";
let selectedPlan = null;

const plansGrid = document.getElementById("plansGrid");
const networkSelect = document.getElementById("selectedNetwork");
const planSelect = document.getElementById("selectedPlan");
const priceDisplay = document.getElementById("orderPrice");

// Format Nigerian Naira
function formatMoney(amount) {
  return "₦" + Number(amount).toLocaleString("en-NG");
}

// Display plans
function displayPlans(network) {
  currentNetwork = network;
  selectedPlan = null;

  plansGrid.innerHTML = "";

  DATA_PLANS[network].forEach(plan => {
    const card = document.createElement("article");
    card.className = "plan-card";

    card.innerHTML = `
      <h3>${plan.name}</h3>
      <p>${network} DATA • ${plan.validity}</p>
      <strong>${formatMoney(plan.price)}</strong>
      <button class="gold-btn" type="button"
        onclick="choosePlan('${network}', '${plan.id}')">
        Select Plan
      </button>
    `;

    plansGrid.appendChild(card);
  });

  updatePlanOptions();
}

// Select network
function selectNetwork(network, button) {
  document.querySelectorAll(".network-btn").forEach(btn => {
    btn.classList.remove("active");
  });

  button.classList.add("active");

  networkSelect.value = network;
  displayPlans(network);
}

// Select plan
function choosePlan(network, planId) {
  const plan = DATA_PLANS[network].find(item => item.id === planId);

  if (!plan) return;

  currentNetwork = network;
  selectedPlan = plan;

  networkSelect.value = network;
  planSelect.value = plan.id;
  priceDisplay.textContent = formatMoney(plan.price);

  document.getElementById("order").scrollIntoView({
    behavior: "smooth"
  });
}

// Update dropdown
function updatePlanOptions() {
  planSelect.innerHTML = '<option value="">Choose a plan</option>';

  DATA_PLANS[currentNetwork].forEach(plan => {
    const option = document.createElement("option");

    option.value = plan.id;
    option.textContent =
      `${plan.name} - ${formatMoney(plan.price)} (${plan.validity})`;

    planSelect.appendChild(option);
  });

  priceDisplay.textContent = "₦0";
}

// Network dropdown change
networkSelect.addEventListener("change", function () {
  if (!DATA_PLANS[this.value]) return;

  document.querySelectorAll(".network-btn").forEach(btn => {
    btn.classList.toggle(
      "active",
      btn.textContent.trim() === this.value
    );
  });

  displayPlans(this.value);
});

// Plan dropdown change
planSelect.addEventListener("change", function () {
  selectedPlan = DATA_PLANS[currentNetwork].find(
    plan => plan.id === this.value
  ) || null;

  priceDisplay.textContent = selectedPlan
    ? formatMoney(selectedPlan.price)
    : "₦0";
});

// Order submission
document.getElementById("orderForm").addEventListener("submit", function (event) {
  event.preventDefault();

  const customerName =
    document.getElementById("customerName").value.trim();

  const customerPhone =
    document.getElementById("customerPhone").value.trim();

  const network = networkSelect.value;

  const planId = planSelect.value;

  const plan = DATA_PLANS[network]?.find(
    item => item.id === planId
  );

  if (!customerName || !customerPhone || !plan) {
    alert("Please complete all order details.");
    return;
  }

  if (!/^0\d{10}$/.test(customerPhone)) {
    alert("Enter a valid 11-digit Nigerian phone number.");
    return;
  }

  if (
    !/^234\d{10}$/.test(WHATSAPP_NUMBER)
  ) {
    alert("The business WhatsApp number has not been configured yet.");
    return;
  }

  const message = [
    "Hello DIA DATA HUB, I want to place a data order.",
    "",
    "Name: " + customerName,
    "Phone: " + customerPhone,
    "Network: " + network,
    "Plan: " + plan.name,
    "Validity: " + plan.validity,
    "Demo Price: " + formatMoney(plan.price),
    "",
    "Please confirm availability and final price."
  ].join("\n");

  const whatsappURL =
    "https://wa.me/" + WHATSAPP_NUMBER +
    "?text=" + encodeURIComponent(message);

  window.open(whatsappURL, "_blank", "noopener,noreferrer");
});

// Mobile menu
function toggleMenu() {
  document.getElementById("navMenu").classList.toggle("show");
}

// Contact support
document.getElementById("contactBtn").addEventListener("click", function (event) {
  event.preventDefault();

  if (!/^234\d{10}$/.test(WHATSAPP_NUMBER)) {
    alert("Business WhatsApp number has not been configured yet.");
    return;
  }

  const message = encodeURIComponent(
    "Hello DIA DATA HUB, I need assistance."
  );

  window.open(
    "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + message,
    "_blank",
    "noopener,noreferrer"
  );
});

// Start app
displayPlans("MTN");

console.log("DIA DATA HUB initialized successfully.");
