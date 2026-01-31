const input = document.querySelector("#timestamp-input");
const gmt = document.querySelector("#gmt-output");
const local = document.querySelector("#local-output");
const form = document.querySelector("form");
const currentEpoch = document.querySelector("#live-epoch");
const relativeTime = document.querySelector("#relative-output");
const outYear = document.querySelector("#out-year");
const outMonth = document.querySelector("#out-month");
const outDay = document.querySelector("#out-day");
const outTime = document.querySelector("#out-time");

setInterval(() => {
  currentEpoch.innerHTML = Math.floor(Date.now() / 1000);
}, 1000);

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const timestamp = parseInt(input.value);
  const date = new Date(timestamp);
  gmt.innerHTML = date.toUTCString("en-US", {
    dateStyle: "full",
    timeStyle: "full",
  });
  local.innerHTML = date.toLocaleString("en-US", {
    dateStyle: "full",
    timeStyle: "full",
  });
  relativeTime.innerHTML =
    Math.floor((Date.now() - date.getTime()) / (1000 * 60 * 60 * 24 * 365)) +
    " years ago";
  outYear.innerHTML = date.getFullYear();
  outMonth.innerHTML = date.toLocaleDateString("en-US", { month: "long" });
  outDay.innerHTML = date.getDate();
  outTime.innerHTML = date.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  });
});
