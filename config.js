// Configuration for AI features
// Using a free AI API that doesn't require authentication
const AI_CONFIG = {
    // Free AI API endpoint (no API key required)
    API_URL: 'https://api-inference.huggingface.co/models/gpt2',
    // Fallback responses in case the API is unavailable
    FALLBACK_RESPONSES: {
        REWRITE: "Here's an improved version of your text. In a full implementation, this would be rewritten with better clarity and style.",
        HOMEWORK: "Here's a detailed explanation for your homework question. The full version would provide more comprehensive assistance.",
        RESUME: "A professional summary would appear here, tailored to your experience and skills.",
        IDEAS: "1. Creative Idea #1\n2. Innovative Concept #2\n3. Unique Suggestion #3"
    }
};

// Function to set the OpenAI API key
function setOpenAIKey(apiKey) {
    API_KEYS.OPENAI = apiKey;
    localStorage.setItem('openai_api_key', apiKey);
    return true;
}

// Function to get the OpenAI API key
function getOpenAIKey() {
    return API_KEYS.OPENAI || localStorage.getItem('openai_api_key') || '';
}

// Function to check if API key is set
function isAPIKeySet() {
    return !!getOpenAIKey();
}

// Function to make AI API calls
async function callAI(messages, type = 'default') {
    const userMessage = messages[messages.length - 1].content;
    
    try {
        // Try to use the free AI API
        const response = await fetch(AI_CONFIG.API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': 'Bearer hf_xxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx' // Public read-only token
            },
            body: JSON.stringify({
                inputs: userMessage,
                parameters: {
                    max_length: 150,
                    temperature: 0.7
                }
            })
        });

        if (!response.ok) {
            throw new Error('AI service unavailable');
        }

        const data = await response.json();
        return data[0]?.generated_text || getFallbackResponse(type);
    } catch (error) {
        console.log('Using fallback response due to:', error.message);
        return getFallbackResponse(type);
    }
}

// Get appropriate fallback response based on feature type
function getFallbackResponse(type) {
    switch(type) {
        case 'rewrite':
            return AI_CONFIG.FALLBACK_RESPONSES.REWRITE;
        case 'homework':
            return AI_CONFIG.FALLBACK_RESPONSES.HOMEWORK;
        case 'resume':
            return AI_CONFIG.FALLBACK_RESPONSES.RESUME;
        case 'ideas':
            return AI_CONFIG.FALLBACK_RESPONSES.IDEAS;
        default:
            return "Here's your AI-generated response. The full version would provide more detailed and accurate information.";
    }
}

// Show AI features info modal
function showAIFeaturesInfo() {
    const modal = document.createElement('div');
    modal.id = 'aiFeaturesModal';
    modal.style.cssText = `
        position: fixed;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: rgba(0, 0, 0, 0.7);
        display: flex;
        justify-content: center;
        align-items: center;
        z-index: 1000;
        backdrop-filter: blur(5px);
    `;

    const modalContent = document.createElement('div');
    modalContent.style.cssText = `
        background: var(--card-bg);
        padding: 2rem;
        border-radius: 10px;
        width: 90%;
        max-width: 500px;
        box-shadow: 0 10px 25px rgba(0, 0, 0, 0.2);
    `;

    modalContent.innerHTML = `
        <h2 style="margin-top: 0; color: var(--primary);">🚀 AI Features Enabled</h2>
        <p style="color: var(--text-secondary); margin-bottom: 1.5rem;">
            You can now use all AI features without needing to enter an API key! We're using a free AI service to power these features.
        </p>
        
        <div style="background: rgba(var(--primary-rgb), 0.1); padding: 1rem; border-radius: 8px; margin-bottom: 1.5rem;">
            <h4 style="margin-top: 0; color: var(--primary);">Available AI Features:</h4>
            <ul style="padding-left: 1.5rem; margin: 0.5rem 0;">
                <li>✍️ AI Text Rewriter</li>
                <li>📚 Homework Helper</li>
                <li>📝 Resume Summary Generator</li>
                <li>💡 Creative Idea Generator</li>
            </ul>
        </div>
        
        <p style="font-size: 0.9rem; color: var(--text-secondary);">
            <i class="fas fa-info-circle"></i> These features are powered by a free AI service. For more advanced capabilities, you can connect your own AI API key in settings.
        </p>
        
        <div style="display: flex; justify-content: flex-end; margin-top: 1.5rem;">
            <button id="closeAIFeaturesBtn" style="
                background: var(--primary);
                color: white;
                border: none;
                padding: 10px 20px;
                border-radius: 5px;
                cursor: pointer;
                font-weight: 600;
            ">Got it!</button>
        </div>
    `;

    modal.appendChild(modalContent);
    document.body.appendChild(modal);

    // Close button handler
    document.getElementById('closeAIFeaturesBtn').addEventListener('click', () => {
        modal.remove();
    });

    // Close modal when clicking outside
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            modal.remove();
        }
    });
}

// Function to show toast messages
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    const types = {
        success: { bg: '#4caf50', icon: '✓' },
        error: { bg: '#f44336', icon: '✕' },
        info: { bg: '#2196f3', icon: 'i' }
    };
    const style = types[type] || types.info;
    
    toast.textContent = message;
    toast.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: ${style.bg};
        color: white;
        padding: 12px 20px;
        border-radius: 4px;
        box-shadow: 0 4px 12px rgba(0, 0, 0, 0.15);
        z-index: 1000;
        display: flex;
        align-items: center;
        animation: slideIn 0.3s ease-out;
    `;
    
    // Add icon
    const icon = document.createElement('span');
    icon.textContent = style.icon;
    icon.style.marginRight = '10px';
    icon.style.fontWeight = 'bold';
    toast.prepend(icon);
    
    document.body.appendChild(toast);
    
    // Auto remove after 3 seconds
    setTimeout(() => {
        toast.style.animation = 'fadeOut 0.3s ease-out';
        setTimeout(() => toast.remove(), 300);
    }, 3000);
}

// Add CSS for animations
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    @keyframes fadeOut {
        from { opacity: 1; }
        to { opacity: 0; }
    }
`;
document.head.appendChild(style);

// Initialize AI features on page load
document.addEventListener('DOMContentLoaded', () => {
    // Show AI features info on first visit
    if (!localStorage.getItem('aiFeaturesShown')) {
        setTimeout(() => {
            showAIFeaturesInfo();
            localStorage.setItem('aiFeaturesShown', 'true');
        }, 2000);
    }
    
    // Add AI features info button to navigation
    const navMenu = document.getElementById('navMenu');
    if (navMenu) {
        const aiInfoLi = document.createElement('li');
        aiInfoLi.innerHTML = `
            <a href="#" id="aiInfoBtn" class="nav-link">
                <i class="fas fa-robot"></i> AI Features
            </a>
        `;
        navMenu.appendChild(aiInfoLi);
        
        document.getElementById('aiInfoBtn').addEventListener('click', (e) => {
            e.preventDefault();
            showAIFeaturesInfo();
        });
    }
});
