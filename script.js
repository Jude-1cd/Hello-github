function login() {
  //  Get the value from the email input box
  const emailInput = document.getElementById('email').value;
  
  if (emailInput === "") { //  Make sure the user actually typed something
    alert("Please enter your email address.");
    return;
  }
  // The 0 means first array //
  const username = emailInput.split('@')[0]; //Get the part of the email before the '@' symbol
  
  // Update the greeting text on the screen
  document.getElementById('greeting').textContent = "Welcome Buang, " + username + "!";
  
  // Hide the login form container
  document.getElementById('loginContainer').style.display = 'none';
  
  // Reveal the welcome message screen
  document.getElementById('welcomeScreen').style.display = 'block';
}
