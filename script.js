const form=document.getElementById(myform)
const message=document.getElementById("message")

form.addEventListener("submit",function(event){
event.preventDefault();

const name=document.getElementById("name").Value.trim();
const phonenumber=document.getElementById("phonenumber").Value.trim();
const email=document.getElementById("email").Value.trim();
const password=document.getElementById("subject").Value.trim();
const confirmpassword=document.getElementById("enter yur message").Value.trim();
const submit=document.getElementById("submit").Value.trim();

if(Name===""){
    message.style.color="red"
    message.textContent="name is required";
    return;
}
if(!email.includes("@")||!email.includes(".")){
     message.style.color="red"
    message.textContent="Enter a valid email";
    return;
}

const userdata = {
    Name:Name,
    phonenumber:phonenumber,
    subject: subject,
    enteryourmessage:enteryourmessage,
    
};

localStorage.setItem("user",JSON,stringify(userdata));
message.style.color="green";
message.textContent="user registered and saved in local storage!";
form.reset();


})