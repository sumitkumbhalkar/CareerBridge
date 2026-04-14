import { renderJobs } from './jobs.js';
import { renderPrep } from './prep.js';
import { renderCompanies } from './companies.js';
import { renderDSA } from './dsa.js';

document.addEventListener('DOMContentLoaded', () => {
    // Initialize Lucide Icons
    lucide.createIcons();

    // Navigation Logic
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');

    function showSection(sectionId) {
        sections.forEach(s => s.classList.remove('active'));
        navLinks.forEach(l => l.classList.remove('active'));
        
        const targetSection = document.getElementById(sectionId);
        const targetLink = document.querySelector(`[data-section="${sectionId}"]`);
        
        if (targetSection) targetSection.classList.add('active');
        if (targetLink) targetLink.classList.add('active');

        // Load specific data for section
        loadSectionData(sectionId);
    }

    function loadSectionData(id) {
        switch(id) {
            case 'jobs':
                renderJobs(document.getElementById('jobs-container'));
                break;
            case 'prep':
                renderPrep(document.getElementById('prep-container'));
                break;
            case 'companies':
                renderCompanies(document.getElementById('companies-container'));
                break;
            case 'dsa':
                renderDSA(document.getElementById('dsa-topics-container'));
                break;
        }
    }

    // Theme Toggle Logic
    const themeToggle = document.getElementById('theme-toggle');
    const body = document.body;

    // Check for saved theme
    const savedTheme = localStorage.getItem('theme') || 'dark-theme';
    if (savedTheme === 'light-theme') {
        body.classList.add('light-theme');
        body.classList.remove('dark-theme');
    } else {
        body.classList.add('dark-theme');
        body.classList.remove('light-theme');
    }
    updateThemeIcon();

    themeToggle.addEventListener('click', () => {
        const isDark = body.classList.contains('dark-theme');
        if (isDark) {
            body.classList.remove('dark-theme');
            body.classList.add('light-theme');
            localStorage.setItem('theme', 'light-theme');
        } else {
            body.classList.remove('light-theme');
            body.classList.add('dark-theme');
            localStorage.setItem('theme', 'dark-theme');
        }
        updateThemeIcon();
    });

    function updateThemeIcon() {
        const themeIcon = themeToggle.querySelector('i, svg');
        const isDark = body.classList.contains('dark-theme');
        const iconName = isDark ? 'moon' : 'sun';
        
        if (themeIcon) {
            // If it's already an SVG from Lucide, we might need to replace it or just change the data-lucide
            const newIcon = document.createElement('i');
            newIcon.setAttribute('data-lucide', iconName);
            themeIcon.replaceWith(newIcon);
            lucide.createIcons();
        }
    }

    // Search Logic
    const searchInput = document.querySelector('.search-bar input');
    searchInput.addEventListener('input', (e) => {
        const query = e.target.value.toLowerCase();
        const activeSection = document.querySelector('.section.active').id;
        if (activeSection === 'jobs') {
            renderJobs(document.getElementById('jobs-container'), document.getElementById('job-type').value, query);
        }
    });

    // Job Filter Logic
    const jobTypeSelect = document.getElementById('job-type');
    if (jobTypeSelect) {
        jobTypeSelect.addEventListener('change', (e) => {
            renderJobs(document.getElementById('jobs-container'), e.target.value, searchInput.value);
        });
    }

    // DSA Progress Logic
    document.addEventListener('change', (e) => {
        if (e.target.classList.contains('problem-checkbox')) {
            updateDSAProgress();
        }
    });

    function updateDSAProgress() {
        const total = document.querySelectorAll('.problem-checkbox').length;
        const completed = document.querySelectorAll('.problem-checkbox:checked').length;
        const percentage = total > 0 ? Math.round((completed / total) * 100) : 0;
        
        const countEl = document.getElementById('dsa-completed');
        const percentEl = document.getElementById('dsa-percentage');
        const fillEl = document.querySelector('.progress-fill');
        
        if (countEl) countEl.innerText = completed;
        if (percentEl) percentEl.innerText = `${percentage}%`;
        if (fillEl) fillEl.style.width = `${percentage}%`;
    }

    // Apply Button Feedback
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('btn-primary') && e.target.innerText === 'Apply Now') {
            const originalText = e.target.innerText;
            e.target.innerText = 'Applied ✓';
            e.target.style.background = '#10b981';
            setTimeout(() => {
                e.target.innerText = originalText;
                e.target.style.background = '';
            }, 2000);
        }
    });

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const sectionId = link.getAttribute('data-section');
            showSection(sectionId);
            window.location.hash = sectionId;
        });
    });

    // Handle initial hash
    const initialHash = window.location.hash.substring(1) || 'dashboard';
    showSection(initialHash);

    // Prep Tabs Handle
    document.addEventListener('click', (e) => {
        if (e.target.classList.contains('tab-btn')) {
            const tabs = document.querySelectorAll('.tab-btn');
            tabs.forEach(t => t.classList.remove('active'));
            e.target.classList.add('active');
            renderPrep(document.getElementById('prep-container'), e.target.getAttribute('data-tab'));
        }
    });

    // Dashboard special data
    renderJobs(document.getElementById('trending-jobs-list'));
});
