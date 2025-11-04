# OpenAI Text-to-Speech Web App

A simple and elegant web application that converts text to speech using OpenAI's TTS (Text-to-Speech) API.

## Features

- Clean and modern user interface
- Multiple voice options (Alloy, Echo, Fable, Onyx, Nova, Shimmer)
- Two quality models (TTS-1 for faster generation, TTS-1-HD for higher quality)
- Audio playback directly in the browser
- Download generated audio as MP3 files
- Responsive design for mobile and desktop

## Prerequisites

- Node.js (v14 or higher)
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd claudius
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file from the example:
```bash
cp .env.example .env
```

4. Add your OpenAI API key to the `.env` file:
```
OPENAI_API_KEY=your_actual_api_key_here
```

## Usage

1. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

2. Open your browser and navigate to:
```
http://localhost:3000
```

3. Enter your text, select a voice and model, then click "Generate Speech"

4. The audio will automatically play and you can download it if desired

## API Endpoints

### POST /api/tts
Generate speech from text.

**Request body:**
```json
{
  "text": "Your text here",
  "voice": "alloy",
  "model": "tts-1"
}
```

**Available voices:** alloy, echo, fable, onyx, nova, shimmer

**Available models:** tts-1, tts-1-hd

**Response:** Audio file (audio/mpeg)

### GET /api/health
Health check endpoint.

**Response:**
```json
{
  "status": "ok"
}
```

## Project Structure

```
claudius/
├── server.js           # Express server with OpenAI TTS integration
├── package.json        # Project dependencies and scripts
├── .env.example        # Example environment variables
├── .gitignore         # Git ignore rules
├── README.md          # This file
└── public/            # Frontend files
    ├── index.html     # Main HTML page
    ├── styles.css     # Styling
    └── script.js      # Client-side JavaScript
```

## Technologies Used

- **Backend:** Node.js, Express
- **Frontend:** HTML5, CSS3, JavaScript (Vanilla)
- **API:** OpenAI TTS API
- **Environment Management:** dotenv

## Cost Considerations

OpenAI's TTS API charges per character processed. Check the [OpenAI pricing page](https://openai.com/api/pricing/) for current rates.

## License

MIT