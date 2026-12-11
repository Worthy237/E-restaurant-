import { items } from "../DATA/products.js";
export function searchEngine(searchWord) {
  const newCart = [];
  if (searchWord === ''){
    return items
  }
  items.forEach((item) =>{
    item.keywords.forEach((word) => {
      if (word.trim().toLowerCase() === searchWord.trim().toLocaleLowerCase()){
        newCart.push(item);
      }
    })
  })
  if (newCart.length === 0){
    return 'Sorry Item Not Availeble Now!';
  } else {
    console.log(newCart);
    return newCart;
  }
}
  