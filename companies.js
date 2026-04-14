export const companies = [
    {
        name: "Google",
        rounds: "5-6 Rounds",
        process: ["Online Assessment", "3-4 Technical Rounds", "Googleyness Round"],
        eligibility: "6.5+ CGPA, No active backlogs",
        syllabus: "Heavy emphasis on DSA (Graphs, DP), System Design for seniors.",
        pattern: "Coding (45 mins each) + Behavioral"
    },
    {
        name: "Amazon",
        rounds: "4 Rounds",
        process: ["Aptitude + Coding Test", "Technical 1 (DSA)", "Technical 2 (LLD)", "Bar Raiser Round"],
        eligibility: "All major branches, No CGPA bar generally",
        syllabus: "Arrays, Trees, Hashing, Leadership Principles.",
        pattern: "2 Problems in OA + 1hr interviews"
    },
    {
        name: "TCS Ninja/Digital",
        rounds: "2 Rounds",
        process: ["NQT Online Test", "Interview (Technical + MR + HR)"],
        eligibility: "6.0+ CGPA, 10th/12th 60%+",
        syllabus: "Aptitude, Verbal, Programming Logic, Coding.",
        pattern: "Foundation Section (Aptitude) + Advanced Section (Coding)"
    }
];

export function renderCompanies(container) {
    container.innerHTML = companies.map(company => `
        <div class="company-card glass-card p-4">
            <div class="company-header d-flex justify-between align-center">
                <h2>${company.name}</h2>
                <span class="badge">${company.rounds}</span>
            </div>
            <div class="company-details mt-3">
                <div class="detail-section">
                    <strong>Process:</strong>
                    <ul>${company.process.map(p => `<li>${p}</li>`).join('')}</ul>
                </div>
                <div class="detail-section mt-2">
                    <strong>Eligibility:</strong>
                    <p>${company.eligibility}</p>
                </div>
                <div class="detail-section mt-2">
                    <strong>Syllabus/Pattern:</strong>
                    <p>${company.syllabus}</p>
                </div>
            </div>
            <button class="btn-outline-primary w-full mt-4">View Full Guide</button>
        </div>
    `).join('');
}
