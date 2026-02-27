let products = [
    {id: "P01", name: "Laptop MacBook Pro M3", price: 2000, category: "Laptop", inStock: true},
    {id: "P02", name: "Chuột không dây logitech", price: 45, category: "Phụ kiện", inStock: true},
    {id: "P03", name: "Bàn phím cơ Keychron", price: 95, category: "Phụ kiện", inStock: false},
    {id: "P04", name: "Màn hình DelUltraSharp", price: 450, category: "Màn hình", inStock: true},
    {id: "P05", name: "Tai nghe Sony WH-1000XM5", price: 350, category: "Phụ kiện", inStock: true},
];

let findProducts = products.find(item => {
    item.id = "P03"
});
if(!findProducts) {
    console.log("Không tìm thấy sản phẩm");
} else {
    console.log(findProducts);
}

let prices = products.find(item => 
    item.price <= 0
);
if(prices !== 0) {
    console.log("Dữ liệu không hợp lệ");
} else {
    console.log("Phát hiện sản phẩm chưa cập nhật giá");
}

let catalogDisplay = [];
for(let i = 0; i < products.length; i++){
    catalogDisplay.push(`${products[i].name} - Giá: ${products[i].price} | Trạng thái: ${products[i].inStock ? "Còn hàng" : "Hết hàng"}`);
}
console.log(catalogDisplay);

