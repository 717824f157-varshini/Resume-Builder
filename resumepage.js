document.getElementById("rName").innerHTML=localStorage.getItem("name");
let phone=localStorage.getItem("phone");
let email=localStorage.getItem("email");
let github=localStorage.getItem("github");
let linkedin=localStorage.getItem("linkedin");
let details=phone+ "|" + email + "|" + github + "|" + linkedin;
document.getElementById("rDetails").innerHTML=details;
document.getElementById("rcareerobjective").innerHTML=localStorage.getItem("careerobjective");
document.getElementById("reducation").innerHTML=localStorage.getItem("education");
let skills=localStorage.getItem("skills");
let skillArray=skills.split(",");
let skillList="";
for(let i=0;i<skillArray.length;i++){
    skillList+="<li>" + skillArray[i] + "</li>";
}
document.getElementById("rskills").innerHTML=skillList;