import { basket, calculatBasketQuantity, addToBasket } from "../DATA/basket.js";
import { items } from "../DATA/products.js";
import { searchEngine } from "./search.js";
renderMenu(items);
function renderMenu(items) {
  renderBasketQuantity();
  let savedBasket = JSON.parse(localStorage.getItem('basket'));
  let Html = document.querySelector('.main-div-js');
  let itemHTML = '';

  items.forEach(Dishes => {
    itemHTML += `
      <div class="item-container">
          <div>
            <img src="${Dishes.image}" class="item-mage">
          </div>
          <div class="properties-container js-item-properties-container">
            <div>
              ${Dishes.name}
            </div>
            <div>
              ${Dishes.price} FCFA
            </div>
            <div class="js-added-to-basket added-to-basket">
            <div class="js-added"></div>
            </div>
            <div class="button-container">
              <button class="add-to-card-button js-add-to-basket" data-item-id="${Dishes.id}">
                Add to Basket
              </button>
            </div>
          </div>
      </div>
      
      
      
    `;

  });
  Html.innerHTML = itemHTML;


  const buttons = document.querySelectorAll('.js-add-to-basket')
    buttons.forEach((item) =>{
      let setTimeoutid = '';
      item.addEventListener( 'click', (food) => {
        const foodId = item.dataset.itemId;
        addToBasket(foodId);
        
        
        localStorage.setItem('basket', JSON.stringify(basket));
        
        renderBasketQuantity();
        const element = item.closest('.js-item-properties-container');
        // the .closest finds the clossest element n the claas above
        const messageHTML = element.querySelector('.js-added-to-basket');
        // the element is used here to get the element of the axerct item
        const addMessage = element.querySelector('.js-added')
          addMessage.innerHTML = 'Added To Basket'
        messageHTML.classList.add('added-active'); // add class
        clearTimeout(setTimeoutid);// claer any existing timeout
        
        setTimeoutid = setTimeout(()=>{ // start time out
          messageHTML.classList.remove('added-active');
          addMessage.innerHTML = '';
        }, 2000);
        
        
      })
      
    })

    function renderBasketQuantity(){
      let basketQuantityHTML = document.querySelector('.js-basket-quantity');
        basketQuantityHTML.innerHTML = calculatBasketQuantity();
    
    }
  

} 
const inputHTML =   document.querySelector('.js-search-input');
  const buttonHtml = document.querySelector('.js-search-button');
  buttonHtml.addEventListener('click', () =>{
    
  const searchedItems = searchEngine(inputHTML.value);
  console.log(searchedItems);
  if (searchedItems === 'Sorry Item Not Availeble Now!'){
    let ErrorHtml = document.querySelector('.main-div-js');
    ErrorHtml.innerHTML = `<div class="Search-not-found"> ${searchedItems} </div>`
    
  } else {
    renderMenu(searchedItems);
  }
  
  })
  