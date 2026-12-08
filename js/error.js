
const ReturnBtn = document.getElementById("return-button");

ReturnBtn.addEventListener("click", function (event) {
    window.location.href = "index.html";
})

// Displaying the error message on the console

msgError = localStorage.getItem("tiktokError");
console.log(msgError);
