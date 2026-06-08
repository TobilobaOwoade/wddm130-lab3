var orderCount = 0;
var totalQuantityOrdered = 0;
var totalRevenue = 0;

function getPrice(productType) {
    var price = 0;

    if (productType === "Laptop") {
        price = 1000;
    } else if (productType === "Tablet") {
        price = 600;
    } else if (productType === "Phone") {
        price = 400;
    }

    return price;
}

function calculateDiscount(subTotal, quantity, promoCode) {
    var discount = 0;

    if (quantity >= 3) {
        discount = discount + (subTotal * 0.10);
    }

    if (promoCode.toUpperCase() === "SAVE20") {
        discount = discount + 20;
    }

    return discount;
}

function calculateFinalTotal(subTotal, discount) {
    var taxRate = 0.13;
    var amountAfterDiscount = subTotal - discount;
    var tax = amountAfterDiscount * taxRate;
    var finalTotal = amountAfterDiscount + tax;

    return finalTotal;
}

function validatewithRegExp(regExp, value) {
    return regExp.test(value);
}

function addOrder() {
    var customerName = document.getElementById("cname").value.trim();
    var productType = document.getElementById("ptype").value;
    var quantityValue = document.getElementById("qty").value.trim();
    var promoCode = document.getElementById("pcode").value.trim();
    var postalCode = document.getElementById("postal").value.trim();
    var phoneNumber = document.getElementById("phone").value.trim();

    var errors = "";
    var nameHasLetter = false;
    var quantity = Number(quantityValue);

    var postalPattern = /^[A-Za-z]\d[A-Za-z]\s\d[A-Za-z]\d$/;
    var phonePattern = /^(\(\d{3}\)|\d{3})(\s|-)?\d{3}(\s|-)?\d{4}$/;

    for (var i = 0; i < customerName.length; i++) {
        if (customerName.charAt(i) !== " ") {
            nameHasLetter = true;
        }
    }

    if (customerName === "" || nameHasLetter === false) {
        errors = errors + "<p class='error'>Customer name cannot be empty or spaces only.</p>";
    } else if (customerName.length < 2) {
        errors = errors + "<p class='error'>Customer name must be at least 2 characters.</p>";
    }

    if (quantityValue === "") {
        errors = errors + "<p class='error'>Quantity is required.</p>";
    } else if (quantity % 1 !== 0) {
        errors = errors + "<p class='error'>Quantity must be a whole number.</p>";
    } else if (quantity < 1) {
        errors = errors + "<p class='error'>Quantity must be at least 1.</p>";
    }

    if (!validatewithRegExp(postalPattern, postalCode)) {
        errors = errors + "<p class='error'>Postal code must be in Canadian format. Example: A1B 3X7.</p>";
    }

    if (!validatewithRegExp(phonePattern, phoneNumber)) {
        errors = errors + "<p class='error'>Phone number must be valid. Example: 123-456-7890, 123 456 7890, or (123)-456-7890.</p>";
    }

    if (errors !== "") {
        document.getElementById("message").innerHTML = errors;
        return false;
    }

    var unitPrice = getPrice(productType);
    var subTotal = unitPrice * quantity;
    var discount = calculateDiscount(subTotal, quantity, promoCode);
    var finalTotal = calculateFinalTotal(subTotal, discount);

    orderCount = orderCount + 1;
    totalQuantityOrdered = totalQuantityOrdered + quantity;
    totalRevenue = totalRevenue + finalTotal;

    document.getElementById("orderTableBody").innerHTML =
        document.getElementById("orderTableBody").innerHTML +
        "<tr>" +
            "<td>" + orderCount + "</td>" +
            "<td>" + customerName + "</td>" +
            "<td>" + productType + "</td>" +
            "<td>" + quantity + "</td>" +
            "<td>$" + subTotal.toFixed(2) + "</td>" +
            "<td>$" + discount.toFixed(2) + "</td>" +
            "<td>$" + finalTotal.toFixed(2) + "</td>" +
        "</tr>";

    document.getElementById("message").innerHTML = "<p class='success'>Order added successfully.</p>";

    updateSummary();

    document.forms["custform"].reset();

    return false;
}

function updateSummary() {
    document.getElementById("totalOrders").innerHTML = orderCount;
    document.getElementById("totalQuantity").innerHTML = totalQuantityOrdered;
    document.getElementById("totalRevenue").innerHTML = totalRevenue.toFixed(2);
}