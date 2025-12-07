// Function to handle page navigation
function navigateTo(pageId) {
    // 1. First, hide ALL pages instantly
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active');
        page.classList.add('hidden');
    });

    // 2. Find the page we want to show
    const target = document.getElementById(pageId);

    // 3. Show it
    if (target) {
        target.classList.remove('hidden');
        // A tiny delay ensures the fade-in animation plays smoothly
        setTimeout(() => {
            target.classList.add('active');
        }, 10);
    } else {
        console.error("❌ Error: Could not find a section with id: " + pageId);
    }
}

// Music Player
function playMusic() {
    const audio = document.getElementById('bg-music');
    if (audio && audio.paused) {
        audio.play().catch(e => console.log("Audio waiting for interaction"));
    }
}

// Quiz Logic
function checkAnswer(isCorrect, btnElement) {
    const feedback = document.getElementById('quiz-feedback');
    const nextBtn = document.getElementById('after-quiz-btn');

    if (isCorrect) {
        btnElement.style.background = "#2ecc71"; // Green
        btnElement.style.color = "white";
        feedback.innerText = "Yesss! You know me so well! 🎉";
        feedback.style.color = "#2ecc71";
        // Trigger confetti
        if (typeof confetti === 'function') {
            confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
        }
        nextBtn.classList.remove('hidden');
    } else {
        btnElement.style.background = "#e74c3c"; // Red
        btnElement.style.color = "white";
        feedback.innerText = "Nope! Try again 😜";
        feedback.style.color = "#e74c3c";
    }
}

// Function to Send Wish via Email
function sendWish() {
    const wishText = document.getElementById('wish-input').value;
    const btn = document.querySelector(".wish-section .btn-primary");

    // 1. Check if they actually typed something
    if (wishText.trim() === "") {
        alert("Hey! You have to make a wish first! 😠");
        return;
    }

    // 2. Change button text so they know it's working
    btn.innerText = "Sending your wish... 🚀";
    btn.disabled = true;

    // 3. Prepare the email parameters
    const templateParams = {
        message: wishText, 
    };

    // 4. Send the email (Your IDs are added here)
    emailjs.send('service_v03xfet', 'template_veftsxo', templateParams)
        .then(function(response) {
            // SUCCESS!
            console.log('SUCCESS!', response.status, response.text);
            
            // Trigger Confetti
            if (typeof confetti === 'function') {
                confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
            }
            
            // Show Success Message
            btn.innerText = "Wish Sent! 🎉";
            btn.style.backgroundColor = "#2ecc71"; // Green
            alert("Your wish has been magically sent! 🌠");
            
        }, function(error) {
            // ERROR
            console.log('FAILED...', error);
            btn.innerText = "Error. Try again.";
            btn.disabled = false;
            alert("Oops! Something went wrong. Check your internet connection.");
        });
}


// 1. Function checks the answer for Question 1
function checkAnswer1(element, status) {
    // ... Your existing code to change button colors (green/red) goes here ...

    // Logic: If the answer is correct (or just selected), show the Next button
    // If you only want them to proceed if the answer is CORRECT:
    if (status === 'correct') {
        document.getElementById('next-btn').style.display = 'inline-block';
    } 
    
    // OR, if you want to let them proceed regardless of right/wrong:
    // document.getElementById('next-btn').style.display = 'inline-block';
}

// 2. Function handles the switch from Q1 to Q2
function goToNextQuestion() {
    // Hide the first question block
    document.getElementById('question-1-block').style.display = 'none';
    
    // Show the second question block
    document.getElementById('question-2-block').style.display = 'block';
}