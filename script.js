

var productNameInput = document.getElementById("productName")
var productPriceInput = document.getElementById("productPrice");
var productCategoryInput = document.getElementById("productCategory")
var productQuantityInput = document.getElementById("productQunt")
var productDescInput = document .getElementById("productDesc")
var productId = document.getElementById("productID")
var addBtn =document.getElementById("addBtn")
var search = document.getElementById("search")
var alertName = document.getElementById("alertName")
var alertPrice = document.getElementById("alertPrice")
var alertQuantity = document.getElementById("alertQuantity")
var alertID = document.getElementById("alertID")


/* validation */
var limit=/^[a-zA-Z]{3,8}$/
var limit_price=/^[0-9]{1,3}$/

 productNameInput.onkeyup=function() {
    if(!limit.test(productNameInput.value)){
        
        addBtn.classList.add('disabled')
        productNameInput.classList.remove('is-valid')
        productNameInput.classList.add('is-invalid')
        alertName.classList.remove('d-none')
        alertName.classList.add('d-block')

    }
    else{
        addBtn.classList.remove('disabled')
        productNameInput.classList.remove('is-invalid')
        productNameInput.classList.add('is-valid')
        alertName.classList.remove('d-block')
        alertName.classList.add('d-none')
    }
}

productPriceInput.onkeyup=function() {
    if(!limit_price.test(productPriceInput.value)){
        
        addBtn.classList.add('disabled')
        productPriceInput.classList.remove('is-valid')
        productPriceInput.classList.add('is-invalid')
        alertPrice.classList.remove('d-none')
        alertPrice.classList.add('d-block')
    }
    else{
        addBtn.classList.remove('disabled')
        productPriceInput.classList.remove('is-invalid')
        productPriceInput.classList.add('is-valid')
        alertPrice.classList.remove('d-block')
        alertPrice.classList.add('d-none')
    }
}

productQuantityInput.onkeyup=function() {
    if(!limit_price.test(productQuantityInput.value)){
        
        addBtn.classList.add('disabled')
        productQuantityInput.classList.remove('is-valid')
        productQuantityInput.classList.add('is-invalid')
        alertQuantity.classList.remove('d-none')
        alertQuantity.classList.add('d-block')
    }
    else{
        addBtn.classList.remove('disabled')
        productQuantityInput.classList.remove('is-invalid')
        productQuantityInput.classList.add('is-valid')
        alertQuantity.classList.remove('d-block')
        alertQuantity.classList.add('d-none')
    }
}

productId.onkeyup=function() {
    if(!limit_price.test(productId.value)){
        
        addBtn.classList.add('disabled')
        productId.classList.remove('is-valid')
        productId.classList.add('is-invalid')
        alertID.classList.remove('d-none')
        alertID.classList.add('d-block')
    }
    else{
        addBtn.classList.remove('disabled')
        productId.classList.remove('is-invalid')
        productId.classList.add('is-valid')
        alertID.classList.remove('d-block')
        alertID.classList.add('d-none')
        
    }
}





var products = []
var currentIndex = null;

addBtn.onclick = function (){
    if(limit_price.test(productId.value) && limit_price.test(productQuantityInput.value) && limit_price.test(productPriceInput.value)&&limit.test(productNameInput.value)){

   var productData ={
    name:productNameInput.value,
    id: productId.value,
    category: productCategoryInput.value,
    description:productDescInput.value,
    price: productPriceInput.value,
    quantity:productQuantityInput.value
   }

   if (currentIndex === null) {
        
        products.push(productData);
    } else {
        
        products[currentIndex] = productData;
        currentIndex = null;
        addBtn.innerText = "Add Product";
    }

   
   
    displayData(products)


    clearForm()
    }
  
}


function clearForm(){
    productId.value = '';
    productPriceInput.value='';
    productDescInput.value='';
    productNameInput.value =''
    productCategoryInput.value='';
    productQuantityInput.value=''

}



function deleteProduct(index){
    products.splice(index,1)

    displayData(products)
   
}

function UpdateProduct(index){

    productId.value = products[index].id;
    productPriceInput.value=products[index].price;
    productDescInput.value=products[index].description;
    productNameInput.value =products[index].name
    productCategoryInput.value=products[index].category;
    productQuantityInput.value=products[index].quantity

/*UpdateBtn.onclick()*/
 currentIndex = index
 addBtn.innerText = "update Product";


}





function displayData(products){
    var productContainer=''
for (let i = 0; i < products.length; i++) {
    
    productContainer+=
        `
             <tr>
                        <td>${products[i].id}</td>
                        <td>${products[i].name}</td>
                        <td>${products[i].price}</td>
                        <td>${products[i].category}</td>
                        <td>${products[i].quantity}</td>
                        <td>${products[i].description}</td>
                        <td><button onclick="UpdateProduct(${i})"   class="btn btn-warning">update</button> </td>
                        <td><button onclick="deleteProduct(${i})" class="btn btn-danger">Delete</button> </td>
                    </tr>
    
    `
}
   

    document.getElementById("productRow").innerHTML = productContainer
}

//var searchvalue = search.value.tolowerCase()

search.onkeyup = function(){
    clearForm()
    var matchedvalue=[]
    var searchvalue = search.value.toLowerCase()

    for (let index = 0; index < products.length; index++) {

       var productname = products[index].name.toLowerCase()
        if(productname.includes(searchvalue)){
            matchedvalue.push(products[index])
          
        }    
    }
    displayData(matchedvalue)
}
 