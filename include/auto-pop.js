document.write(`
<style>
    /* Popup Overlay */
    #tp-popup-overlay {
        position: fixed;
        top: 0;
        left: 0;
        width: 100%;
        height: 100%;
        background: rgba(0, 0, 0, 0.6);
        backdrop-filter: blur(5px);
        display: none; /* Hidden by default */
        justify-content: center;
        align-items: center;
        z-index: 10000;
        padding: 20px;
        box-sizing: border-box;
    }

    /* Popup Container */
    #tp-popup-container {
        width: 95%;
        max-width: 580px; /* Reduced from 650px */
        background: #fff;
        border-radius: 12px;
        overflow: hidden;
        box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
        animation: tp-fadeIn 0.4s ease-out;
        position: relative;
    }

    @keyframes tp-fadeIn {
        from { opacity: 0; transform: translateY(-20px); }
        to { opacity: 1; transform: translateY(0); }
    }

    /* Header */
    .tp-header {
        background: linear-gradient(135deg, #002D5B, #004080);
        padding: 15px 20px; /* Reduced padding */
        color: #fff;
        position: relative;
    }

    .tp-header h2 {
        margin: 0;
        font-size: 20px; /* Reduced font size */
        font-weight: 700;
        color: #fff;
    }

    .tp-header p {
        margin: 3px 0 0;
        font-size: 13px; /* Reduced font size */
        opacity: 0.9;
        color: #fff;
    }

    .tp-close-btn {
        position: absolute;
        top: 15px;
        right: 15px;
        background: none;
        border: none;
        color: #fff;
        font-size: 18px;
        cursor: pointer;
        opacity: 0.8;
        transition: opacity 0.3s;
    }

    .tp-close-btn:hover {
        opacity: 1;
    }

    /* Form Body */
    .tp-body {
        padding: 15px 20px; /* Reduced padding */
    }

    .tp-form-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 6px; /* Reduced gap */
    }

    @media (max-width: 600px) {
        .tp-form-grid {
            grid-template-columns: 1fr;
            gap: 10px;
        }
        #tp-popup-container {
            max-height: 85vh; /* Reduced max height */
            overflow-y: auto;
        }
        .tp-body {
            padding: 12px 15px;
        }
        .tp-header {
            padding: 12px 15px;
        }
        .tp-header h2 {
            font-size: 18px;
        }
    }

    .tp-input-group {
        position: relative;
    }

    .tp-input-group label {
        display: block;
        font-size: 10px; /* Reduced font size */
        text-transform: uppercase;
        color: #666;
        margin-bottom: 3px;
        font-weight: 600;
    }

    .tp-input-group input, 
    .tp-input-group select, 
    .tp-input-group textarea {
        width: 100%;
        padding: 10px 10px 10px 35px; /* Reduced padding */
        background: #F5F7FA;
        border: 1px solid #E1E4E8;
        border-radius: 6px;
        font-size: 13px; /* Reduced font size */
        color: #333;
        box-sizing: border-box;
        transition: border-color 0.3s;
    }

    .tp-input-group input:focus, 
    .tp-input-group textarea:focus {
        border-color: #6C9EFD;
        outline: none;
    }

    .tp-input-group i {
        position: absolute;
        left: 12px;
        top: 31px; /* Adjusted for smaller input */
        color: #002D5B;
        font-size: 12px;
    }

    .tp-full-width {
        grid-column: span 2;
    }

    @media (max-width: 600px) {
        .tp-full-width {
            grid-column: span 1;
        }
    }

    /* Footer */
    .tp-footer {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 15px; /* Reduced from 20px */
    }

    .tp-security {
        font-size: 11px; /* Reduced from 12px */
        color: #888;
        display: flex;
        align-items: center;
    }

    .tp-security i {
        margin-right: 4px;
        color: #888;
    }

    .tp-btn-group {
        display: flex;
        gap: 8px; /* Reduced from 10px */
    }

    .tp-btn {
        padding: 8px 18px; /* Reduced from 10px 25px */
        border-radius: 6px; /* Reduced from 8px */
        font-size: 13px; /* Reduced from 14px */
        font-weight: 600;
        cursor: pointer;
        transition: all 0.3s;
    }

    .tp-btn-cancel {
        background: #fff;
        border: 1px solid #ccc;
        color: #333;
    }

    .tp-btn-cancel:hover {
        background: #f5f5f5;
    }

    .tp-btn-send {
        background: #6C9EFD;
        border: 1px solid #6C9EFD;
        color: #fff;
        display: flex;
        align-items: center;
        gap: 6px;
    }

    .tp-btn-send:hover {
        background: #5a8dec;
    }

</style>

<div id="tp-popup-overlay">
    <div id="tp-popup-container">
        <div class="tp-header">
            <h2>Quick Enquiry</h2>
            <p>Our team responds within 24 hours</p>
            <button class="tp-close-btn" onclick="closeTpPopup()">&times;</button>
        </div>
        <div class="tp-body">
            <form id="tp-enquiry-form">
                <div class="tp-form-grid">
                    <div class="tp-input-group">
                        <label>Full Name</label>
                        <input type="text" name="name" id="tp-name" placeholder="Your full name" required>
                    </div>
                    <div class="tp-input-group">
                        <label>Email</label>
                        <input type="email" name="email" id="tp-email" placeholder="you@example.com" required>
                    </div>
                    <div class="tp-input-group">
                        <label>Phone Number</label>
                        <input type="tel" name="number" id="tp-number" placeholder="+91 98XXXXXXXX" required>
                    </div>
                    <div class="tp-input-group">
                        <label>Subject</label>
                        <input type="text" name="subject" id="tp-subject" placeholder="Brief subject of enquiry">
                    </div>
                    <div class="tp-input-group">
                        <label>State</label>
                        <input type="text" name="state" id="tp-state" placeholder="Your state">
                    </div>
                    <div class="tp-input-group">
                        <label>City</label>
                        <input type="text" name="city" id="tp-city" placeholder="Your city">
                    </div>
                    <div class="tp-input-group tp-full-width">
                        <textarea name="message" id="tp-message" rows="2" placeholder="Tell us more about your requirements..." required></textarea>
                    </div>
                </div>
                <div class="tp-footer">
                    <div class="tp-security">
                        <i class="fas fa-lock"></i> Your data is safe with us
                    </div>
                    <div class="tp-btn-group">
                        <button type="button" class="tp-btn tp-btn-cancel" onclick="closeTpPopup()">Cancel</button>
                        <button type="submit" class="tp-btn tp-btn-send" id="tp-submit-btn">Send <i class="fas fa-paper-plane"></i></button>
                    </div>
                </div>
            </form>
        </div>
    </div>
</div>

<script>
    // Configuration
    const GOOGLE_SHEET_URL = 'https://script.google.com/macros/s/AKfycbyDZhD1r33k6LKpiRddNPUR_ZOw5tAs3qXLS4O0G2eN5tW-7wNndtx7zeKNpBE6pgms/exec'; // PLACEHOLDER - Replace with your actual URL

    function openTpPopup() {
        document.getElementById('tp-popup-overlay').style.display = 'flex';
        document.body.style.overflow = 'hidden'; 
    }

    function closeTpPopup() {
        document.getElementById('tp-popup-overlay').style.display = 'none';
        document.body.style.overflow = 'auto'; 
    }

    // Auto-open after delay
    window.addEventListener('load', function() {
        setTimeout(openTpPopup, 3000); 
    });

    // Close on overlay click
    document.getElementById('tp-popup-overlay').addEventListener('click', function(e) {
        if (e.target === this) {
            closeTpPopup();
        }
    });

    // Form Submission
    document.getElementById('tp-enquiry-form').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const form = e.target;
        const submitBtn = document.getElementById('tp-submit-btn');
        const originalBtnText = submitBtn.innerHTML;
        
        // Show loading state
        submitBtn.disabled = true;
        submitBtn.innerHTML = 'Sending...';

        const formData = new FormData(form);
        
        // Convert FormData to URL-encoded string for Google Apps Script compatibility
        const params = new URLSearchParams();
        for (const [key, value] of formData.entries()) {
            params.append(key, value);
        }
        
        // 1. Send to Google Sheets
        fetch(GOOGLE_SHEET_URL, {
            method: 'POST',
            body: params,
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            }
        })
        .then(response => {
            // Google Script redirects (302) are handled by fetch, 
            // but we might not be able to read the JSON if it's CORS.
            // If the response is OK, we show success.
            Swal.fire({
                title: "Enquiry Submitted Successfully!",
                text: "Our team will contact you within 24 hours.",
                icon: "success",
                confirmButtonColor: "#002D5B"
            });
            form.reset();
            setTimeout(closeTpPopup, 2000);
        })
        .catch(error => {
            console.error('Submission Error:', error);
            Swal.fire({
                title: "Submission Failed",
                text: "Please check your network or script setup.",
                icon: "error"
            });
        })
        .finally(() => {
            submitBtn.disabled = false;
            submitBtn.innerHTML = originalBtnText;
        });
    });
</script>
`);
