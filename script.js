// ================================
// 📞 TELEPHONE CLASS
// ================================

class Telephone {
  constructor() {
    // Stores all added phone numbers
    this.phoneNumbers = [];

    // Stores all registered observers (we'll add this in Step 4)
    this.observers = [];
  }

  // ➕ Add a phone number to the list
  AddPhoneNumber(number) {
    // Prevent duplicates
    if (this.phoneNumbers.includes(number)) {
      console.log(`⚠️ Number ${number} is already in the phone book.`);
      return;
    }

    this.phoneNumbers.push(number);
    console.log(`✅ Number ${number} added successfully.`);
  }

  // 🗑️ Remove a phone number from the list
  RemovePhoneNumber(number) {
    const index = this.phoneNumbers.indexOf(number);

    if (index === -1) {
      console.log(`❌ Number ${number} not found in phone book.`);
      return;
    }

    this.phoneNumbers.splice(index, 1);
    console.log(`🗑️ Number ${number} removed successfully.`);
  }

  // 📲 Dial a phone number
  DialPhoneNumber(number) {
    // Only dial numbers that exist in the phone book
    if (!this.phoneNumbers.includes(number)) {
      console.log(`🚫 Cannot dial ${number}. Number not in phone book.`);
      return;
    }

    console.log(`📲 Dialing ${number}...`);

    // Notify all observers (we'll wire this up in Step 4)
    this.notifyObservers(number);
  }
// ================================
  // 👁️ OBSERVER METHODS
  // ================================

  // Register a new observer
  addObserver(observer) {
    if (this.observers.includes(observer)) {
      console.log("⚠️ Observer already registered.");
      return;
    }
    this.observers.push(observer);
    console.log("👁️ Observer added.");
  }

  // Unregister an observer
  removeObserver(observer) {
    const index = this.observers.indexOf(observer);
    if (index === -1) {
      console.log("⚠️ Observer not found.");
      return;
    }
    this.observers.splice(index, 1);
    console.log("🗑️ Observer removed.");
  }

  // Notify ALL observers when a number is dialed
  notifyObservers(number) {
    if (this.observers.length === 0) {
      console.log("⚠️ No observers registered.");
      return;
    }
    this.observers.forEach(observer => observer.update(number));
  }
}
// ================================
// 👁️ OBSERVER 1 - LoggerObserver
// Logs the phone number that was dialed
// ================================

class LoggerObserver {
  update(number) {
    console.log(`📋 LoggerObserver: Phone number dialed → ${number}`);
  }
}


// ================================
// 👁️ OBSERVER 2 - DialMessageObserver
// Logs a friendly "Now Dialling..." message
// ================================

class DialMessageObserver {
  update(number) {
    console.log(`📣 Now Dialling ${number}`);
  }
}
// ================================
// 🚀 MAIN - Connect Everything
// ================================

// Create the telephone instance
const telephone = new Telephone();

// Create observer instances
const loggerObserver = new LoggerObserver();
const dialMessageObserver = new DialMessageObserver();

// Register both observers
telephone.addObserver(loggerObserver);
telephone.addObserver(dialMessageObserver);


// ================================
// 🖥️ DOM ELEMENTS
// ================================

const phoneInput = document.getElementById("phoneInput");
const addBtn     = document.getElementById("addBtn");
const removeBtn  = document.getElementById("removeBtn");
const dialBtn    = document.getElementById("dialBtn");
const phoneList  = document.getElementById("phoneList");
const logOutput  = document.getElementById("logOutput");


// ================================
// 📝 HELPER - Add message to Activity Log
// ================================

function addLog(message, type = "info") {
  // Remove the placeholder text if present
  const empty = logOutput.querySelector(".empty-msg");
  if (empty) empty.remove();

  const p = document.createElement("p");
  p.textContent = message;
  p.classList.add("log-entry", type); // type = info | success | error | dial
  logOutput.prepend(p); // newest message appears at top
}


// ================================
// 📒 HELPER - Refresh Phone Book list on screen
// ================================

function refreshPhoneList() {
  phoneList.innerHTML = "";

  if (telephone.phoneNumbers.length === 0) {
    phoneList.innerHTML = `<li class="empty-msg">No numbers added yet.</li>`;
    return;
  }

  telephone.phoneNumbers.forEach(number => {
    const li = document.createElement("li");
    li.textContent = `📞 ${number}`;
    phoneList.appendChild(li);
  });
}


// ================================
// 🔘 BUTTON EVENTS
// ================================

// ➕ ADD button
addBtn.addEventListener("click", () => {
  const number = phoneInput.value.trim();

  if (!number) {
    addLog("⚠️ Please enter a phone number.", "error");
    return;
  }

  if (telephone.phoneNumbers.includes(number)) {
    addLog(`⚠️ ${number} is already in the phone book.`, "error");
    return;
  }

  telephone.AddPhoneNumber(number);
  addLog(`✅ ${number} added to phone book.`, "success");
  refreshPhoneList();
  phoneInput.value = ""; // clear input
});


// 🗑️ REMOVE button
removeBtn.addEventListener("click", () => {
  const number = phoneInput.value.trim();

  if (!number) {
    addLog("⚠️ Please enter a phone number.", "error");
    return;
  }

  if (!telephone.phoneNumbers.includes(number)) {
    addLog(`❌ ${number} not found in phone book.`, "error");
    return;
  }

  telephone.RemovePhoneNumber(number);
  addLog(`🗑️ ${number} removed from phone book.`, "error");
  refreshPhoneList();
  phoneInput.value = "";
});


// 📲 DIAL button
dialBtn.addEventListener("click", () => {
  const number = phoneInput.value.trim();

  if (!number) {
    addLog("⚠️ Please enter a phone number.", "error");
    return;
  }

  if (!telephone.phoneNumbers.includes(number)) {
    addLog(`🚫 Cannot dial ${number}. Not in phone book.`, "error");
    return;
  }

  telephone.DialPhoneNumber(number);
  addLog(`📲 Dialing ${number}...`, "dial");
  addLog(`📋 LoggerObserver: Number dialed → ${number}`, "info");
  addLog(`📣 Now Dialling ${number}`, "info");
  phoneInput.value = "";
});
// ================================
// ✨ ENHANCEMENTS
// ================================

phoneInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    addBtn.click();
  }
});

phoneInput.addEventListener("input", () => {
  phoneInput.value = phoneInput.value.replace(/[^0-9+]/g, "");
});

const clearBtn = document.getElementById("clearBtn");

clearBtn.addEventListener("click", () => {
  logOutput.innerHTML = `<p class="empty-msg">Activity will appear here...</p>`;
});