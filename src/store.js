export function Validate(){
let a=document.getElementById("name").value;
let b=document.getElementById("email").value;
let c=document.getElementById("num").value;
let d=document.getElementById("subject").value;
let e=document.getElementById("msg").value;
const userprofile={
    Name:a,
    Email:b,
    MobileNumber:c,
    Subject:d,
    Message:e
};

localStorage.setItem(b,JSON.stringify(userprofile))
// localStorage.setItem("Email :",b)
// localStorage.setItem("Mobile Number :",c)
// localStorage.setItem("Subject :",d)
// localStorage.setItem("Message :",e)                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                                      
}
