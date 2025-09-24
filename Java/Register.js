function validationform() {
    // Get form values
    let name = document.getElementById("name-data").value;
    let email = document.getElementById("email-data").value;
    let address = document.getElementById("address-data").value;
    let gender = document.getElementById("gender-data").value;
    let dob = document.getElementById("dob-data").value;
    let checkbox = document.getElementById("agreement").checked;

    // Validation flags
    let name_check = false;
    let email_check = false;
    let address_check = false;
    let gender_check = false;
    let dob_check = false;
    let checkbox_check = false;

    // Validate name (must be more than 5 characters)
    if (name.length < 2) {
        document.getElementById("error-name").innerHTML = "Name must be more than 2 characters.";
    } else {
        document.getElementById("error-name").innerHTML = "";
        name_check = true;
    }

    // Validate email (must end with @gmail.com)
    if (!email.endsWith("@gmail.com")) {
        document.getElementById("error-email").innerHTML = "Email must end with @gmail.com.";
    } else {
        document.getElementById("error-email").innerHTML = "";
        email_check = true;
    }

    // Validate address (must start with Jln)
    if (!address.startsWith("Jln")) {
        document.getElementById("error-address").innerHTML = "Address must start with 'Jln'.";
    } else {
        document.getElementById("error-address").innerHTML = "";
        address_check = true;
    }

    // Validate gender (must be selected)
    if (gender === "") {
        document.getElementById("error-gender").innerHTML = "Please select your gender.";
    } else {
        document.getElementById("error-gender").innerHTML = "";
        gender_check = true;
    }

    // Validate date of birth (must not exceed the current date)
    if (new Date(dob) > new Date()) {
        document.getElementById("error-dob").innerHTML = "DOB must not exceed the current date.";
    } else {
        document.getElementById("error-dob").innerHTML = "";
        dob_check = true;
    }

    // Validate checkbox (must be checked)
    if (!checkbox) {
        alert("You must accept the terms and conditions.");
    } else {
        checkbox_check = true;
    }

    // Final validation
    if (name_check && email_check && address_check && gender_check && dob_check && checkbox_check) {
        alert("You have successfully registered.");
        return true;
    } else {
        alert("Please fill all the fields correctly.");
        return false;
    }
}
