const themeBtn = document.getElementById("themeBtn");

// Load saved theme when page opens
if(localStorage.getItem("theme") === "light"){
    document.body.classList.add("light-mode");

    if(themeBtn){
        themeBtn.innerHTML = "☀️";
    }
}

if(themeBtn){

    themeBtn.addEventListener("click",()=>{

        document.body.classList.toggle("light-mode");

        if(document.body.classList.contains("light-mode")){

            themeBtn.innerHTML = "☀️";

            localStorage.setItem("theme","light");

        }else{

            themeBtn.innerHTML = "🌙";

            localStorage.setItem("theme","dark");

        }

    });

}