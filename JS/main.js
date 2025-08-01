// Get html elements 
var  emailInput = document.querySelector("#emailInput")
var  passwordInput = document.querySelector("#passwordInput")
var errorMessage = document.querySelector(".error-message")
var nameInput = document.querySelector("#nameInput")
var loginBtn = document.querySelector(".login-btn")
var signUpBtn = document.querySelector(".SignUp-btn")

// input detail Regex 
var inputRegex = {
    email :/^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
 ,
    password : /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{8,}$/
   , name : /^[A-Za-z\s'-]{2,}$/

}




function isValidInfo(regex , inputElement){
if (regex.test(inputElement.value)){
 
 inputElement.nextElementSibling.classList.replace("d-block" , "d-none")
       return true;
}

else {
    inputElement.nextElementSibling.classList.replace("d-none" , "d-block")
     return false ;}
}

var users = JSON.parse(localStorage.getItem("UsersList")) || [];

if(signUpBtn){
    nameInput.addEventListener("input" , function(){
        isValidInfo( inputRegex.name , nameInput)
    } 
    )
    emailInput.addEventListener("input" , function(){
        isValidInfo(inputRegex.email , emailInput)
    })
    passwordInput.addEventListener("input" , function(){
        isValidInfo(inputRegex.password , passwordInput)
    })

signUpBtn.addEventListener("click" , function(){

if(   isValidInfo(inputRegex.name , nameInput) &&
      isValidInfo(inputRegex.email , emailInput) &&
      isValidInfo(inputRegex.password , passwordInput)){
        var user = {
            Name : nameInput.value , 
            Email : emailInput.value,
           Password : passwordInput.value
        }
      var  isEmailExist = false ;
        for(var i = 0 ; i < users.length ; i++){
            if(users[i].Email.toLowerCase() === user.Email.toLowerCase()){
                isEmailExist =true 
             errorMessage.innerText = "Email already exists, please choose another.";
                 errorMessage.classList.replace("d-none", "d-block");
                console.log("Email Exist choose another Email");
                break;         }
            else{
                isEmailExist= false;
                console.log("Email not Exist"); }
               }
      if(!isEmailExist){
        users.push(user)
        localStorage.setItem("UsersList" ,JSON.stringify(users))
        localStorage.setItem("currentUserName", user.Name);
 console.log("Filled successfully!");
        signUpBtn.href="./login.html";      
        resetAll() 
      }         } }
  
)  
}

if(loginBtn){

    emailInput.addEventListener("input" , function(){
        isValidInfo(inputRegex.email , emailInput)
    })
    passwordInput.addEventListener("input" , function(){
        isValidInfo(inputRegex.password , passwordInput)
    })
  
        loginBtn.addEventListener("click" , function(){
       if( isValidInfo(inputRegex.email , emailInput) &&
            isValidInfo(inputRegex.password , passwordInput) ){
                isUser = false;   
                for(var i = 0 ; i < users.length ; i++){
          if(users[i].Email.toLowerCase() === emailInput.value.toLowerCase()&&
                       users[i].Password === passwordInput.value
                    ){
                        isUser = true; 
                        localStorage.setItem("userName", users[i].Name);
                        break;
                    } }
                
               if(isUser == true) {
             
                      loginBtn.href= "./index.html"
                      console.log("Form is valid!");
                      resetAll()
                }
                else {

  errorMessage.classList.replace("d-none", "d-block");
                    console.log(" you are not a user.");  }
           }
        }
           
    
       ) ;    }
   
       function resetAll(){

       if(nameInput){   nameInput.value = "" }
                        emailInput.value = ""
                        passwordInput.value = ""  }

     

 
    