function openModal() {
    document.getElementById("kpModal").style.display = "block";
}

function closeModal() {
    document.getElementById("kpModal").style.display = "none";
}

document.getElementById("offerForm").addEventListener("submit", function(e) {
    e.preventDefault();
    let name = document.getElementById("clientName").value;
    let phone = document.getElementById("clientPhone").value;
    let myNumber = "77020004400"; // Осы нөмірді тексер
    
    let message = `Сәлеметсіз бе! Менің есімім ${name}. RAMEX өнімдері бойынша коммерциялық ұсыныс алғым келеді. Телефон: ${phone}`;
    let url = `https://wa.me/${myNumber}?text=${encodeURIComponent(message)}`;
    
    window.open(url, '_blank');
    closeModal();
});