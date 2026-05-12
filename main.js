/**
 * Veritas AI - Main Application Controller
 */

document.addEventListener('DOMContentLoaded', () => {
    const newsInput = document.getElementById('newsInput');
    const analyzeBtn = document.getElementById('analyzeBtn');
    const refreshBtn = document.getElementById('refreshNews');
    const newsGrid = document.getElementById('newsGrid');
    
    // UI Elements for Results
    const trustScoreEl = document.getElementById('trustScore');
    const scoreCircle = document.getElementById('scoreCircle');
    const verdictText = document.getElementById('verdictText');
    const metricSensational = document.getElementById('metricSensational');
    const metricClickbait = document.getElementById('metricClickbait');
    const metricBias = document.getElementById('metricBias');
    const findingsContainer = document.getElementById('findingsContainer');

    /**
     * Updates the results UI with analysis data
     */
    function updateResultsUI(results) {
        // Update Score
        trustScoreEl.innerText = `${results.score}%`;
        
        // Color based on score
        let color = 'var(--accent-green)';
        let verdict = 'Highly Trustworthy';
        
        if (results.score < 50) {
            color = 'var(--accent-red)';
            verdict = 'Highly Suspicious';
        } else if (results.score < 80) {
            color = 'var(--accent-yellow)';
            verdict = 'Potentially Biased';
        }

        scoreCircle.style.borderColor = color;
        trustScoreEl.style.color = color;
        verdictText.innerText = verdict;
        verdictText.style.color = color;

        // Update Metrics
        metricSensational.innerText = results.metrics.sensational;
        metricClickbait.innerText = results.metrics.clickbait;
        metricBias.innerText = results.metrics.bias;

        // Update Findings
        findingsContainer.innerHTML = '';
        if (results.findings.length > 0) {
            results.findings.forEach(finding => {
                const badge = document.createElement('span');
                badge.className = 'glass';
                badge.style.display = 'inline-block';
                badge.style.padding = '0.4rem 0.8rem';
                badge.style.margin = '0.3rem';
                badge.style.fontSize = '0.75rem';
                badge.style.borderRadius = '2rem';
                badge.style.border = `1px solid ${color}`;
                badge.innerHTML = `<b style="color:${color}">${finding.type}:</b> ${finding.word}`;
                findingsContainer.appendChild(badge);
            });
        } else {
            findingsContainer.innerHTML = '<p style="color:var(--text-dim); font-size:0.875rem;">No suspicious patterns detected.</p>';
        }
    }

    /**
     * Performs analysis on input text
     */
    function handleAnalysis() {
        const text = newsInput.value.trim();
        if (!text) {
            alert("Please enter some text to analyze.");
            return;
        }

        analyzeBtn.innerHTML = '<i data-lucide="loader-2" class="spin"></i> Analyzing...';
        lucide.createIcons();

        // Simulate processing delay for "AI" feel
        setTimeout(() => {
            const results = window.AnalysisLogic.analyzeText(text);
            updateResultsUI(results);
            analyzeBtn.innerHTML = '<i data-lucide="zap" size="18"></i> Run Analysis';
            lucide.createIcons();
        }, 600);
    }

    /**
     * Fetches and displays live news articles
     */
    async function loadNews() {
        newsGrid.innerHTML = '<div class="glass" style="grid-column: span 3; padding: 2rem; text-align: center;">Fetching latest intelligence...</div>';
        
        const articles = await window.NewsService.fetchNews();
        
        newsGrid.innerHTML = '';
        articles.forEach((article, index) => {
            const card = document.createElement('div');
            card.className = 'glass news-card animate-up';
            card.style.animationDelay = `${index * 0.1}s`;
            card.innerHTML = `
                <span class="news-source">${article.source}</span>
                <h3>${article.title}</h3>
                <p>${article.description || 'No description available.'}</p>
                <div style="margin-top: 1rem; display: flex; justify-content: space-between; align-items: center;">
                    <span style="font-size: 0.75rem; color: var(--text-dim);">Unverified Article</span>
                    <button class="analyze-link" style="background:none; border:none; color:var(--primary); cursor:pointer; font-weight:600; font-size:0.875rem;">Analyze Text &rarr;</button>
                </div>
            `;

            // Clicking "Analyze" loads article into input
            card.querySelector('.analyze-link').onclick = (e) => {
                e.stopPropagation();
                newsInput.value = `${article.title}\n\n${article.description}`;
                window.scrollTo({ top: 0, behavior: 'smooth' });
                handleAnalysis();
            };

            newsGrid.appendChild(card);
        });
    }

    // Event Listeners
    analyzeBtn.addEventListener('click', handleAnalysis);
    refreshBtn.addEventListener('click', loadNews);

    // Initial Load
    loadNews();
});
