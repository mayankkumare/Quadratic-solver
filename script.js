function formatNumber(num) {
  return Number.isInteger(num) ? num : num.toFixed(3);
}

function solveQuadratic() {
  const a = parseFloat(document.getElementById("a").value);
  const b = parseFloat(document.getElementById("b").value);
  const c = parseFloat(document.getElementById("c").value);
  const resultWrapper = document.getElementById("result-wrapper");
  const resultBox = document.getElementById("result");
  const copyBtn = document.getElementById("copy-btn");

  resultWrapper.classList.remove("hidden");
  copyBtn.textContent = "📋 Copy Steps";

  if (isNaN(a) || isNaN(b) || isNaN(c)) {
    resultBox.innerHTML = "⚠️ Please enter valid numbers for a, b, and c.";
    copyBtn.classList.add("hidden");
    return;
  }

  if (a === 0) {
    resultBox.innerHTML = "⚠️ 'a' cannot be 0 in a quadratic equation.";
    copyBtn.classList.add("hidden");
    return;
  }

  copyBtn.classList.remove("hidden");

  const D = b * b - 4 * a * c;
  let steps = `<strong>Equation:</strong> ${a}x² + (${b})x + (${c}) = 0<br>`;
  steps += `<strong>1. Discriminant (D = b² - 4ac):</strong><br>`;
  steps += `D = (${b})² - 4(${a})(${c}) = <strong>${formatNumber(D)}</strong><br><br>`;

  if (D > 0) {
    const x1 = (-b + Math.sqrt(D)) / (2 * a);
    const x2 = (-b - Math.sqrt(D)) / (2 * a);
    steps += `<strong>2. Two Real & Distinct Roots:</strong><br>`;
    steps += `x = (-b ± √D) / 2a<br>`;
    steps += `x₁ = <strong>${formatNumber(x1)}</strong>, x₂ = <strong>${formatNumber(x2)}</strong>`;
  } else if (D === 0) {
    const x = -b / (2 * a);
    steps += `<strong>2. One Real & Equal Root:</strong><br>`;
    steps += `x = -b / 2a = <strong>${formatNumber(x)}</strong>`;
  } else {
    const realPart = formatNumber(-b / (2 * a));
    const imagPart = formatNumber(Math.sqrt(-D) / (2 * a));
    steps += `<strong>2. No Real Roots (Complex):</strong><br>`;
    steps += `x₁ = <strong>${realPart} + ${imagPart}i</strong><br>`;
    steps += `x₂ = <strong>${realPart} - ${imagPart}i</strong>`;
  }

  resultBox.innerHTML = steps;
}

function generatePractice() {
  const r1 = Math.floor(Math.random() * 11) - 5;
  const r2 = Math.floor(Math.random() * 11) - 5;
  const a = Math.random() < 0.7 ? 1 : 2;
  const b = -a * (r1 + r2);
  const c = a * r1 * r2;

  document.getElementById("a").value = a;
  document.getElementById("b").value = b;
  document.getElementById("c").value = c;

  document.getElementById("result-wrapper").classList.add("hidden");

  const banner = document.getElementById("practice-banner");
  banner.classList.remove("hidden");
  banner.innerHTML = `📝 <strong>Practice Problem Loaded:</strong><br>
    Solve <strong>${a}x² ${b >= 0 ? "+ " + b : "- " + Math.abs(b)}x ${c >= 0 ? "+ " + c : "- " + Math.abs(c)} = 0</strong> on paper, then click <strong>Solve Equation</strong> to check your answer!`;
}

// New Feature: Copies clean text solution to clipboard
function copySteps() {
  const textToCopy = document.getElementById("result").innerText;
  navigator.clipboard.writeText(textToCopy).then(() => {
    const copyBtn = document.getElementById("copy-btn");
    copyBtn.textContent = "✅ Copied to Clipboard!";
    setTimeout(() => {
      copyBtn.textContent = "📋 Copy Steps";
    }, 2000);
  });
}
