function findProduct() {
    const input = document.getElementById("search").value.toLowerCase();
    const result = document.getElementById("result");

    const product = products.find(p =>
        p.code.toLowerCase() === input ||
        p.name.toLowerCase() === input
    );

    if (!product) {
        result.innerHTML = "Product not found";
        return;
    }

    result.innerHTML = `
        <p><strong>Product:</strong> ${product.name}</p>
        <p><strong>Total Cost:</strong> ${product.totalCostEGP} EGP</p>
        <p><strong>Selling Price:</strong> ${product.sellingPriceEGP} EGP</p>
        <p><strong>Profit:</strong> ${product.profitEGP} EGP</p>
        <p><strong>Your Share:</strong> ${product.yourShareEGP} EGP</p>
        <p><strong>Partner Share:</strong> ${product.partnerShareEGP} EGP</p>
    `;
}
