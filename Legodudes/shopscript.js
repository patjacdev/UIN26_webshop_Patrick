document.getElementById("cart-button").addEventListener("click", function() {
    document.getElementById("cart").classList.toggle("hidden")
})

//Funksjon for produktopplisting:
function fetchProducts(){
    let productHTML = ""
                                //Template literals
                                //bilde må byttes ut
                                //
    products.map(p => productHTML += `<article class="product-card">
                <img src="website_images/PROD_${p.imagefile}" alt="${p.title}" />
                <a href="#">${p.category}</a>
                <h3>${p.title}</h3>
                <p>Kr.${p.price},-</p>
                <button onClick="addToCart(${p.prodid})">Legg til Handlevogn</button>
            </article>` )
    document.getElementById("product-list").innerHTML = productHTML
}
fetchProducts()

//Generer handlevogn (Vi lager et nytt sett av unike verdier av cart og lager en array av settet med unike ID-ER)
function showCart() {
    //Unike produkter
    let uniqueItems = new Set(cart)
    //Spread = ... (Sprer ut , separerte innhold)
    let uniqeArray = [...uniqueItems]
    //Oversikt over antall per produkt
    let cartItems = []
    // Dette er grunnlaget for mye av koden
    uniqeArray.map(item => {
        cart.filter(i => i === item).length
        cartItems.push({prodid: item, quantity: cart.filter(i => i === item).length})
    })
    //Gå gjennom CartItems for å lage HTML til handlekurven og regne ut totalpris
    let cartHTML = ""
    let totalprice = 0
    cartItems.map(ci => {
        //Hente produktinformasjon
        //bruker lett fordi mye skal endres
        //ci = cartitems
        let product = products.find(i => i.prodid === ci.prodid)
        //Skrive ut HTML 
        //${} - dynamisk løsning
        //lager ID inne på index.html cart.items
        cartHTML += `<tr>
                    <td class="title">${product.title}</td>
                    <td class="price">${product.price}</td>
                    <td class="quantity">${ci.quantity}</td>
                    <td class="delete"><button onClick="deleteFromCart(${product.prodid})">X</button></td>
                </tr>`
        //Summere totalpris
        //+= betyr legge til
        totalprice += Number(product.price) * Number(ci.quantity)
    })

    if (cart.length === 0) {
        cartHTML += "<tr><td>Inge varer i handlevognen.</td></tr>"
    }
    //oppdater HTML elementer
    document.getElementById("cart-items").innerHTML = cartHTML
    document.getElementById("total-price").innerHTML = totalprice
    document.getElementById("cart-quantity").innerHTML = cart.length

}
// Slette fra handlevogn
function deleteFromCart(prodid) {
    let deleteIndex = cart.indexOf(prodid)
    if(deleteIndex > - 1) {
        cart.splice(deleteIndex, 1)
    }
    //oppdatere handlevogn utskrift
    showCart()
}

//Legg til i handlevogn
function addToCart(prodid) {
    console.log("Legg til produkt med id: " + prodid)
    cart.push(prodid)
    console.log(cart)

    //oppdater handlevisning:
    showCart()
}