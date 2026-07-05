// Dummy Database
const studentDatabase = {
    "IC-7782": { name: "Alice Johnson", course: "Data Science Pro", date: "2026-05-15" },
    "IC-9921": { name: "David Chen", course: "Fullstack React", date: "2026-06-10" },
    "IC-4450": { name: "Sarah Williams", course: "UI/UX Masterclass", date: "2026-06-17" }
};

function applyForCertification() {
    alert("This feature is not currently available. Coming soon!");
}

function verifyCertificate() {
    const input = document.getElementById('cert-input').value.trim();
    const display = document.getElementById('result-display');
    
    // Clear previous results
    display.innerHTML = "";

    if (studentDatabase[input]) {
        const data = studentDatabase[input];
        
        // This structure uses the .result-row class from your updated CSS
        display.innerHTML = `
            <div class="result-card">
                <div class="result-row">
                    <span>Student Name:</span> <span>${data.name}</span>
                </div>
                <div class="result-row">
                    <span>Course:</span> <span>${data.course}</span>
                </div>
                <div class="result-row">
                    <span>Issue Date:</span> <span>${data.date}</span>
                </div>
            </div>
        `;
    } else if (input === "") {
        display.innerHTML = `<p style="color: #ffcc00; text-align: center; margin-top: 20px;">Please enter a Certificate ID.</p>`;
    } else {
        display.innerHTML = `<p style="color: #ff4d4d; text-align: center; margin-top: 20px;">Certificate ID not found.</p>`;
    }
}