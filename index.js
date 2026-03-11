import menuArray from "./data.js"

let order = [];
document.addEventListener("click", function(e){
    if (e.target.dataset.add) {
        // console.log(e.target.dataset.id);
        const selectedItem = menuArray.find(function(item) {
           return item.id === Number(e.target.dataset.add)
        })
        order.push(selectedItem);
        document.getElementById("order_section").innerHTML = renderOrder();
    }
    if (e.target.dataset.remove) {
        order = order.filter(function(n) {
            return n.id !== Number(e.target.dataset.remove)
        })
        document.getElementById("order_section").innerHTML = renderOrder();
    }
    // if (e.target.dataset.complete)
    if (e.target.closest('[data-complete]')) {
        console.log("clicked complete")
        // document.getElementById("payment_modal").classList.add("show");
        // document.getElementById("overlay").classList.add("show");
        // modal.classList.remove("hidden");
        // overlay.classList.remove("hidden");

        modal.classList.add("show");
        overlay.classList.add("show");
    }
})

document.getElementById("payment_form").addEventListener("submit", function(e) {
    e.preventDefault();

    const formData = new FormData(e.target);
    const name = formData.get("name");

    // document.getElementById("payment_modal").classList.remove("show")
    // document.getElementById("overlay").classList.remove("show")
        modal.classList.remove("show");
        overlay.classList.remove("show");

        // modal.classList.add("hidden");
        // overlay.classList.add("hidden");

    order = [];

    document.getElementById("order_section").innerHTML = `<p class="thanks">Thanks, ${name}! Your order is on its way!</p>`
})

function getMenuHTML() {
    return menuArray.map(function (item) {
       return `<div class="main_item">
                    <div class="item_container">
                        <p class="emoji">${item.emoji}</p>
                    <div class="name_ingr_price-container">
                        <h2 class="item_name">${item.name}</h2>
                        <p class="item_ingr">${item.ingredients.join(", ")}</p>
                        <p class="item_price">$${item.price}</p>
                    </div>
                    </div>
                    <button data-add="${item.id}" class="add_btn">+</button>
                </div>`
    }).join("")
}

function renderOrder () {
    const totalPrice = order.reduce((accumulator, currentValue) => {
        return accumulator + currentValue.price;
    }, 0);
    const itemsHTML = order.map(function (item) {
        return `<div class="order_item">
                        <div class="n_rem_cont">
                            <p class="order_item-name">${item.name}</p>
                            <button data-remove=${item.id} class="remove_item">remove</button>
                        </div>
                        <p class="order_price">$${item.price}</p>
                    </div>`
    }).join("");
    return `<div class="order_container">
                    <h3 class="order_header">Your order</h3>
                    ${itemsHTML}
                    <div class="total_price-container">
                        <div class="price_sum-container">
                            <h3 class="total">Total price:</h3>
                            <p class="total-price">$${totalPrice}</p>
                        </div>
                        <button data-complete="true" class="complete_order">Complete order</button>
                    </div>
                </div>`
}

document.getElementById("menu_section").innerHTML = getMenuHTML();

const overlay = document.getElementById("overlay");
const modal = document.getElementById("payment_modal");

overlay.addEventListener("click", function () {
    // modal.classList.remove("show");
    // overlay.classList.remove("show");
        modal.classList.remove("show");
        overlay.classList.remove("show");

        // modal.classList.add("hidden");
        // overlay.classList.add("hidden");
})
