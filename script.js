// This function runs when the visitor submits the form.
function checkForm() {
    // Read each field. trim() removes spaces from the beginning and end.
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var result = document.getElementById("result");

    // HTML checks email format. JavaScript checks for blank values.
    if (name == "" || email == "" || message == "") {
        result.textContent = "Please complete all the fields.";
    } else {
        result.textContent = "Your details are valid. This is a demo form. Use the email link above to send your message.";
    }

    // Prevent normal form submission so the page does not reload.
    return false;
}
