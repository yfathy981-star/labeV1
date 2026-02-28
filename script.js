document.getElementById("booking-form").addEventListener("submit", function(e){
    e.preventDefault();
    const msg = document.getElementById("confirmation-message");
    msg.innerText = "تم الحجز بنجاح ✂ سنتواصل معك قريباً.";
    msg.classList.remove("d-none");
});