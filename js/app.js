 // Sayfa Açıldığında ilk kategorinin seçili gelmesi için
 const firstCategory = document.querySelector(".categories-button .nav-link");
 const firstTabPane = document.querySelector(".tab-pane");

 if (firstCategory) {
     firstCategory.classList.add("active");
     firstCategory.setAttribute("aria-selected", "true");
 }
 if (firstTabPane) {
     firstTabPane.classList.add("show", "active");
 }


   // Sayfa yüklendiğinde aktif olan linki ayarlayacak JavaScript kodu
   const currentLocation = window.location.href;
   const links = document.querySelectorAll('.nav-link');

   links.forEach(link => {
       if (link.href === currentLocation) {
           link.classList.add('active');
       }
   });