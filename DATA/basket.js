  import { items } from "./products.js";


  export function renderBasketPage() {
    const pageHTML = document.querySelector('.js-main-conatiner');
    pageHTML.innerHTML = `
    <div class="basket-title">
        <div class="title-text">My Food Basket</div>
      </div>
      <div class="total-container">
        <div class="order-title">Order Summary</div>
        <div class="list-totals">
          <div class="total-type">
            <div> Total Quantity</div>
            <div >:</div>
            <div class="left-side-quantity js-basket-quantity">0</div>
          </div>
          <div class="total-type">
            <div>SubTotal </div>
            <div>:</div>
            <div class="left-side-subtotal js-total-food-price">0 FCFA</div>
          </div>
          <div class="total-type">
            <div>
              Delivery Fee 
            </div>
            <div>:</div>
            <div class="left-side-fee js-delivery-fee">
              0 FCFA
            </div>
          </div>
          <div class="total-type">
            <div>
              GRAND TOTAL
            </div>
            <div>:</div>
            <div class="left-side-grand js-grand-total">
              0 FCFA
            </div>
          </div>
          <div class="usre-locatio-container">
            <input class="user-loaction js-user-location" placeholder="Please Enter Your Location">
          </div>
          <div class="js-wrong-input error-message"> 
           
          </div>
          <div class="button-order-container">
            <div class="js-button-order">
                <button class="order-button js-order-button">
                  ORDER NOW
                </button>
            </div>
          </div>
        </div>
      </div>
      
      <div class="basket-items-main-container js-items-loader">

      </div>
    `;
  }
  
  export const basket = JSON.parse(localStorage.getItem('basket')) || [];


 export function calculatBasketQuantity() {
      let basketQuantity = 0;
      basket.forEach((item) => {
        basketQuantity += item.quantity;
      })
      
      return basketQuantity;
    }
 export function addToBasket(foodId){let matchingItem;
      basket.forEach((basketItem) => {
        if(foodId === basketItem.id){
          matchingItem = basketItem 
        }
      });
      if(matchingItem){
        matchingItem.quantity += 1;
      }
      else{
        basket.push({
        id:  foodId,
        quantity: 1
        });
      }
    }
   export function getmatchingFood(basketItem){
    let matchingFood;
    items.forEach((item) => {
      if(item.id === basketItem.id){
        matchingFood = item;
      }
    }) 
    return matchingFood;
  }
    export function calculatToatlBasketPrice() { 
      let totalPrice = 0;
      basket.forEach((basketItem) => {
        let matchingFood;
       matchingFood = getmatchingFood(basketItem)
    if(matchingFood){
      totalPrice += matchingFood.price * basketItem.quantity;
    }
        
      })
      return totalPrice;
      
    }
   export  function CalculateDiliveryFee(){
      let deliveryfee = 0;
      let divident  = calculatToatlBasketPrice() / 8000;
      if (divident < 1 && divident != 0){
        deliveryfee += 1000;
      } else {
        divident = Math.round(divident);
        for (let i = 1; i<= divident; i++ ){
          if (i === 1){
            deliveryfee += 1000;
          } else{
            deliveryfee += 500;
          }
        }
      }
      return deliveryfee;
    }
 export   function grantTotal(){
      return calculatToatlBasketPrice() + CalculateDiliveryFee();
    }
    

   export  function updateBasketQuantity(upadateButton, renderBasket, RenderPrices){
    
      upadateButton.forEach((button) => {
        
        button.addEventListener('click', (basketItem) => {
          const element = button.closest('.item-container');
            const InputHtml = element.querySelector('.js-input');
            const foodId = button.dataset.foodId
            let matchingFood;
            basket.forEach((basketItem) => {
              
            if(basketItem.id === foodId){
              matchingFood = basketItem;
            }
          })
          if(!InputHtml.classList.contains('active')){
            
            InputHtml.classList.add('active');
            InputHtml.value = matchingFood.quantity
            return;
          } 
          let newQuantity = Number(InputHtml.value);
          
          
          basket.forEach((basketItem) => {
            if(basketItem.id === foodId){
              matchingFood = basketItem;
            }
            
            
              if(matchingFood){
                matchingFood.quantity = newQuantity;
                
              }
                
                InputHtml.classList.remove('active');
               
              
          
          })
          if(matchingFood.quantity === 0){
            const index = basket.findIndex(item => item.id === foodId);
            basket.splice(index, 1);
            
          }
          localStorage.setItem('basket', JSON.stringify(basket));
          RenderPrices();
          renderBasket();
                
        })
      })
    }
    export function placeOrder(){
      let id;
      const button = document.querySelector('.js-order-button');
      button.addEventListener('click', () =>{
        clearTimeout(id);
        const orderedLocationHTML = document.querySelector('.js-user-location');
        const orderedLocation = orderedLocationHTML.value
        if (basket.length === 0){
           const ErroHtml = document.querySelector('.js-wrong-input');
          let errorMessage = ` <div>Can't Place Order Of an Empty basket</div>`;
          ErroHtml.innerHTML = errorMessage;
          
          id = setTimeout(() =>{
            errorMessage = '';
            ErroHtml.innerHTML = errorMessage;
          }, 2000);
          
        } else if (orderedLocation === ''){
          const ErroHtml = document.querySelector('.js-wrong-input');
          let errorMessage = ` <div>please Enter you location</div>`;
          ErroHtml.innerHTML = errorMessage;
          
          id = setTimeout(() =>{
            errorMessage = '';
            ErroHtml.innerHTML = errorMessage;
          }, 2000);
        } else{
          let foodOrderData = '';
          let matchingFood;
          basket.forEach((basketItem) =>{
            items.forEach((item) =>{
              if(basketItem.id === item.id){
                matchingFood = item;
              }
            })
            let foodimage = window.location.origin + "/" + matchingFood.image;
             foodOrderData += `${foodimage} \n
Food Name : ${matchingFood.name}Food Price : ${matchingFood.price }Quantity: ${basketItem.quantity}
              
              `
              
          })
          const buttonHTML = document.querySelector('.js-button-order');
          const phoneNumber = 237651786051;
          let finalData = `Greetings Please I Wish To Order This, Can You Provide Me With Your Payment Method Thanks 
          ${foodOrderData}
          Total Food Price : ${calculatToatlBasketPrice()} 
          Delivery Fee : ${CalculateDiliveryFee()},
          GRAND TOTAL : ${grantTotal()}
          Location: ${orderedLocation}`;
          const EndCodedData = encodeURIComponent(finalData);
        
          //

          window.location.href = `whatsapp://send?phone=${phoneNumber}&text=${EndCodedData}`;
          
          setTimeout(() =>{
            window.open(`https://wa.me/${phoneNumber}?text=${EndCodedData}`, '_blank');
          }, 1000);
          /*
           buttonHTML.innerHTML =`<a href="whatsapp://send?phone=${phoneNumber}&text=${EndCodedData} >
                <button class="order-button js-order-button">
                  ORDER NOW
                </button>
              </a>`;
              */
             setTimeout(() => {
              orderedLocationHTML.value = '';
          localStorage.removeItem('basket');
          renderBasketPage();
             }, 3000);
          
          

        }
        
      });
    }
  /*[
  
  {
    name: 'Achu & Yellow Soup',
    image: 'dishes-image/achu1.jpg',
    price: 2500,
    quantity: 2
  },
  {
    name: 'WaterFufu & Eru',
    image: 'dishes-image/waterfufu_eru.jpg',
    price: 1800,
    quantity: 3
  },
  {
    name: 'Ndole & Yam',
    image: 'dishes-image/ndolle-yam.jpg',
    price: 1500,
    quantity: 1
  },
  {
    name: 'Meat Soup & Ripe Plantains',
    image: 'dishes-image/meat-soup.jpg',
    price: 2300,
    quantity: 2
  },
  {
    name: 'Grilled Fish & Dodo',
    image: 'dishes-image/grill-fish.jpg',
    price: 3000,
    quantity: 4
  },
  {
    name: 'Koki & Ripe Plantains',
    image: 'dishes-image/koki.jpg',
    price: 1000,
    quantity: 5
  }
  
]*/;
