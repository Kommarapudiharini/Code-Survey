 //Javascript to toggle the menu

         document.getElementById('nav-toggle').onclick = function () {
             document.getElementById("nav-content").classList.toggle("hidden");
        }
        // document.addEventListener('DOMContentLoaded', () => {
        //     // Get all "nav-toggle" elements
        //         const $navbarBurgers = Array.prototype.slice.call(document.querySelectorAll('#nav-content'), 0);
        //         console.log($navbarBurgers);
        //         console.log('rahul');

        //     // Check if there are any navbar burgers
        //         if ($navbarBurgers.length > 0) {

        //             // Add a click event on each of them
        //             $navbarBurgers.forEach(el => {
        //                 el.addEventListener('click', () => {

        //                     // Get the target from the "data-target" attribute
        //                     const target = el.dataset.target;
        //                     const $target = document.getElementById(target);

        //                     // Toggle the "is-active" class on both the "navbar-burger" and the "navbar-menu"
        //                     el.classList.toggle('is-active');
        //                     $target.classList.toggle('is-active');

        //                 });
        //             });
        //         }

        //     });



                

//tabs
const tabs = document.querySelectorAll('[data-tab-target]');
const tabContents = document.querySelectorAll('[data-tab-content]');


tabs.forEach(tab => {
    tab.addEventListener('click', () => {
        const target = document.querySelector(tab.dataset.tabTarget);
        tabContents.forEach(tabcontent => {
            tabcontent.classList.remove('active');
        })
        tabs.forEach(tab => {
            tab.classList.remove('active');
        })
        tab.classList.add('active');
        target.classList.add('active');
    })
})

//top button
        //Get the button
        var mybutton = document.getElementById("myBtn");
        var mylearn = document.getElementById("learnbtn");

        // When the user scrolls down 20px from the top of the document, show the button
        window.onscroll = function () { scrollFunction() };

        function scrollFunction() {
            if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
                mybutton.style.display = "block";
            } else {
                mybutton.style.display = "none";
            }
        }

        // When the user clicks on the button, scroll to the top of the document
        function topFunction() {
            document.body.scrollTop = 0;
            document.documentElement.scrollTop = 0;
        }

//removing ul in menu

// var parent = document.getElementById('gisul').getElementsByTagName('ul')[0];

// var child = parent.getElementsByTagName('li');

// removed = parent.remove(child);

//console.log(removed);

document.addEventListener('DOMContentLoaded', remove);

function remove(){
    let parent = document.getElementById('gisul').getElementsByTagName('ul')[0];

    let child = parent.getElementsByTagName('li')[0];
    
    let removed = parent.remove(child);

    let query = window.matchMedia("(max-width: 800px)");

    if(query.matches){
       parent.removeChild(child);
       
    }else{
        parent.appendChild(child);
    }

}

 