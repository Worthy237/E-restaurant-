import { Card } from "../DATA/advert.js";

const CartHtml = document.querySelector('.first-section-js');
let htmlHolder = '';
Card.forEach((advertItem, index)=> {
  const delay = index * 0.3;
  htmlHolder += `
  <div class="slide" style="animation-delay: ${delay}s">
    <div class="track">
      <img src="${advertItem.image1}">
      <img src="${advertItem.image2}">
      <img src="${advertItem.image3}">
    </div>
  </div>
  <div class="text-section text-section${advertItem.numb}">
    <div>
      ${advertItem.pretext} 
    </div>
    <div>
      ${advertItem.text}
    </div>
  </div>
  
  `;
})
console.log(htmlHolder);
//console.log(CartHtml.innerHTML);
CartHtml.innerHTML = htmlHolder;