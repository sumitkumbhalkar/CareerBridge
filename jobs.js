export const jobs = [
    {
        id: 1,
        title: "Frontend Developer",
        company: "Google",
        location: "Mountain View, CA (Remote)",
        type: "Full-time",
        salary: "$120k - $180k",
        logo: "https://www.google.com/images/branding/googlelogo/2x/googlelogo_color_92x30dp.png",
        tags: ["React", "TypeScript", "Tailwind"]
    },
    {
        id: 2,
        title: "SDE Intern",
        company: "Amazon",
        location: "Bangalore, India",
        type: "Internship",
        salary: "₹80k/month",
        logo: "https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg",
        tags: ["Java", "AWS", "DSA"]
    },
    {
        id: 3,
        title: "Backend Engineer",
        company: "Meta",
        location: "London, UK",
        type: "Full-time",
        salary: "£90k - £130k",
        logo: "https://upload.wikimedia.org/wikipedia/commons/7/7b/Meta_Platforms_Inc._logo.svg",
        tags: ["Python", "Go", "Distributed Systems"]
    },
    {
        id: 4,
        title: "Full Stack Developer",
        company: "Netflix",
        location: "Los Gatos, CA",
        type: "Full-time",
        salary: "$150k - $220k",
        logo: "https://upload.wikimedia.org/wikipedia/commons/0/08/Netflix_2015_logo.svg",
        tags: ["Node.js", "React", "GraphQL"]
    }
];

export function renderJobs(container, filter = 'all', query = '') {
    let filteredJobs = filter === 'all' ? jobs : jobs.filter(j => j.type.toLowerCase() === filter.toLowerCase());
    
    if (query) {
        filteredJobs = filteredJobs.filter(j => 
            j.title.toLowerCase().includes(query) || 
            j.company.toLowerCase().includes(query) ||
            j.tags.some(t => t.toLowerCase().includes(query))
        );
    }
    
    container.innerHTML = filteredJobs.map(job => `
        <div class="job-card glass-card p-4">
            <div class="job-header">
                <div class="company-logo">
                    <img src="${job.logo}" alt="${job.company}" style="height: 24px;">
                </div>
                <span class="job-type-tag">${job.type}</span>
            </div>
            <h3 class="mt-2">${job.title}</h3>
            <p class="company-name">${job.company}</p>
            <div class="job-details mt-3">
                <span class="detail-item"><i data-lucide="map-pin" size="14"></i> ${job.location}</span>
                <span class="detail-item"><i data-lucide="dollar-sign" size="14"></i> ${job.salary}</span>
            </div>
            <div class="tags mt-3">
                ${job.tags.map(tag => `<span class="tag">${tag}</span>`).join('')}
            </div>
            <button class="btn-primary w-full mt-4">Apply Now</button>
        </div>
    `).join('');
    
    lucide.createIcons();
}
