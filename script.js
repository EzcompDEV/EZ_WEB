document.addEventListener("DOMContentLoaded", function() {
    const dropdown = document.querySelector(".dropdown > a");
    const dropdownMenu = document.querySelector(".dropdown-content");

    dropdown.addEventListener("click", function(e) {
        e.preventDefault(); // ป้องกันการกระโดดหน้า

        // Toggle แสดง/ซ่อน dropdown
        const isOpen = dropdownMenu.style.display === "block";
        dropdownMenu.style.display = isOpen ? "none" : "block";

        // เปลี่ยนลูกศร ▼ / ▲
        if (isOpen) {
            dropdown.innerHTML = 'Service ▼';
        } else {
            dropdown.innerHTML = 'Service ▲';
        }
    });
});


