// app.js -- CampusMart (Buoi 6)

function lineTotal(p) {
  return p.price * p.qty;
}

function inventoryValue(list) {
  return list.reduce(function(sum, p) {
    return sum + lineTotal(p);
  }, 0);
}

function stockLevel(qty) {
  if (qty >= 5) return "Du";
  if (qty >= 2) return "Sap het";
  return "Can nhap";
}

function findProductBySku(list, sku) {
  return list.find(function(p) { return p.sku === sku; });
}

function countByCategory(list, categoryId) {
  return list.filter(function(p) { return p.category_id === categoryId; }).length;
}

console.log(inventoryValue(products));
console.log(stockLevel(10), stockLevel(3), stockLevel(1));

function updateStats() {
  var el = document.querySelector("#stats");
  if (!el) return;
  var total = inventoryValue(products);
  el.textContent = "So san pham = " + products.length + "\nTong gia tri kho = " + total;
}

function attachStockBadges() {
  var cards = document.querySelectorAll(".cm-card");
  cards.forEach(function(card) {
    var p = findProductBySku(products, card.dataset.sku);
    if (!p) return;
    var badge = document.createElement("p");
    badge.className = "cm-stock";
    badge.textContent = stockLevel(p.qty);
    card.appendChild(badge);
  });
}

categories.forEach(function(cat) {
  var subset = products.filter(function(p) { return p.category_id === cat.id; });
  console.log(cat.name, subset.length, inventoryValue(subset));
});

updateStats();
attachStockBadges();
