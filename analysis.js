/**
 * Fake News Detection - Core Analysis Logic
 * Implements manual text preprocessing and keyword scoring.
 */

const STOPWORDS = new Set([
    'a', 'an', 'and', 'are', 'as', 'at', 'be', 'but', 'by', 'for', 'if', 'in', 'into', 'is', 'it', 'no', 'not', 'of', 'on', 'or', 'such', 'that', 'the', 'their', 'then', 'there', 'these', 'they', 'this', 'to', 'was', 'will', 'with', 'who', 'whom', 'which', 'has', 'have', 'had', 'been', 'do', 'does', 'did', 'done'
]);

const SENSATIONAL_KEYWORDS = [
    'shocking', 'unbelievable', 'miracle', 'secret', 'conspiracy', 'exposed', 'banned', 'warning', 'emergency',
    'scam', 'hoax', 'proven', 'documented', 'hidden', 'unseen', 'classified', 'forbidden', 'leaked', 'bombshell'
];

const CLICKBAIT_PHRASES = [
    'you won\'t believe', 'what happened next', 'will blow your mind', 'doctors hate this', 'the truth about',
    'secret trick', 'one simple hack', 'this is how', 'finally revealed', 'this is why'
];

const BIASED_ADJECTIVES = [
    'evil', 'vile', 'stupid', 'idiotic', 'brilliant', 'heroic', 'traitor', 'patriot', 'disgusting', 'fake',
    'truth-seeker', 'corrupt', 'biased', 'mainstream', 'narrative', 'globalist', 'regime'
];

/**
 * Cleans text: lowercases, removes special chars, trims.
 */
function cleanText(text) {
    if (!text) return "";
    return text.toLowerCase()
        .replace(/[^\w\s]/g, '') // Remove punctuation
        .replace(/\d+/g, '')     // Remove numbers
        .replace(/\s+/g, ' ')    // Normalize whitespace
        .trim();
}

/**
 * Tokenizes text and removes stopwords.
 */
function getTokens(text) {
    const cleaned = cleanText(text);
    return cleaned.split(' ').filter(token => token.length > 2 && !STOPWORDS.has(token));
}

/**
 * Scores text based on keyword presence.
 * Returns a results object.
 */
function analyzeText(text) {
    const tokens = getTokens(text);
    const lowercaseText = text.toLowerCase();
    
    let sensationalCount = 0;
    let clickbaitCount = 0;
    let biasCount = 0;

    // Check sensational keywords
    SENSATIONAL_KEYWORDS.forEach(word => {
        if (tokens.includes(word)) sensationalCount++;
    });

    // Check clickbait phrases (on raw text for multi-word match)
    CLICKBAIT_PHRASES.forEach(phrase => {
        if (lowercaseText.includes(phrase)) clickbaitCount++;
    });

    // Check biased adjectives
    BIASED_ADJECTIVES.forEach(word => {
        if (tokens.includes(word)) biasCount++;
    });

    // Heuristics
    const totalTriggers = sensationalCount + clickbaitCount + biasCount;
    const density = tokens.length > 0 ? (totalTriggers / tokens.length) * 100 : 0;
    
    // Calculate Trust Score (0-100)
    // 100 is perfectly reliable, 0 is definitely suspicious.
    // Penalty scales with trigger count and density.
    let trustScore = 100;
    trustScore -= (sensationalCount * 10);
    trustScore -= (clickbaitCount * 15);
    trustScore -= (biasCount * 8);
    
    // Cap score
    trustScore = Math.max(0, Math.min(100, trustScore));

    return {
        score: trustScore,
        metrics: {
            sensational: sensationalCount,
            clickbait: clickbaitCount,
            bias: biasCount,
            density: density.toFixed(2)
        },
        findings: [
            ...SENSATIONAL_KEYWORDS.filter(w => tokens.includes(w)).map(w => ({ type: 'Sensational', word: w })),
            ...BIASED_ADJECTIVES.filter(w => tokens.includes(w)).map(w => ({ type: 'Bias', word: w }))
        ]
    };
}

// Export for browser use
if (typeof window !== 'undefined') {
    window.AnalysisLogic = { analyzeText };
}
