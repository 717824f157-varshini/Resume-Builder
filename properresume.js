function generateResume(){
   localStorage.setItem("name", document.getElementById("name").value);
   localStorage.setItem("email",document.getElementById("email").value);
   localStorage.setItem("phone",document.getElementById("phone").value);
   localStorage.setItem("github",document.getElementById("github").value);
   localStorage.setItem("linkedin",document.getElementById("linkedin").value);
   localStorage.setItem("careerobjective",document.getElementById("careerobjective").value);
   localStorage.setItem("education",document.getElementById("education").value);
   localStorage.setItem("skills",document.getElementById("skills").value);

   window.location.href="resumepage.html";
}