const video1 = document.getElementById('projectVideo1');
const video2 = document.getElementById('projectVideo2');
const video3 = document.getElementById('projectVideo3');
// 1. Add the new video variable
const video4 = document.getElementById('projectVideo4'); 

// Sidebar elements //
const sideBar = document.querySelector('.sidebar');
const menu = document.querySelector('.menu-icon');
const closeIcon = document.querySelector('.close-icon');

const hoverSign = document.querySelector('.hover-sign');

// 2. Add video4 to the array so the animation loop catches it
const videoList = [video1, video2, video3, video4]; 

videoList.forEach(function(video){
    video.addEventListener("mouseover", function(){
        video.play();
        // hoverSign is only on the first video right now, but this keeps the logic intact
        if(hoverSign) hoverSign.classList.add("active"); 
    });
    video.addEventListener("mouseout", function(){
        video.pause();
        if(hoverSign) hoverSign.classList.remove("active");
    });
});

// Sidebar elements //
menu.addEventListener("click", function(){
    sideBar.classList.remove("close-sidebar")
    sideBar.classList.add("open-sidebar")
});

closeIcon.addEventListener("click", function(){
    sideBar.classList.remove("open-sidebar");
    sideBar.classList.add("close-sidebar");
    
})
document.addEventListener("DOMContentLoaded", function () {

    emailjs.init("RWmvWJrBN9EqVoVm1");

    document.getElementById("contactform")
    .addEventListener("submit", function (event) {

        event.preventDefault();

        const form = this;

        emailjs.sendForm("service_f5jdqdr", "template_vya4pug", form)
        .then(function () {

            // Show success message
            document.getElementById("successMessage").style.display = "block";

            // Reset form
            form.reset();

            // Hide after 3 seconds
            setTimeout(function () {
                document.getElementById("successMessage").style.display = "none";
            }, 3000);

        })
        .catch(function (error) {
            console.log("FAILED...", error);
            alert("Something went wrong. Try again.");
        });

    });

});

    