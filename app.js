
/* TERMS MODAL */

const modal = document.getElementById("termsModal");
const openTerms = document.getElementById("openTerms");
const openTermsBottom = document.getElementById("openTermsBottom");
const closeTerms = document.getElementById("closeTerms");
const modalAgree = document.getElementById("modalAgree");

function showTerms() {
    modal.classList.add("show");
}

function hideTerms() {
    modal.classList.remove("show");
}

openTerms.addEventListener("click", showTerms);
openTermsBottom.addEventListener("click", showTerms);
closeTerms.addEventListener("click", hideTerms);
modalAgree.addEventListener("click", hideTerms);

modal.addEventListener("click", function(event) {
    if (event.target === modal) {
        hideTerms();
    }
});

/* SIGNATURE PAD */

const canvas = document.getElementById("signaturePad");
const ctx = canvas.getContext("2d");

let drawing = false;
let hasSignature = false;

function resizeCanvas() {
    const rect = canvas.getBoundingClientRect();

    if (rect.width === 0) return;

    const ratio = window.devicePixelRatio || 1;

    canvas.width = rect.width * ratio;
    canvas.height = rect.height * ratio;

    ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
    ctx.lineWidth = 2.5;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#122d4e";
}

resizeCanvas();

window.addEventListener("resize", resizeCanvas);

function getPosition(event) {
    const rect = canvas.getBoundingClientRect();

    return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top
    };
}

canvas.addEventListener("pointerdown", function(event) {
    event.preventDefault();

    drawing = true;
    canvas.setPointerCapture(event.pointerId);

    const pos = getPosition(event);

    ctx.beginPath();
    ctx.moveTo(pos.x, pos.y);
});

canvas.addEventListener("pointermove", function(event) {
    if (!drawing) return;

    event.preventDefault();

    const pos = getPosition(event);

    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    hasSignature = true;
});

function stopDrawing() {
    if (drawing) {
        drawing = false;
        ctx.closePath();
    }
}

canvas.addEventListener("pointerup", stopDrawing);
canvas.addEventListener("pointercancel", stopDrawing);
canvas.addEventListener("lostpointercapture", stopDrawing);

/* CLEAR SIGNATURE */

const clearSignature = document.getElementById("clearSignature");

clearSignature.addEventListener("click", function() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    hasSignature = false;
});

/* DATE */

const signerDate = document.getElementById("signerDate");

const today = new Date();
const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

signerDate.value = localDate;


/* SUBMIT ACKNOWLEDGMENT */

const submitAgreement = document.getElementById("submitAgreement");
const agreementChecks = document.querySelectorAll(".agreement-check");
const signerName = document.getElementById("signerName");
const message = document.getElementById("message");

submitAgreement.addEventListener("click", function() {

    message.textContent = "";
    message.style.color = "#b42318";

    // Check whether all four agreement boxes are checked
    const allChecked = Array.from(agreementChecks).every(
        checkbox => checkbox.checked
    );

    if (!allChecked) {
        message.textContent =
            "Please check all four agreement statements before proceeding.";
        return;
    }

    // Check printed name
    if (signerName.value.trim() === "") {
        message.textContent =
            "Please enter your printed name.";
        signerName.focus();
        return;
    }

    // Check electronic signature
    if (!hasSignature) {
        message.textContent =
            "Please provide your electronic signature.";
        return;
    }

    // Check date
    if (signerDate.value === "") {
        message.textContent =
            "Please select a date.";
        return;
    }

    // Successful front-end validation
    message.style.color = "#166534";

    message.textContent =
        "Acknowledgment completed! This prototype does not yet save your signature or submission to a database.";
});
