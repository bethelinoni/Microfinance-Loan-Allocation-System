
// DATA STORAGE


let applicants = [];


// WEIGHTS (From Algorithm)

const weights = {
  credit: 0.40,
  impact: 0.30,
  stability: 0.20,
  loanSize: 0.10
};


// ADD APPLICANT

document.getElementById("addBtn").addEventListener("click", function () {

  const name = document.getElementById("name").value;
  const credit = parseFloat(document.getElementById("credit").value);
  const impact = parseFloat(document.getElementById("impact").value);
  const stability = parseFloat(document.getElementById("stability").value);
  const loanSizeScore = parseFloat(document.getElementById("loanSizeScore").value);
  const amount = parseFloat(document.getElementById("amount").value);

 // GET SELECTED TEXT LABELS

  const creditLabel =document.getElementById("credit").options[document.getElementById("credit").selectedIndex].text;
  const impactLabel =document.getElementById("impact").options[document.getElementById("impact").selectedIndex].text;
  const stabilityLabel =document.getElementById("stability").options[document.getElementById("stability").selectedIndex].text;
  const loanSizeLabel =document.getElementById("loanSizeScore").options[document.getElementById("loanSizeScore").selectedIndex].text; 

  if (!name || isNaN(credit) || isNaN(impact) || isNaN(stability) || isNaN(loanSizeScore) || isNaN(amount)) {
    alert("Please fill all fields.");
    return;
  }

  /*
  applicants.push({
    name,
    credit,
    impact,
    stability,
    loanSizeScore,
    amount
  }); */

  applicants.push({
  name,

  credit,
  creditLabel,

  impact,
  impactLabel,

  stability,
  stabilityLabel,

  loanSizeScore,
  loanSizeLabel,

  amount
});

  // DISPLAY APPLICANT LIST
  const list = document.getElementById("applicantList");

  const li = document.createElement("li");

  li.innerHTML =
    name +
    " | Loan Amount Requested: ₦" +
    amount.toLocaleString();

  list.appendChild(li);

  // CLEAR FORM AFTER ADDING
document.getElementById("name").value = "";
document.getElementById("credit").value = "";
document.getElementById("impact").value = "";
document.getElementById("stability").value = "";
document.getElementById("loanSizeScore").value = "";
document.getElementById("amount").value = "";

});

// RUN ALLOCATION

document.getElementById("runBtn").addEventListener("click", runAllocation);

function runAllocation() {

  let budget = parseFloat(document.getElementById("budgetInput").value);

  if (isNaN(budget) || budget <= 0) {
    alert("Enter valid budget.");
    return;
  }

  // ADD THE MAXIMUM ALLOCATION LINE
  const allocationCap = budget * 0.50; // 50% max per applicant 

  // SCORE CALCULATION
 /* applicants.forEach(applicant => {

    applicant.totalScore =
      (applicant.credit * weights.credit) +
      (applicant.impact * weights.impact) +
      (applicant.stability * weights.stability) +
      (applicant.loanSizeScore * weights.loanSize);

  }); */

  // SCORE CALCULATION + BREAKDOWN STORAGE

applicants.forEach(applicant => {

  // Individual weighted scores
  const creditScore =
    applicant.credit * weights.credit;

  const impactScore =
    applicant.impact * weights.impact;

  const stabilityScore =
    applicant.stability * weights.stability;

  const loanSizeWeighted =
    applicant.loanSizeScore * weights.loanSize;

  // Total score
  applicant.totalScore =
    creditScore +
    impactScore +
    stabilityScore +
    loanSizeWeighted;

  // STORE BREAKDOWN
  applicant.breakdown = {
    credit: creditScore,
    impact: impactScore,
    stability: stabilityScore,
    loanSize: loanSizeWeighted
  };

});


  // SORT DESCENDING
  applicants.sort((a, b) => b.totalScore - a.totalScore);


  let approved = [];
  let rejected = [];
  let remainingBudget = budget;


  // ALLOCATION LOOP
  /*applicants.forEach(applicant => {

    if (remainingBudget >= applicant.amount) {
      approved.push(applicant);
      remainingBudget -= applicant.amount;
    } else {
      rejected.push(applicant);
    }

  });*/

  //PARTIAL ALLOCATION LOOP INSTEAD
  applicants.forEach(applicant => {

  if (remainingBudget <= 0) {
    rejected.push(applicant);
    return;
  }

  // Determine maximum they can receive
  const maxAllowed = Math.min(
    applicant.amount,
    allocationCap,
    remainingBudget
  );

  if (maxAllowed > 0) {

    // Store approved amount
    applicant.approvedAmount = maxAllowed;

    approved.push(applicant);

    remainingBudget -= maxAllowed;

  } else {
    rejected.push(applicant);
  }

});


  // OUTPUT DISPLAY

  const approvedDiv = document.getElementById("approved");
  const rejectedDiv = document.getElementById("rejected");
  const remainingDiv = document.getElementById("remaining");

  approvedDiv.innerHTML = "<h3>Approved Applicants</h3>";
  rejectedDiv.innerHTML = "<h3>Rejected Applicants</h3>";

  if (approved.length === 0) {
  approvedDiv.innerHTML += "<p>No applicant approved</p>";
}

if (rejected.length === 0) {
  rejectedDiv.innerHTML += "<p>No applicant rejected</p>";
}


  approved.forEach(a => {

  /*  approvedDiv.innerHTML += 
      `<div class="approvedBox">
        <strong>${a.name}</strong><br>
        Score: ${a.totalScore.toFixed(2)}<br>
        Loan Approved: ₦${a.amount.toLocaleString()}
      </div>
    ;  ` */

    approvedDiv.innerHTML += 
  `<div class="approvedBox">
    <strong>${a.name}</strong><br>


    Credit: ${a.credit} [${a.creditLabel}] × 0.40 = ${a.breakdown.credit.toFixed(2)}<br>
    Impact: ${a.impact} [${a.impactLabel}] × 0.30 = ${a.breakdown.impact.toFixed(2)}<br>
    Stability: ${a.stability} [${a.stabilityLabel}] × 0.20 = ${a.breakdown.stability.toFixed(2)}<br>\
    Loan Rationality: ${a.loanSizeScore} [${a.loanSizeLabel}] × 0.10 = ${a.breakdown.loanSize.toFixed(2)}<br>

    <hr>

    <strong>Total Score: ${a.totalScore.toFixed(2)}</strong><br>
    Loan Approved: ₦${a.approvedAmount.toLocaleString()}
  </div>`

  });


  rejected.forEach(r => {

  /*  rejectedDiv.innerHTML += 
      `<div class="rejectedBox"> 
        <strong>${r.name}</strong><br>
        Score: ${r.totalScore.toFixed(2)}<br>
        Loan Requested: ₦${r.amount.toLocaleString()}
      </div>
    ; ` */
    
    
    rejectedDiv.innerHTML += 
  `<div class="rejectedBox">
    <strong>${r.name}</strong><br>


    Credit: ${r.credit} [${r.creditLabel}] × 0.40 = ${r.breakdown.credit.toFixed(2)}<br>
    Impact: ${r.impact} [${r.impactLabel}] × 0.30 = ${r.breakdown.impact.toFixed(2)}<br>
    Stability: ${r.stability} [${r.stabilityLabel}] × 0.20 = ${r.breakdown.stability.toFixed(2)}<br>
    Loan Rationality: ${r.loanSizeScore} [${r.loanSizeLabel}] × 0.10 = ${r.breakdown.loanSize.toFixed(2)}<br>

    <hr>

    <strong>Total Score: ${r.totalScore.toFixed(2)}</strong><br>
    Loan Requested: ₦${r.amount.toLocaleString()}
  </div>`

  });


  remainingDiv.innerHTML = 
    "<h3>Remaining Budget: ₦" +
    remainingBudget.toLocaleString() +
    "</h3>";

}