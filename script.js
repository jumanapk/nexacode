
function calculate() {

  let study = parseInt(document.getElementById("study").value);
  let sleep = parseInt(document.getElementById("sleep").value);
  let assignment = parseInt(document.getElementById("assignment").value);
  let mood = parseInt(document.getElementById("mood").value);

  if (isNaN(study) || isNaN(sleep) || isNaN(mood)) {
    alert("Please fill all fields before analyzing.");
    return;
  }

  let score = (study * 2) + (assignment * 3) - (sleep * 2) + (5 - mood);

  let risk = "";
  let suggestion = "";

  if (score < 10) {
    risk = "Low Risk";
    suggestion = "Keep maintaining your balance!";
  } 
  else if (score < 18) {
    risk = "Moderate Risk";
    suggestion = "Try increasing sleep and taking short breaks.";
  } 
  else {
    risk = "High Risk";
    suggestion = "You need rest. Reduce workload and prioritize sleep.";
  }

  document.getElementById("result").innerHTML =
    "Burnout Score: " + score +
    "<br>Risk Level: " + risk +
    "<br>Suggestion: " + suggestion;
}
