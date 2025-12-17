// 1. DATA CONFIGURATION
const questions = [
    {
        question: "How would you describe your ideal weekend outfit?",
        options: ["Oversized hoodie and statement sneakers", "Clean neutrals, quality basics", "Technical jacket with lots of pockets", "Vintage-inspired classics"]
    },
    {
        question: "Which color palette speaks to you the most?",
        options: ["Monochrome Black & Grey", "Earthy Tones (Beige, Olive, Brown)", "Bold Neon & High Contrast", "Soft Pastels & White"]
    },
    {
        question: "Pick your footwear of choice.",
        options: ["Chunky Dad Sneakers", "Chelsea Boots or Loafers", "High-Performance Running Shoes", "Classic Canvas Trainers"]
    },
    {
        question: "What is your top priority when buying clothes?",
        options: ["Comfort and Hype", "Versatility and Fabric Quality", "Functionality and Durability", "Uniqueness and Story"]
    },
    {
        question: "Choose a style icon or vibe.",
        options: ["Streetwear Hypebeast", "Scandinavian Minimalist", "Cyberpunk Futurist", "Retro 90s Aesthetic"]
    }
];

const resultsData = {
    0: { title: "The Urban Rebel", desc: "You thrive on energy and expression. Your style is bold, comfortable, and always makes a statement." },
    1: { title: "The Modern Minimalist", desc: "You appreciate clean lines, neutral palettes, and high-quality basics. Less is always more." },
    2: { title: "The Future Nomad", desc: "You prioritize utility and innovation. Your wardrobe features technical fabrics and a futuristic edge." },
    3: { title: "The Retro Modernist", desc: "You have an old soul. You love vintage silhouettes and clothing that tells a story." }
};

// 2. STATE MANAGEMENT
let currentQuestionIndex = 0;
let userScores = [0, 0, 0, 0];

// 3. DOM ELEMENTS
const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const questionTracker = document.getElementById('question-tracker');
const percentageTracker = document.getElementById('percentage-tracker');
const progressFill = document.getElementById('progress-fill');
const quizUI = document.getElementById('quiz-ui');
const resultUI = document.getElementById('result-ui');
const resultTitle = document.querySelector('.result-title');
const resultDesc = document.querySelector('.result-desc');
const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const navLinks = document.getElementById('navLinks');
const navAnchorLinks = document.querySelectorAll('.nav-links a');
const pills = document.querySelectorAll('.pill');

// 4. NAVBAR & NAVIGATION LOGIC
if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        mobileMenuBtn.classList.toggle('active');
    });
}

// Close mobile menu when a link is clicked
navAnchorLinks.forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
        mobileMenuBtn.classList.remove('active');
    });
});

// 5. INTERACTIVE ELEMENTS (Pills)
pills.forEach(pill => {
    pill.addEventListener('click', () => {
        pills.forEach(p => p.classList.remove('active'));
        pill.classList.add('active');
    });
});

// 6. QUIZ LOGIC
function loadQuestion() {
    if (!questionText) return; 

    const currentQuestion = questions[currentQuestionIndex];
    
    // Animation for text fade
    questionText.style.opacity = 0;
    setTimeout(() => {
        questionText.textContent = currentQuestion.question;
        questionText.style.opacity = 1;
    }, 200);

    // Update Progress
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressFill.style.width = `${progress}%`;
    questionTracker.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}`;
    percentageTracker.textContent = `${Math.round(progress)}% Complete`;

    // Render Options
    optionsContainer.innerHTML = '';
    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.classList.add('option-btn');
        button.textContent = option;
        button.onclick = () => selectOption(button, index);
        optionsContainer.appendChild(button);
    });
}

function selectOption(button, index) {
    const allButtons = document.querySelectorAll('.option-btn');
    allButtons.forEach(btn => btn.style.pointerEvents = 'none');
    button.classList.add('selected');

    userScores[index]++;

    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    }, 600);
}

function showResults() {
    quizUI.style.display = 'none';
    resultUI.style.display = 'block';

    let maxScore = -1;
    let winningIndex = 0;

    userScores.forEach((score, i) => {
        if (score > maxScore) {
            maxScore = score;
            winningIndex = i;
        }
    });

    const finalResult = resultsData[winningIndex];
    resultTitle.textContent = finalResult.title;
    resultDesc.textContent = finalResult.desc;
}

// 7. REVEAL ON SCROLL LOGIC
const observerOptions = {
    threshold: 0.15,
    rootMargin: "0px 0px -50px 0px"
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    observer.observe(el);
});

// 8. INITIALIZE
document.addEventListener('DOMContentLoaded', () => {
    if (quizUI) loadQuestion();
});

    (function() {
    emailjs.init("0UQJafFqHEvqkUlPB"); 
})();

document.addEventListener('DOMContentLoaded', () => {
    const orderForm = document.querySelector('.checkout-form');
    const modal = document.getElementById('thankYouModal');

    if (!orderForm) {
        console.error("Form not found! Check if class '.checkout-form' exists in HTML.");
        return;
    }

    orderForm.addEventListener('submit', function(e) {
        e.preventDefault();
        console.log("Form submitted, preparing to send email...");

        // Disable button to prevent double clicks
        const submitBtn = orderForm.querySelector('.place-order-btn');
        if(submitBtn) submitBtn.innerText = "Processing...";

        const orderId = "TS-" + Math.floor(1000 + Math.random() * 9000);
        const currentTime = new Date().toLocaleString();

        const formData = {
            name: document.getElementById('fullname').value,
            customer_email: document.getElementById('email').value,
            time: currentTime,
            order_id: orderId,
            address: document.getElementById('address').value,
            city: document.getElementById('city').value,
            total: "$489.00",
            items: "Essential Overcoat (Classic Revival)"
        };

        emailjs.send('service_rmrbr4o', 'template_l7dj0dc', formData)
            .then(function(response) {
                console.log("SUCCESS!", response.status, response.text);
                modal.style.display = 'flex'; 
                orderForm.reset();
                if(submitBtn) submitBtn.innerText = "PLACE ORDER";
            }, function(error) {
                console.error("FAILED...", error);
                alert("Email failed to send. Check console for error details.");
                if(submitBtn) submitBtn.innerText = "PLACE ORDER";
            });
    });
});

// Use this function to hide the modal
function closeModal() {
    const modal = document.getElementById('thankYouModal');
    modal.style.display = 'none';
    window.location.href = 'cart.html'; 
}