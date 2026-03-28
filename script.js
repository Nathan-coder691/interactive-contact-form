let btn = document.querySelector(".btn");

let fn = document.querySelector("#fn");
let ln = document.querySelector("#ln");
let em = document.querySelector("#em");
let q = document.querySelector(".query");
let mess = document.querySelector("#message");
let check = document.querySelector("#chec");

let fnerror = document.querySelector(".fnerror");
let lnerror = document.querySelector(".lnerror");
let emerror = document.querySelector(".emerror");
let qerror = document.querySelector(".qerror");
let meeerror = document.querySelector(".meerror");
let cerror = document.querySelector(".cerror");
let toast = document.querySelector("#toast");
let count = 0;
let toastTimeout;
btn.addEventListener("click", (e) => {
  e.preventDefault();
  count = 0; // Reset count each time
  let noerror = false;
  if (fn.value === "") {
    fnerror.classList.remove("hidden");
    noerror = false;
    count--;
  } else {
    fnerror.classList.add("hidden");
    noerror = true;
    count++;
  }
  if (ln.value === "") {
    lnerror.classList.remove("hidden");
    noerror = false;
    count--;
  } else {
    lnerror.classList.add("hidden");
    noerror = true;
    count++;
  }
  if (em.value === "") {
    emerror.classList.remove("hidden");
    noerror = false;
    count--;
  } else {
    emerror.classList.add("hidden");
    noerror = true;
    count++;
  }
  if (mess.value === "") {
    meeerror.classList.remove("hidden");
    noerror = false;
    count--;
  } else {
    meeerror.classList.add("hidden");
    noerror = true;
    count++;
  }
  if (!check.checked) {
    cerror.classList.remove("hidden");
    noerror = false;
    count--;
  } else {
    cerror.classList.add("hidden");
    noerror = true;
    count++;
  }

  // Check query type
  let querySelected = document.querySelector('input[name="check"]:checked');
  if (!querySelected) {
    qerror.classList.remove("hidden");
    count--;
  } else {
    qerror.classList.add("hidden");
    count++;
  }

  if (count === 6) {
    console.log("hello");
    toast.classList.remove("hidden");
    toast.classList.add("show");
    // Clear any previous timeout
    if (toastTimeout) clearTimeout(toastTimeout);
    // Fade out after 3 seconds
    toastTimeout = setTimeout(() => {
      toast.classList.remove("show");
      // After transition, hide completely
      setTimeout(() => {
        toast.classList.add("hidden");
      }, 250); // 0.25s transition
    }, 3000);
  } else {
    toast.classList.add("hidden");
    toast.classList.remove("show");
    if (toastTimeout) {
      clearTimeout(toastTimeout);
      toastTimeout = null;
    }
  }
  console.log(count);
});
