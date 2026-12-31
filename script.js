const bookingBtn = document.getElementById("bookingBtn");

bookingBtn.addEventListener("click", function () {
    const phone = "3933472582586";
    const message = "Buongiorno, vorrei ricevere informazioni per prenotare un appuntamento Hair & Beauty.";

    const whatsappURL =
        "https://wa.me/" + phone + "?text=" + encodeURIComponent(message);

    window.open(whatsappURL, "_blank");
});