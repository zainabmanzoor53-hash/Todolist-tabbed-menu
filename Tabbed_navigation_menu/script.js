function openTab(evt, tabName) {
  let i, tabcontent, tabbtn;

  // Hide all tab content
  tabcontent = document.getElementsByClassName("tab-content");
  for (i = 0; i < tabcontent.length; i++) {
    tabcontent[i].style.display = "none";
  }

  // Remove 'active' class from all buttons
  tabbtn = document.getElementsByClassName("tab-btn");
  for (i = 0; i < tabbtn.length; i++) {
    tabbtn[i].className = tabbtn[i].className.replace(" active", "");
  }

  // Show the selected tab and mark as active
  document.getElementById(tabName).style.display = "block";
  evt.currentTarget.className += " active";
}
