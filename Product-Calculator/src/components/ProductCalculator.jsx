function ProductCalculator() {
    const productName = "Laptop";
    const productPrice = 1500000;
    const productQuantity = 5;

    return (
        <>
            <h1>{productName}</h1>
            <h2>{productPrice}</h2>
            <h3>{productQuantity}</h3>
        </>  
    )
}
export default ProductCalculator;