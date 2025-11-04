let currentAudioBlob = null;

async function generateSpeech() {
    const textInput = document.getElementById('text-input');
    const voiceSelect = document.getElementById('voice-select');
    const modelSelect = document.getElementById('model-select');
    const generateBtn = document.getElementById('generate-btn');
    const loading = document.getElementById('loading');
    const audioPlayer = document.getElementById('audio-player');
    const errorDiv = document.getElementById('error');
    const audio = document.getElementById('audio');

    const text = textInput.value.trim();

    // Validate input
    if (!text) {
        showError('Please enter some text to convert to speech');
        return;
    }

    // Clear previous error and audio
    errorDiv.classList.add('hidden');
    audioPlayer.classList.add('hidden');

    // Show loading state
    loading.classList.remove('hidden');
    generateBtn.disabled = true;

    try {
        const response = await fetch('/api/tts', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                text: text,
                voice: voiceSelect.value,
                model: modelSelect.value
            })
        });

        if (!response.ok) {
            const errorData = await response.json().catch(() => ({}));
            throw new Error(errorData.message || `Server error: ${response.status}`);
        }

        // Get the audio blob
        const blob = await response.blob();
        currentAudioBlob = blob;

        // Create a URL for the audio
        const audioUrl = URL.createObjectURL(blob);

        // Set the audio source and show player
        audio.src = audioUrl;
        audioPlayer.classList.remove('hidden');

        // Auto-play the audio
        audio.play().catch(err => {
            console.log('Auto-play prevented:', err);
        });

    } catch (error) {
        console.error('Error:', error);
        showError(error.message || 'Failed to generate speech. Please try again.');
    } finally {
        loading.classList.add('hidden');
        generateBtn.disabled = false;
    }
}

function downloadAudio() {
    if (!currentAudioBlob) {
        showError('No audio to download');
        return;
    }

    const url = URL.createObjectURL(currentAudioBlob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'speech.mp3';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
}

function showError(message) {
    const errorDiv = document.getElementById('error');
    errorDiv.textContent = message;
    errorDiv.classList.remove('hidden');
}

// Allow Enter key to submit (with Shift+Enter for new line)
document.getElementById('text-input').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
        e.preventDefault();
        generateSpeech();
    }
});
