export const cart = [

]

export function addToCart(productId) {
    //check if product already exist in cart
    let matchingItem

    cart.forEach((cartItem) => {
        if (productId === cartItem.productId) {
            matchingItem = cartItem
        }
    })

    //if product exist in cart increase the quantity else add it to cart
    if (matchingItem) {
        matchingItem.quantity += 1
    } else {
        cart.push({
            productId: productId,
            quantity: 1
        })
    }
}