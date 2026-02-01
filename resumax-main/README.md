# ResuMax

ResuMax is an intelligent system designed to streamline the recruitment process by automatically evaluating and ranking candidate resumes against a given job description. Leveraging the power of Google's Gemini AI, this tool provides in-depth analysis, match scoring, and explainable reports to help HR managers make faster, more informed hiring decisions.

This project was bootstrapped with [Firebase Studio](https://firebase.google.com/studio).

## ✨ Core Features

-   **AI-Powered Text Extraction**: Automatically extracts text from PDF job descriptions and resumes.
-   **Structured Data Conversion**: Converts raw text into structured JSON, identifying key information like skills, experience, and education.
-   **Semantic Match Scoring**: Calculates a match score (0-100) for each resume using weighted criteria and semantic comparison.
-   **Candidate Ranking**: Ranks all resumes from highest to lowest score, providing a clear priority list.
-   **In-depth Gap Analysis**: Identifies what's missing from each resume compared to the job description.
-   **Explainable AI Reports**: Generates human-readable reports explaining *why* each candidate received their score, highlighting specific strengths and gaps with evidence from their resume.
-   **Intuitive UI**: A clean, responsive interface for uploading files, monitoring progress, and exploring results.

## 💻 Tech Stack

-   **Frontend**: Next.js (App Router) with React & TypeScript
-   **Styling**: Tailwind CSS with shadcn/ui components
-   **AI**: Google Gemini API via Genkit
-   **State Management**: React Context (in-memory, client-side)
-   **Charts**: Recharts

## 🚀 Getting Started

### Prerequisites

-   Node.js (v18 or later)
-   npm or yarn

### Environment Variables

To run this project, you will need to add the following environment variables to your `.env.local` file. You can get an API key from [Google AI Studio](https://aistudio.google.com/app/apikey).

`NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here`

### Installation & Setup

1.  **Clone the repository:**
    ```bash
    git clone <repository-url>
    cd resume-match-ai
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up environment variables:**
    Create a `.env.local` file in the root of the project and add your Gemini API key:
    ```
    NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here
    ```

### Running the Application

1.  **Start the development server:**
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:9002`.

2.  **Build for production:**
    ```bash
    npm run build
    ```

3.  **Start the production server:**
    ```bash
    npm run start
    ```

## ⚠️ Known Limitations (MVP)

-   **Client-Side State**: All data (uploaded files, analysis results) is stored in the browser's memory and will be lost on page refresh. This is by design for the MVP.
-   **No Authentication**: There is no user authentication or multi-user support.
-   **File Limits**: The application is currently configured to handle up to 50 resumes per analysis, with a 5MB size limit per file.
