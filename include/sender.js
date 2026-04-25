//bot token
var telegram_bot_id = "7485894497:AAEtbR8xTY5Q-9iPreX50Uv3IntXUXVy4MA";
//chat id
var chat_id = 7054063436;
// Google Sheet URL
var google_sheet_url = "https://script.google.com/macros/s/AKfycbyDZhD1r33k6LKpiRddNPUR_ZOw5tAs3qXLS4O0G2eN5tW-7wNndtx7zeKNpBE6pgms/exec";

var sender = function (form) {
    // Get values from the specific form being submitted
    var u_name = form.querySelector('[name="name"]').value;
    var u_email = form.querySelector('[name="email"]') ? form.querySelector('[name="email"]').value : "-";
    var u_number = form.querySelector('[name="number"]').value;
    var u_message = form.querySelector('[name="message"]').value;
    
    // 1. Prepare data for Telegram
    var telegram_message = "Name: " + u_name + "\nEmail: " + u_email + "\nNumber: " + u_number + "\nMessage: " + u_message;
    
    var telegram_settings = {
        "async": true,
        "crossDomain": true,
        "url": "https://api.telegram.org/bot" + telegram_bot_id + "/sendMessage",
        "method": "POST",
        "headers": {
            "Content-Type": "application/json",
            "cache-control": "no-cache"
        },
        "data": JSON.stringify({
            "chat_id": chat_id,
            "text": telegram_message
        })
    };

    // 2. Prepare data for Google Sheets
    var sheet_params = new URLSearchParams();
    sheet_params.append("name", u_name);
    sheet_params.append("email", u_email);
    sheet_params.append("number", u_number);
    sheet_params.append("message", u_message);
    sheet_params.append("subject", "Website Contact Form");
    sheet_params.append("state", "-");
    sheet_params.append("city", "-");

    // Show loading state on the button inside this form
    const btn = form.querySelector("button");
    const originalText = btn.innerHTML;
    btn.innerHTML = "Sending...";
    btn.disabled = true;

    // Execute Telegram Send
    $.ajax(telegram_settings).done(function (response) {
        console.log("Telegram Success:", response);
    });

    // Execute Google Sheets Send
    fetch(google_sheet_url, {
        method: 'POST',
        body: sheet_params,
        headers: {
            'Content-Type': 'application/x-www-form-urlencoded'
        }
    })
    .then(response => {
        console.log("Sheet Success:", response);
        Swal.fire({
            title: "Submitted Successfully!",
            text: "Our team will contact you shortly.",
            icon: "success"
        });
        
        form.reset();
    })
    .catch(error => {
        console.error("Sheet Error:", error);
        Swal.fire({
            title: "Error!",
            text: "Something went wrong. Please try again.",
            icon: "error"
        });
    })
    .finally(() => {
        btn.innerHTML = originalText;
        btn.disabled = false;
    });

    return false;
};


