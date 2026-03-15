function sotibOlish() {
    alert("Siz sotib olish tugmasini bostingiz! Tez kunda to'lov tizimi ulanadi.");
}
function sotibOlish() {
    document.getElementById("buyModal").style.display = "block";
}

function closeModal() {
    document.getElementById("buyModal").style.display = "none";
}

function sendOrder() {
    let phone = document.getElementById("userPhone").value;
    if(phone) {
        alert("Rahmat! Sotuvchi " + phone + " raqami bilan bog'lanadi.");
        closeModal();
    } else {
        alert("Iltimos, raqamingizni kiriting!");
    }
}