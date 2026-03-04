const nav = document.querySelector(".primary-navigation");
const navToggle = document.querySelector(".mobile-nav-toggle");

const scrollBtn = document.getElementById('sovietBtn');
const targetElement = document.getElementById('sovietBtn-dest');


//event listener

navToggle.addEventListener("click", ()=>{

    //visibilty of navigation
    const visibility = nav.getAttribute("data-visible");
    
    //originally attribute is false to start, switching between true and false based on click
    if(visibility === "false"){
        nav.setAttribute("data-visible", true);
        navToggle.setAttribute("aria-expanded", true);
    }else{
        nav.setAttribute("data-visible", false);
         navToggle.setAttribute("aria-expanded", false);
    }
})



//buttons at the start of flood.html ("tab-list, line 60 in Flood.html") to let users scroll to different sections 
// Add click event listener
scrollBtn.addEventListener('click', () => {
    // Scroll smoothly to the target element
    targetElement.scrollIntoView({ behavior: 'smooth' });
});