import { basket, calculatBasketQuantity, getmatchingFood, calculatToatlBasketPrice, CalculateDiliveryFee, grantTotal, updateBasketQuantity, placeOrder, renderBasketPage } from "../DATA/basket.js";
import { items } from "../DATA/products.js";
renderBasketPage();
 function renderBasket() {
  let basketHTML = document.querySelector('.js-items-loader');
let holderHtml = ``;
let matchingFood;

basket.forEach(basketItem => {
  matchingFood = getmatchingFood(basketItem);
  
  holderHtml += `
  <div class="item-container">
          <div class="image-container">
            <img src="${matchingFood.image}" class="food-image">
          </div>
          <div class="item-properties-container">
            <div class="item-property">
              <div>Name:</div>
              <div class="food-name">${matchingFood.name}</div>
            </div>
            <div class="item-property">
              <div>Quantity:</div>
              <div class="food-quantity">${basketItem.quantity}</div>
            </div>
            <div class="item-property">
              <div>Price:</div>
              <div class="food-price">${matchingFood.price} FCFA</div>
            </div>
            <div class="button-container item-property">
              <div>
              <input class="input-quantity js-input">
              </div>
              <div>
              
                <button class="button-delate js-update-quantity" data-food-id="${basketItem.id}">
                  Update
                </button>
              </div>
            </div>
          </div>
        </div>
  `;
});
basketHTML.innerHTML = holderHtml;
const newButton = document.querySelectorAll('.js-update-quantity');
updateBasketQuantity(newButton, renderBasket, RenderPrices);
}

renderBasket();
export function RenderPrices() {
const basketQuantityHTML = document.querySelector('.js-basket-quantity');
basketQuantityHTML.innerHTML = calculatBasketQuantity();
const totalFoodPrice = document.querySelector('.js-total-food-price');
totalFoodPrice.innerHTML = `${calculatToatlBasketPrice()} FCFA`;
const deliveryFeeHTML = document.querySelector('.js-delivery-fee');
deliveryFeeHTML.innerHTML = `${CalculateDiliveryFee()} FCFA`;
const grantTotalHTML = document.querySelector('.js-grand-total');
grantTotalHTML.innerHTML = `${grantTotal()} FCFA`;
}
RenderPrices();
placeOrder();


