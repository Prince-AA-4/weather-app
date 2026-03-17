const form = document.getElementById('wrapper');
let input = document.getElementById('verse-input');
const button = document.getElementById('reveal');
const loadingSpinner = document.getElementById('loading-spinner');
const resultContainer = document.getElementById('result-container');


const fetchVerse = async (reference) => {
    try {
        const response = await fetch(`https://bible-api.com/${encodeURIComponent(reference)}`);
        if (!response.ok) {
            throw new Error();
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error(error);
    }
};

const displayVerse = (data) => {
    resultContainer.innerHTML = `
        <h3>${data.reference}</h3>
        <p>${data.text}</p>
    `;
};

const showError = (message) =>{
    resultContainer.innerHTML = `<p style="color: red;">${message}</p>`;
}

form.addEventListener("submit", async (e) => {
    e.preventDefault();
    let verse = input.value.trim();

    if (!verse) {
        showError("Kindly provide a reference");
        return;
    }
    loadingSpinner.style.display = "block";
    resultContainer.innerHTML = "";

    try {
        const data1 = await fetchVerse(verse);
        
        if (data1) {
            displayVerse(data1);
        } else {
            showError("Verse not found. Please check your reference.");
        }
    } catch (error) {
        showError("Something went wrong. Try again later.");
    } finally {
        loadingSpinner.style.display = "none";
        input.value ="";
    }
});

