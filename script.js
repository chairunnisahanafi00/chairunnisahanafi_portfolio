// ================= MOBILE MENU =================

const openBtn = document.querySelector(".fa-bars");
const mobileMenu = document.querySelector(".mobile-menu");
const closeBtn = document.querySelector(".close-btn");

if (openBtn && mobileMenu) {
    openBtn.addEventListener("click", () => {
        mobileMenu.classList.add("active");
    });
}

if (closeBtn && mobileMenu) {
    closeBtn.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
    });
}

document.querySelectorAll(".mobile-menu a").forEach(link => {
    link.addEventListener("click", () => {
        mobileMenu.classList.remove("active");
    });
});


// ================= HEADER SHADOW =================

const header = document.getElementById("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});


// ================= CONTACT FORM =================

const form = document.getElementById("contactForm");

if (form) {

    form.addEventListener("submit", async function (e) {

        e.preventDefault();

        const data = new FormData(form);

        try {

            const response = await fetch(
                "https://formsubmit.co/ajax/koiirunnisa00@gmail.com",
                {
                    method: "POST",
                    body: data
                }
            );

            const result = await response.json();

            if (result.success === "true") {

                document.getElementById("status").innerHTML =
                    "✅ Message sent successfully!";

                form.reset();

            } else {

                document.getElementById("status").innerHTML =
                    "❌ Failed to send message.";

            }

        } catch (error) {

            document.getElementById("status").innerHTML =
                "❌ Failed to send message.";

        }

    });

}


// ================= CERTIFICATE MODAL =================

function showImage(src) {

    document.getElementById("imageModal").style.display = "flex";
    document.getElementById("modalImage").src = src;

}

function closeImage() {

    document.getElementById("imageModal").style.display = "none";

}