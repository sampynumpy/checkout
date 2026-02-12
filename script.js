let baseTotal = 0;
let profile = "neutral";

let riceQty = 0;
let oilQty = 0;

let unlocked5000 = false;
let shareApplied = false;

function setProfile() {
  profile = document.getElementById("profileSelect").value;
  updateUI();
}

function addToCart(name, price, type) {

  if (name === "Rice Bag") {
    riceQty++;
    document.getElementById("riceQty").innerText = riceQty;
  }

  if (name === "Cooking Oil") {
    oilQty++;
    document.getElementById("oilQty").innerText = oilQty;
  }

  if (type === "single") {
    applyFriction();
  }

  baseTotal += price;
  baseTotal = Math.round(baseTotal);

  checkThresholdCross();
  updateUI();
}

function applyFriction() {
  if (profile === "sensitive") {
    showMessage("Bundles save more per unit.");
  }

  if (profile === "premium") {
    showMessage("Premium buyers prefer curated bundles.");
  }
}

function calculateFinalTotal() {
  let finalTotal = baseTotal;

  // Apply 15% if unlocked
  if (baseTotal >= 5000) {
    finalTotal = finalTotal * 0.85;
  }

  // Apply share discount for sensitive users
  if (shareApplied && profile === "sensitive") {
    finalTotal = finalTotal * 0.95;
  }

  return Math.round(finalTotal);
}

function updateUI() {

  const finalTotal = calculateFinalTotal();

  document.getElementById("cartTotal").innerText = finalTotal;

  updateProgress();
  updateCoupons();
  updateSticky(finalTotal);
}

function updateProgress() {
  let percent = Math.min((baseTotal / 5000) * 100, 100);
  document.getElementById("progressBar").style.width = percent + "%";
}

function updateCoupons() {

  document.getElementById("unlock12").innerText =
    baseTotal < 12000
      ? `Add ₹${12000 - baseTotal} more to unlock`
      : "Unlocked 🎉";

  document.getElementById("unlock15").innerText =
    baseTotal < 25000
      ? `Add ₹${25000 - baseTotal} more to unlock`
      : "Unlocked 🎉";
}

function updateSticky(finalTotal) {

  if (baseTotal < 5000) {
    document.getElementById("stickyMessage").innerText =
      `Add ₹${5000 - baseTotal} more to unlock 15%`;
  } else {
    document.getElementById("stickyMessage").innerText =
      `15% discount applied 🎉 New total: ₹${finalTotal}`;
  }
}

function shareUnlock() {

  if (!shareApplied) {
    shareApplied = true;
    celebrate();
    showMessage("🎉 Referral reward activated!");
  } else {
    showMessage("Referral reward already applied.");
  }

  updateUI();
}

function checkThresholdCross() {

  if (baseTotal >= 5000 && !unlocked5000) {
    unlocked5000 = true;
    celebrate();
    showMessage("🎊 15% Discount Unlocked!");
  }
}

function showMessage(msg) {
  document.getElementById("stickyMessage").innerText = msg;
}

function celebrate() {

  const container = document.getElementById("confetti-container");

  for (let i = 0; i < 80; i++) {
    const confetti = document.createElement("div");
    confetti.classList.add("confetti");

    confetti.style.left = Math.random() * 100 + "vw";
    confetti.style.backgroundColor = randomColor();
    confetti.style.animationDuration = 0.8 + Math.random() * 0.7 + "s";

    container.appendChild(confetti);

    setTimeout(() => {
      confetti.remove();
    }, 1500);
  }
}

function randomColor() {
  const colors = ["#5a5ae6", "#7c5cff", "#ff6b6b", "#ffd93d", "#00c897"];
  return colors[Math.floor(Math.random() * colors.length)];
}
