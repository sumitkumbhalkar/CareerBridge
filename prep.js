export const prepData = {
    aptitude: {
        title: "Quantitative & Logical Reasoning",
        subtopics: [
            { name: "Time & Work", questions: 45, status: "completed" },
            { name: "Probability", questions: 30, status: "in-progress" },
            { name: "Permutation & Combination", questions: 25, status: "todo" },
            { name: "Seating Arrangement", questions: 40, status: "todo" }
        ],
        notes: "Key formulas for Time & Work: Work = Rate × Time. If A can do work in D days, rate = 1/D per day."
    },
    "dsa-notes": {
        title: "Data Structures & Algorithms",
        subtopics: [
            { name: "Arrays & Strings", questions: 120, status: "completed" },
            { name: "Linked Lists", questions: 45, status: "completed" },
            { name: "Trees & Graphs", questions: 80, status: "in-progress" },
            { name: "Dynamic Programming", questions: 60, status: "todo" }
        ],
        notes: "Mastering Recursion is the key to mastering Trees and DP."
    },
    technical: {
        title: "Technical Concepts (OS, DBMS, CN)",
        subtopics: [
            { name: "Operating Systems", questions: 50, status: "in-progress" },
            { name: "DBMS & SQL", questions: 70, status: "completed" },
            { name: "Computer Networks", questions: 40, status: "todo" },
            { name: "System Design", questions: 20, status: "todo" }
        ],
        notes: "Focus on ACID properties and Normalization in DBMS questions."
    },
    hr: {
        title: "HR & Behavioral Rounds",
        subtopics: [
            { name: "Intro: Tell me about yourself", status: "completed" },
            { name: "Strengths & Weaknesses", status: "in-progress" },
            { name: "Conflict Resolution (STAR method)", status: "todo" },
            { name: "Why should we hire you?", status: "todo" }
        ],
        notes: "Always use the STAR (Situation, Task, Action, Result) method for behavioral questions."
    }
};

export function renderPrep(container, tab = 'aptitude') {
    const data = prepData[tab];
    container.innerHTML = `
        <div class="prep-header">
            <h3>${data.title}</h3>
        </div>
        <div class="prep-body">
            <div class="notes-box glass-card p-4 mb-4">
                <h4>Quick Notes</h4>
                <p>${data.notes}</p>
            </div>
            <div class="topic-list">
                <h4>Practice Modules</h4>
                <div class="topic-grid mt-3">
                    ${data.subtopics.map(topic => `
                        <div class="topic-item glass-card p-3">
                            <div class="topic-info">
                                <span>${topic.name}</span>
                                <small>${topic.questions ? topic.questions + ' Problems' : ''}</small>
                            </div>
                            <span class="status-badge ${topic.status}">${topic.status}</span>
                        </div>
                    `).join('')}
                </div>
            </div>
        </div>
    `;
    lucide.createIcons();
}
