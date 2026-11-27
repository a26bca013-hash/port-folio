
// Get HTML elements
const promptInput = document.getElementById("promptInput");
const checkBtn = document.getElementById("checkBtn");
const sampleBtn = document.getElementById("sampleBtn");
const clearBtn = document.getElementById("clearBtn");

const scoreElement = document.getElementById("score");
const ratingElement = document.getElementById("rating");
const ratingMessage = document.getElementById("ratingMessage");

const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");

const resultsList = document.getElementById("resultsList");
const suggestionsList = document.getElementById("suggestionsList");
const errorMessage = document.getElementById("errorMessage");

// Define the five prompt components and their keywords
const components = [
    {
        name: "Role",
        keywords: ["act as", "role", "you are", "assume the role"],
        suggestion: "Add a Role: Tell the AI who it should act as. Example: Act as a professional teacher."
    },
    {
        name: "Task",
        keywords: ["task", "create", "write", "explain", "generate",
                   "analyze", "summarize", "design", "develop", "solve"],
        suggestion: "Add a Task: Clearly explain what you want the AI to do. Example: Create a study timetable."
    },
    {
        name: "Context",
        keywords: ["context", "background", "designed for",
                   "target audience", "for college students", "about"],
        suggestion: "Add Context: Provide background information. Example: This timetable is for college students."
    },
    {
        name: "Constraints",
        keywords: ["constraints", "constraint", "limit", "maximum",
                   "minimum", "must", "should", "do not", "avoid",
                   "within", "only"],
        suggestion: "Add Constraints: Mention rules or limitations. Example: Keep it under 200 words."
    },
    {
        name: "Output Format",
        keywords: ["output format", "format", "bullet points",
                   "table", "paragraph", "json", "list",
                   "numbered list", "step by step"],
        suggestion: "Add Output Format: Specify how the response should look. Example: Present the answer in bullet points."
    }
];

// Sample Prompt
const samplePrompt = `Act as a professional career counsellor.

Task:
Create a career guidance plan for students.

Context:
The plan is designed for college students who are exploring career opportunities.

Constraints:
Keep the explanation simple and limit it to 300 words.

Output Format:
Provide the result using clear headings and bullet points.`;

// Load Sample Prompt Button
sampleBtn.addEventListener("click", function () {
    promptInput.value = samplePrompt;
    errorMessage.textContent = "";
});

// Check Prompt Button
checkBtn.addEventListener("click", function () {

    const prompt = promptInput.value.trim();

    // Validate empty input
    if (prompt === "") {
        errorMessage.textContent = "⚠ Please enter a prompt before checking.";
        resetResults();
        return;
    }

    errorMessage.textContent = "";

    // Convert prompt to lowercase for case-insensitive detection
    const lowerPrompt = prompt.toLowerCase();

    let score = 0;
    let detectedCount = 0;

    let resultsHTML = "";
    let suggestionsHTML = "";

    // Check each component
    components.forEach(function (component) {

        // Check whether any keyword exists
        const isDetected = component.keywords.some(function (keyword) {
            return lowerPrompt.includes(keyword.toLowerCase());
        });

        if (isDetected) {
            score += 20;
            detectedCount++;

            resultsHTML += `
                <div class="result-item detected">
                    <span>✓ ${component.name}</span>
                    <span class="status">✓</span>
                </div>
            `;

        } else {

            resultsHTML += `
                <div class="result-item missing">
                    <span>✗ ${component.name}</span>
                    <span class="status">✗</span>
                </div>
            `;

            suggestionsHTML += `
                <li>${component.suggestion}</li>
            `;
        }

    });

    // Display component results
    resultsList.innerHTML = resultsHTML;

    // Display suggestions
    if (suggestionsHTML === "") {
        suggestionsList.innerHTML =
            "<li>🎉 Excellent! Your prompt contains all five components.</li>";
    } else {
        suggestionsList.innerHTML = suggestionsHTML;
    }

    // Display total score
    scoreElement.textContent = score;

    // Update progress bar
    progressBar.style.width = score + "%";
    progressText.textContent = score + "%";

    // Display rating based on score
    let rating = "";
    let message = "";

    if (score === 100) {
        rating = "Excellent";
        message = "Outstanding! Your prompt includes all five components.";
    }
    else if (score === 80) {
        rating = "Very Good";
        message = "Great work! Just one component is missing.";
    }
    else if (score === 60) {
        rating = "Good";
        message = "Good attempt! Improve the missing components.";
    }
    else if (score === 40) {
        rating = "Average";
        message = "Your prompt needs some improvement.";
    }
    else {
        rating = "Needs Improvement";
        message = "Add more details to make your prompt effective.";
    }

    ratingElement.textContent = rating;
    ratingMessage.textContent = message;

});

// Reset Results Function
function resetResults() {

    scoreElement.textContent = "0";
    ratingElement.textContent = "Not Evaluated";
    ratingMessage.textContent = "Check your prompt to see the results.";

    progressBar.style.width = "0%";
    progressText.textContent = "0%";

    resultsList.innerHTML = `
        <div class="placeholder">
            Your analysis results will appear here.
        </div>
    `;

    suggestionsList.innerHTML =
        "<li>Enter a prompt and click Check Prompt.</li>";
}

// Clear Button
clearBtn.addEventListener("click", function () {

    promptInput.value = "";
    errorMessage.textContent = "";

    resetResults();

});
