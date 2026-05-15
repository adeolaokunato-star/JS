const product = {price: 3000, inStock: true}
if(!product.inStock){
console.log("Out of stock")
}else if(product.price > 1000){
console.log("Expensive")
}
else {
console.log("Affordable")
}
