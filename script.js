let currentRole = 'customer';

// रोल स्विच करण्याचे लॉजिक (लॉगिन पेजसाठी)
function switchRole(role) {
    currentRole = role;
    const sideNavItems = document.querySelectorAll('.sidebar-nav li');
    if (sideNavItems.length > 0) {
        sideNavItems.forEach(li => li.classList.remove('active'));
    }
    
    const title = document.getElementById('roleTitle');
    if(role === 'admin') {
        if(title) title.innerText = "Admin / Support Log In";
        const sideAdmin = document.getElementById('sideAdmin');
        if(sideAdmin) sideAdmin.classList.add('active');
    } else {
        if(title) title.innerText = "Customer Log In";
        const sideCust = document.getElementById('sideCust');
        if(sideCust) sideCust.classList.add('active');
    }
}

// Authentication Logic
const authForm = document.getElementById('authForm');
if(authForm) {
    authForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = document.getElementById('email').value;
        const pass = document.getElementById('pass').value;
        if (currentRole === 'admin') {
            // Admin Credentials
            if (email === "salonibahirat57@gmail.com" && pass === "Saloni@1027") {
                sessionStorage.setItem('isAdmin', 'true');
                window.location.href = 'admin.html';
            } else { 
                alert("Wrong Admin Credentials!"); 
            }
        } else { 
            window.location.href = 'index.html'; 
        }
    });
}

// Inquiry Logic (डेटा localStorage मध्ये सेव्ह होतो)
const inquiryForm = document.getElementById('inquiryForm');
if(inquiryForm) {
    inquiryForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const newInq = {
            name: document.getElementById('name').value,
            email: document.getElementById('email').value,
            message: document.getElementById('message').value
        };
        let inquiries = JSON.parse(localStorage.getItem('inquiries')) || [];
        inquiries.push(newInq);
        localStorage.setItem('inquiries', JSON.stringify(inquiries));
        alert("Enquiry Sent Successfully!");
        inquiryForm.reset();
    });
}

// Admin Display Logic (admin.html पेजसाठी)
if (window.location.pathname.includes('admin.html')) {
    const list = document.getElementById('inquiryList');
    const inquiries = JSON.parse(localStorage.getItem('inquiries')) || [];
    const totalCountElem = document.getElementById('totalCount');
    if(totalCountElem) totalCountElem.innerText = inquiries.length;
    
    if(list) {
        list.innerHTML = inquiries.map(i => `
            <tr>
                <td style="padding: 15px;">${i.name}</td>
                <td style="padding: 15px;">${i.email}</td>
                <td style="padding: 15px;">Inquiry</td>
                <td style="padding: 15px;">${i.message}</td>
            </tr>
        `).join('');
    }
}

// नवीन Case Number जनरेट करण्याचे लॉजिक (contact.html साठी)
if (window.location.pathname.includes('contact.html')) {
    window.onload = function() {
        // एकदा जनरेट झालेला नंबर ब्राउझरमध्ये सेव्ह राहील
        let caseID = localStorage.getItem('userCaseID');
        if (!caseID) {
            caseID = "SRV-" + Math.floor(1000 + Math.random() * 9000);
            localStorage.setItem('userCaseID', caseID);
        }
        const display = document.getElementById('caseNumber');
        if(display) display.innerText = "#" + caseID;
    };
}

// Logout Function
function logout() { 
    sessionStorage.clear(); 
    window.location.href = 'login.html'; 
}