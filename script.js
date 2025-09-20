const products = [
{ name: "Mobile Phone", description: "Android Smartphone with Dual Camera", price: 1499 },
{ name: "Laptop", description: "Laptop with i7 processor", price: 3899 },
{ name: "Bluetooth Headphones", description: "Quality Wireless Headphones", price: 299 },
{ name: "Wireless Mouse", description: "Compact Mouse with Laser Sensor", price: 89 },
{ name: "24-inch Monitor", description: "Full HD LED Monitor", price: 699 },
{ name: "Mechanical Keyboard", description: "Backlit Gaming Keyboard", price: 349 },
{ name: "Smart TV", description: "55-inch 4K TV", price: 2190 },
{ name: "Security Camera", description: "Wireless Home Camera with Night Vision", price: 450 },
{ name: "Vacuum Cleaner Robotic", description: "Vacuum cleaner with phone control", price: 999 },
{ name: "Laser printer", description: "Black-and-white printer with Wi-Fi", price: 590 },
{ name: "Game console", description: "Console with two remotes", price: 1790 },
{ name: "Smart watch", description: "Sports watch with heart rate monitor", price: 490 },
{ name: "10-inch tablet", description: "Tablet with Android 13", price: 890 },
{ name: "Desk lamp", description: "LED lamp with dimming", price: 120 },
{ name: "Office chair", description: "Comfortable chair with back support", price: 499 },
{ name: "Computer backpack", description: "Waterproof bag with space for a laptop", price: 160 },
{ name: "Bluetooth speaker", description: "Portable speaker with 12-hour battery", price: 230 },
{ name: "Fast Charger", description: "20W Charger with USB-C Connection", price: 79 },
{ name: "Charging Cable", description: "High-quality 1.5-meter USB cable", price: 35 },
{ name: "Power Bank", description: "10,000mAh Portable Battery", price: 129 },
{ name: "Window Cleaner", description: "Electric Window Cleaner", price: 349 },
{ name: "Tami 4", description: "Hot/Cold Water Dispenser", price: 1190 },
{ name: "Microwave", description: "23-liter microwave with heating programs", price: 450 },
{ name: "Blender", description: "Powerful Blender for Making Smoothies", price: 299 },
{ name: "Coffee Machine", description: "Espresso Machine with Capsules", price: 699 },
{ name: "Steam iron", description: "Powerful iron with large water tank", price: 379 },
{ name: "Frying pot without oil", description: "Digital Air Fryer", price: 520 },
{ name: "Digital thermometer", description: "Forehead thermometer with display", price: 99 },
{ name: "Wardrobe", description: "2-door sliding wardrobe", price: 1290 }
];
const input = document.getElementById("NIS");
input.addEventListener("keyup", onKeyupFunc);

function onKeyupFunc(event) {
 
  const num = Number(event.target.value);
  const value = event.target.value;

//alert(event.target.value);

  if (!isNaN(num) && value.trim() !== "") {
    BldProdDiv(filterProductsPrice(num, products));
  //}
  //else if ((event.key !== "Backspace")&&(event.key !== "Delete")&&(value.trim() !== ""))
  //{ 
  //  alert('Please enter a numeric value')
  }    
}

function filterProductsPrice(price, arr)
{
  let newArr = arr.filter((item,i)=>{
    if ((item.price <= price) )
      return item
  });
  return newArr
}

function BldProdDiv(arr)
{
  //console.log(arr)     clearDiv();  document.getElementsByClassName("div");
    clearDiv();  
   let prdDiv;
   const divFullName = document.createElement("div");
  
  arr.forEach((item,i,arr)=>{
      prdDiv = document.createElement("div");
      prdDiv.className = "prdDivCls";
      prdDiv.style.display = "block";
      prdDiv.innerHTML = item.name+' '+item.description+' '+item.price;
      document.body.appendChild(prdDiv);
  });   
}

function clearDiv()
{
  const arr = document.getElementsByClassName("prdDivCls");
  for (let i=arr.length-1;i>=0;i--)
  {
    document.body.removeChild(arr[i]);
  }
}