/**
 * News API Integration
 * Fetches articles and provides mock data as fallback.
 */

const MOCK_NEWS = [
    {
        title: "SHOCKING: Scientists Discover Secret Miracle Cure Forbidden by Big Pharma!",
        description: "A classified bombshell report leaked today reveals a secret hack that doctors hate. You won't believe what happened next...",
        source: "The Daily Scoop",
        url: "#"
    },
    {
        title: "Economy Shows Steady Growth as Inflation Decelerates",
        description: "Official reports from the Labor Department suggest a cooling market with consistent job gains across the manufacturing sector.",
        source: "Financial Times",
        url: "#"
    },
    {
        title: "UFO CONSPIRACY: Hidden Government Bunker Exposed in Forbidden Zone!",
        description: "Whistleblowers reveal the truth about the unseen visitors. This is why the mainstream narrative is a scam.",
        source: "Mystery Wire",
        url: "#"
    },
    {
        title: "New Park Opens in Downtown Seattle to Public Acclaim",
        description: "The city council inaugurated the 5-acre green space today, featuring sustainable design and community-focused amenities.",
        source: "Seattle Post",
        url: "#"
    }
];

class NewsAPI {
    constructor(apiKey = null) {
        this.apiKey = apiKey;
        this.baseUrl = 'https://gnews.io/api/v4/search';
    }

    async fetchNews(query = 'world') {
        if (!this.apiKey) {
            console.warn("No API key provided. Using mock data.");
            return new Promise((resolve) => {
                setTimeout(() => resolve(MOCK_NEWS), 800);
            });
        }

        try {
            const response = await fetch(`${this.baseUrl}?q=${query}&token=${this.apiKey}&lang=en`);
            const data = await response.json();
            return data.articles.map(a => ({
                title: a.title,
                description: a.description,
                source: a.source.name,
                url: a.url
            }));
        } catch (error) {
            console.error("API Fetch Error:", error);
            return MOCK_NEWS;
        }
    }
}

if (typeof window !== 'undefined') {
    window.NewsService = new NewsAPI();
}
