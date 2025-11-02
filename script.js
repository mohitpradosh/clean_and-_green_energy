function showActivity(num) {
  const activities = document.querySelectorAll(".activity");
  activities.forEach((act) => (act.style.display = "none"));
  document.getElementById("activity" + num).style.display = "block";
}

// Show first activity by default
showActivity(1);
