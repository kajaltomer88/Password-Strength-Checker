const password = document.getElementById("password");
const strengthBar = document.getElementById("strength-bar");
const message = document.getElementById("message");

password.addEventListener("input", () => {
  let val = password.value;
  let strength = 0;

  if (val.match(/[a-z]+/)) strength += 1; // lowercase
  if (val.match(/[A-Z]+/)) strength += 1; // uppercase
  if (val.match(/[0-9]+/)) strength += 1; // numbers
  if (val.match(/[$@#&!]+/)) strength += 1; // special chars
  if (val.length >= 8) strength += 1; // length check
  

  switch (strength) {
    case 0:
      strengthBar.style.width = "0%";
      message.innerHTML = "";
      break;
    case 1:
      strengthBar.style.width ="20%";
      strengthBar.style.background = "red";
      message.innerHTML = "Very Weak ❌";
      message.style.color = "red";
      break;
    case 2:
      strengthBar.style.width ="40%";
      strengthBar.style.background = "orange";
      message.innerHTML = "Weak ⚠";
      message.style.color = "orange";
      break;
    case 3:
      strengthBar.style.width = "60%";
      strengthBar.style.background = "yellow";
      message.innerHTML = "Medium 😐";
      message.style.color = "gold";
      break;
    case 4:
      strengthBar.style.width = "80%";
      strengthBar.style.background = "blue";
      message.innerHTML = "Strong 👍";
      message.style.color = "blue";
      break;
    case 5:
      strengthBar.style.width = "100%";
      strengthBar.style.background = "green";
      message.innerHTML = "Very Strong ✅";
      message.style.color = "green";
    break;
}
});
