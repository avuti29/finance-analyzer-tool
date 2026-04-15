function generateReport() {

  let revenue = Number(document.getElementById("revenue").value);
  let cost = Number(document.getElementById("cost").value);
  let report = document.getElementById("report");

  if (isNaN(revenue) || isNaN(cost) || revenue <= 0) {
    report.innerText = "Please enter valid financial data";
    return;
  }

  let profit = revenue - cost;
  let profitMargin = (profit / revenue) * 100;
  let costRatio = (cost / revenue) * 100;

  report.innerHTML =

    "1. Overall performance summary:<br>" +
    "The company generated revenue of INR " + revenue +
    " with total costs of INR " + cost +
    ", resulting in a net profit of INR " + profit + ".<br><br>" +

    "2. Profitability analysis:<br>" +
    "The profit margin stands at " + profitMargin.toFixed(2) +
    "% indicating " + (profitMargin > 20 ? "strong" : "moderate") +
    " operational efficiency.<br><br>" +

    "3. Cost structure analysis:<br>" +
    "Costs account for " + costRatio.toFixed(2) +
    "% of revenue, reflecting " +
    (costRatio > 80 ? "high pressure on margins." : "controlled expense structure.") +
    "<br><br>" +

    "4. Key insights & recommendations:<br>" +
    (profitMargin < 15
      ? "Improve pricing strategy and reduce operational costs to strengthen margins."
      : "Maintain cost discipline and explore scalable growth opportunities.");
}