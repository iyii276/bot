// GPT-powered AI Chatbot
async function getAIResponse(input) {
    const apiKey = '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'; // <-- Replace with your OpenAI API key
    const endpoint = 'https://api.openai.com/v1/chat/completions';
    const headers = {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${apiKey}`
    };
    const body = {
        model: 'gpt-3.5-turbo',
        messages: [
            { role: 'system', content: 'You are a helpful assistant.' },
            { role: 'user', content: input }
        ]
    };
    try {
        const response = await fetch(endpoint, {
            method: 'POST',
            headers: headers,
            body: JSON.stringify(body)
        });
        const data = await response.json();
        if (data.choices && data.choices.length > 0) {
            return data.choices[0].message.content;
        } else {
            return 'Sorry, I could not get a response from GPT.';
        }
    } catch (error) {
        return 'Error connecting to GPT: ' + error.message;
    }
}


// Connect to HTML elements
window.onload = function() {
    const inputBox = document.getElementById('userInput');
    const sendBtn = document.getElementById('sendBtn');
    const chatBox = document.getElementById('chatBox');

    sendBtn.onclick = async function() {
        const userText = inputBox.value;
        if (userText.trim() === '') return;
        const userDiv = document.createElement('div');
        userDiv.className = 'user-msg';
        userDiv.textContent = 'You: ' + userText;
        chatBox.appendChild(userDiv);

        // Show loading message
        const aiDiv = document.createElement('div');
        aiDiv.className = 'ai-msg';
        aiDiv.textContent = 'AI: ...thinking...';
        chatBox.appendChild(aiDiv);
        chatBox.scrollTop = chatBox.scrollHeight;

        // Get GPT response
        const aiResponse = await getAIResponse(userText);
        aiDiv.textContent = 'AI: ' + aiResponse;

        inputBox.value = '';
        chatBox.scrollTop = chatBox.scrollHeight;
    };
};
