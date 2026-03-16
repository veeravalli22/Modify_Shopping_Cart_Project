const products = [
        {
          id: 12,
          name: "Rustic Restoration(Antique Gold) Crystal Chandelier ",
          price: 5999,
          image: "/shopping-project-1/images/12.png",
          slug: "bolanle-upholstered-armchair",
        },
        {
          id: 11,
          name: "Chandelier Golden Crystal Chandalier Ceiling Lamp Light",
          price: 3999,
          image: "/shopping-project-1/images/11.png",
          slug: "bolanle-upholstered-armchair",
        },
        {
          id: 3,
          name: "French Design Solid Teak Wood Luxurious Sofa",
          price: 745,
          image: "/shopping-project-1/images/3.png",
          slug: "jeses-minimore-modern-style-etta",
        },
        {
          id: 7,
          name: "Elegant luxury White And Golden Sofa",
          price: 15000,
          image: "/shopping-project-1/images/7.png",
          slug: "leston-wide-upholstered-fabric",
        },
        {
          id: 10,
          name: "Modern Wooden Sofa",
          price: 9999,
          image: "/shopping-project-1/images/10.png",
          slug: "jeses-minimore-modern-style-etta",
        },
        {
          id: 15,
          name: "Art Deco table lamp with fabric light",
          price: 699,
          image: "/shopping-project-1/images/15.png",
          slug: "bolanle-upholstered-armchair",
        },
        {
          id: 5,
          name: "Chandelier Led Ceiling Light ",
          price: 520,
          image: "/shopping-project-1/images/5.png",
          slug: "bolanle-upholstered-armchair",
        },
        {
          id: 9,
          name: 'Solid Wood Raj Centre Table',
          price: 1920,
          image: "/shopping-project-1/images/9.png",
          slug: "stephanny-275-wide-tufted-armchair",
        },
        
        {
          id: 1,
          name: "Hertfoid Upholstered Chair",
          price: 1120,
          image: "/shopping-project-1/images/1.png",
          slug: "hertfoid-upholstered-chair",
        },
        {
          id: 2,
          name: "Leston Wide Upholstered Fabrics",
          price: 1560,
          image: "/shopping-project-1/images/2.png",
          slug: "abingdon-upholstered-chair-swivel",
        },
        {
          id: 4,
          name: "JJeses Minimore Modern Style",
          price: 1150,
          image: "/shopping-project-1/images/4.png",
          slug: "jjeses-minimore-modern-style",
        },
        {
          id: 6,
          name: "Around Coffee Table",
          price: 111,
          image: "/shopping-project-1/images/6.png",
          slug: "jaqueze-upholstered-armchair",
        },
        {
          id: 8,
          name: 'Wooden Round Coffee Table with Lift Top – Bouclair',
          price: 610,
          image: "/shopping-project-1/images/8.png",
          slug: "stephanny-275-wide-tufted-armchair",
        },
        {
          id: 13,
          name: "Wooden Study Table",
          price: 2999,
          image: "/shopping-project-1/images/13.png",
          slug: "bolanle-upholstered-armchair",
        },
        {
          id: 14,
          name: "Wooden Study Table",
          price: 999,
          image: "/shopping-project-1/images/14.png",
          slug: "bolanle-upholstered-armchair",
        },
      ];
      let cart=[];
   
      function searchProducts(){
        let query = document.getElementById("search").value.toLowerCase();
        let filtered = products.filter(product=>{
          return product.name.toLowerCase().includes(query);
        });
        displayproducts(filtered);
      }

      function displayproducts(filtered=products){
        let productDiv=document.getElementById("products");
        productDiv.innerHTML = "";
        filtered.forEach((product) => {
            let productContainer=document.createElement("div");
            productContainer.classList.add("product");
            productContainer.innerHTML=`
                <img class="img1" src="${product.image}" alt="" />
                <p class="p1">${product.name}</p>
                <p class="p2">${product.price}</p>
                <button class="add" onclick="addToCard(${product.id})">Add to Card</button>
            `;
            productDiv.appendChild(productContainer);
        });
      }
      //addtoCard function ni use chesi products ni card lo ki add chestunam
      function addToCard(id){
        let selectedProduct=products.find((product) => product.id === id);
        let  existingItem =cart.find((item) => item.id === id);
        if(existingItem){
          existingItem.quantity++;
        }else{
          cart.push({ ...selectedProduct, quantity: 1 });
        }
        showToast();
        updateCart();
        
      }
      //products ni add card loki add cheste vatini update chestundhi
      function updateCart(){
        let cartDiv=document.getElementById("cart-c");
        cartDiv.innerHTML = "";

        let totalAmount = 0;

        if(cart.length===0){
            cartDiv.innerHTML="<p>Your cart is empty</p>"
            document.getElementById("total").textContent="Total:$0";
            localStorage.removeItem("cart");
            return;
        }
        cart.forEach((item, index)=>{
            let cartItem=document.createElement("div");
            cartItem.classList.add("cart-p");
            totalAmount += item.price * item.quantity;
            cartItem.innerHTML = `
                <img src="${item.image}" alt="${item.name}" />
                <p>${item.name} - ${item.price}</p>
                <input type="number" min="1" value="${item.quantity}" onchange="quantityUpdate(${index},this.value) "/>
                <button onclick="remove(${index})">Remove</button>
            `;
            cartDiv.appendChild(cartItem);
        });

        document.getElementById("total").textContent=`Total:${totalAmount}`;
        localStorage.setItem("cart", JSON.stringify(cart));
      }

      window.addEventListener("DOMContentLoaded", () => {
        const storedCart = localStorage.getItem("cart");
        if(storedCart){
          cart=JSON.parse(storedCart);
          updateCart();
        }
      });
      function remove(index){
        cart.splice(index, 1);
        updateCart();
      } 
      function quantityUpdate(index, quantity){
       cart[index].quantity=Math.max(1, quantity);
       updateCart();
      }
      displayproducts();
function toggleCart(){
  const cart=document.querySelector(".cart");
  const toggleBtn=document.getElementById("cart-toggle-btn");
  cart.classList.toggle("open");
  if(cart.classList.contains("open")){
    toggleBtn.textContent="❌";
  }
  else{
    toggleBtn.textContent="🛒";
  }
}

function showToast(){
  const toast = document.getElementById("toast");
  toast.classList.add("show");
  setTimeout(()=>{
    toast.classList.remove("show");
  },2000);
}