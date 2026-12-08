(function () {
  document.addEventListener("DOMContentLoaded", function () {
    var tabs = document.querySelectorAll(".charges-table__tab");
    var headTitle = document.getElementById("chargesTableHeadTitle");
    var tbody = document.getElementById("chargesTableBody");

    var chargesData = {
      stock: {
        title: "Stock Investments (Delivery)",
        rows: [
          ["Transaction Charges", "NSE: 0.003070% <em>BSE*: As per the stock group (Buy/Sell)</em>"],
          ["STT (Securities Transaction Tax)", "0.10% <em>(Buy/Sell)</em>"],
          ["GST", "18% <em>on (Brokerage + Txn Charges)</em>"],
          ["Stamp Duty Charges", "0.015% <em>(Buy)</em>"],
          ["SEBI Charges", "₹10 / Crore"]
        ]
      },
      intraday: {
        title: "Intraday Trading",
        rows: [
          ["Transaction Charges", "NSE: 0.003070% <em>BSE*: As per group (Sell side)</em>"],
          ["STT (Securities Transaction Tax)", "0.025% <em>(Sell side)</em>"],
          ["GST", "18% <em>on (Brokerage + Txn Charges)</em>"],
          ["Stamp Duty Charges", "0.003% <em>(Buy)</em>"],
          ["SEBI Charges", "₹10 / Crore"]
        ]
      },
      futures: {
        title: "Futures (F&O)",
        rows: [
          ["Transaction Charges", "NSE: 0.00173% <em>BSE: 0.0005% (Buy/Sell)</em>"],
          ["STT (Securities Transaction Tax)", "0.02% <em>(Sell side)</em>"],
          ["GST", "18% <em>on (Brokerage + Txn Charges)</em>"],
          ["Stamp Duty Charges", "0.002% <em>(Buy)</em>"],
          ["SEBI Charges", "₹10 / Crore"]
        ]
      },
      options: {
        title: "Options (F&O)",
        rows: [
          ["Transaction Charges", "NSE: 0.035% <em>(on Premium) | BSE: 0.0325%</em>"],
          ["STT (Securities Transaction Tax)", "0.10% <em>on Premium (Sell side) / 0.125% on Exercised</em>"],
          ["GST", "18% <em>on (Brokerage + Txn Charges)</em>"],
          ["Stamp Duty Charges", "0.003% <em>(Buy)</em>"],
          ["SEBI Charges", "₹10 / Crore"]
        ]
      }
    };

    if (tabs.length > 0) {
      tabs.forEach(function (tab, index) {
        tab.addEventListener("click", function () {
          tabs.forEach(function (other) {
            other.classList.remove("is-active");
            other.setAttribute("aria-selected", "false");
          });
          tab.classList.add("is-active");
          tab.setAttribute("aria-selected", "true");

          var key = tab.getAttribute("data-tab");
          if (!key) {
            var keys = ["stock", "intraday", "futures", "options"];
            key = keys[index] || "stock";
          }
          var data = chargesData[key] || chargesData.stock;

          if (headTitle) {
            headTitle.textContent = data.title;
          }
          if (tbody) {
            var html = "";
            data.rows.forEach(function (row) {
              html += "<tr><td>" + row[0] + "</td><td>" + row[1] + "</td></tr>";
            });
            tbody.innerHTML = html;
          }
        });
      });
    }
  });
})();
