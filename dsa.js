export const dsaSheet = [
    {
        topic: "Arrays",
        problems: [
            { name: "Two Sum", difficulty: "Easy", link: "#" },
            { name: "Maximum Subarray", difficulty: "Medium", link: "#" },
            { name: "Container With Most Water", difficulty: "Medium", link: "#" },
            { name: "Trapping Rain Water", difficulty: "Hard", link: "#" }
        ]
    },
    {
        topic: "Strings",
        problems: [
            { name: "Valid Palindrome", difficulty: "Easy", link: "#" },
            { name: "Longest Substring Without Repeating Characters", difficulty: "Medium", link: "#" },
            { name: "Group Anagrams", difficulty: "Medium", link: "#" }
        ]
    },
    {
        topic: "Linked List",
        problems: [
            { name: "Reverse Linked List", difficulty: "Easy", link: "#" },
            { name: "Merge Two Sorted Lists", difficulty: "Easy", link: "#" },
            { name: "Linked List Cycle", difficulty: "Easy", link: "#" }
        ]
    },
    {
        topic: "Dynamic Programming",
        problems: [
            { name: "Climbing Stairs", difficulty: "Easy", link: "#" },
            { name: "Coin Change", difficulty: "Medium", link: "#" },
            { name: "Longest Common Subsequence", difficulty: "Medium", link: "#" }
        ]
    }
];

export function renderDSA(container) {
    const allProblems = dsaSheet.flatMap(s => s.problems);
    const totalCount = allProblems.length;
    
    // Update total count in UI if it exists
    const totalEl = document.querySelector('.progress-info span');
    if (totalEl) {
        const completedEl = document.getElementById('dsa-completed');
        totalEl.innerHTML = `Completed: <span id="dsa-completed">${completedEl ? completedEl.innerText : 0}</span>/${totalCount}`;
    }

    container.innerHTML = dsaSheet.map(section => `
        <div class="dsa-topic-section mb-4">
            <h3 class="topic-title">${section.topic}</h3>
            <div class="problem-list glass-card">
                ${section.problems.map(p => `
                    <div class="problem-row">
                        <div class="problem-info">
                            <input type="checkbox" class="problem-checkbox">
                            <span class="problem-name">${p.name}</span>
                        </div>
                        <div class="problem-meta">
                            <span class="diff-badge ${p.difficulty.toLowerCase()}">${p.difficulty}</span>
                            <a href="${p.link}" class="solve-btn">Solve <i data-lucide="external-link" size="12"></i></a>
                        </div>
                    </div>
                `).join('')}
            </div>
        </div>
    `).join('');
    lucide.createIcons();
}
