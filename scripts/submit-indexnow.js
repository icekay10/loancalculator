const payload = {
  host: "www.loancalculatorplanner.com", // Your domain WITHOUT https://
  key: "116ae2da00b347919387609cb4c5e5c4", // ← Replace with your 64-character hex key
  keyLocation: "https://www.loancalculatorplanner.com/116ae2da00b347919387609cb4c5e5c4.txt", // ← Full URL to your key file
  urlList: [
    "https://www.loancalculatorplanner.com/",
    "https://www.loancalculatorplanner.com/30-year-vs-15-year-mortgage-the-true-cost-difference-explained/",
    "https://www.loancalculatorplanner.com/about/",
    "https://www.loancalculatorplanner.com/calculating-the-true-cost-of-borrowing-beyond-the-monthly-payment/",
    "https://www.loancalculatorplanner.com/contact/",
    "https://www.loancalculatorplanner.com/free-loan-calculator/",
    "https://www.loancalculatorplanner.com/how-to-use-your-amortization-schedule-to-pay-off-your-loan-faster/",
    "https://www.loancalculatorplanner.com/privacy-policy/",
    "https://www.loancalculatorplanner.com/the-loan-application-toolkit-essential-documents-you-need-to-prepare/",
    "https://www.loancalculatorplanner.com/the-ultimate-guide-to-student-loan-refinancing-when-to-make-the-move/",
    "https://www.loancalculatorplanner.com/understanding-piti-how-your-mortgage-payment-is-really-calculated/",
    "https://www.loancalculatorplanner.com/universal-loan-calculator/",
    "https://www.loancalculatorplanner.com/when-to-use-a-home-equity-loan-vs-a-personal-loan-for-renovation/"
  ]
};

fetch("https://www.bing.com/indexnow", {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(payload)
})
  .then(response => console.log("Response Status:", response.status))
  .catch(error => console.error("Network Error:", error));