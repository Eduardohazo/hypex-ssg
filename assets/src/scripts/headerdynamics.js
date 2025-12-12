document.addEventListener("DOMContentLoaded", function () {
    let lastScrollTop = 0;
    let header = document.getElementById('header');
    const $headerServicesBtn = document.getElementById('header-categories-dropdown');

    const $headerServicesDropDown = document.querySelector('.header__dropdown')
    // Service button arrow Dynamics
    const $servicesIcon = document.querySelector('.header__icon');
    let $socials = document.getElementById('socials');

    // Header show and hide toggle effect
    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
  
        if (scrollTop > lastScrollTop) {
            // Scrolling down
            header.classList.remove("header-down");
            header.classList.add("header-up"); 
            $socials.classList.remove("socials-left");
            $socials.classList.add("socials-right"); 
        } else {
            // Scrolling up
            header.classList.remove("header-up"); 
            header.classList.add("header-down"); 
            $socials.classList.remove("socials-right");
            $socials.classList.add("socials-left"); 
        }
  
        lastScrollTop = scrollTop <= 0 ? 0 : scrollTop; 
    });

    // Toggle dropdown on button click
    $headerServicesBtn.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent click from reaching the document
        $headerServicesDropDown.classList.toggle('toggle-dropdown-show');
        $servicesIcon.classList.toggle('toggle-arrow-show');
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        const isClickInsideDropdown = $headerServicesDropDown.contains(e.target);
        const isClickOnButton = $headerServicesBtn.contains(e.target);

        if (!isClickInsideDropdown && !isClickOnButton) {
            $headerServicesDropDown.classList.remove('toggle-dropdown-show');
            $servicesIcon.classList.remove('toggle-arrow-show');
        }
    });

  
});
  
  
  