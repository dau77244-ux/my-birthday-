/* =========================================
   GOOGLE APPS SCRIPT URL
========================================= */

const GOOGLE_SCRIPT_URL =
"https://script.google.com/macros/s/AKfycbzqCxOfRK6ocAz-GW2fYT5gpY1B685omjvgvIrNim0QNKKC-GPb9RTkDsmJhwS1-ag/exec";


/* =========================================
   VARIABLES
========================================= */

let guestName = "";

let noAttempts = 0;

let tripAttempts = 0;

let wheelRotation = 0;

let spinning = false;

let quizIndex = 0;

let selectedAnswers = [];

let musicStarted = false;


/* =========================================
   MUSIC
========================================= */

const music =
    document.getElementById("music");


function startMusic() {

    if (musicStarted) return;

    musicStarted = true;

    music.volume = 0.35;

    music.play().catch(() => {});

}


function toggleMusic() {

    if (music.paused) {

        music.play();

        document.getElementById(
            "musicButton"
        ).textContent = "♫";

    } else {

        music.pause();

        document.getElementById(
            "musicButton"
        ).textContent = "🔇";
    }
}


/* =========================================
   SCREEN NAVIGATION
========================================= */

function showScreen(id) {

    document
        .querySelectorAll(".screen")
        .forEach(screen => {

            screen.classList.remove("active");

        });


    setTimeout(() => {

        document
            .getElementById(id)
            .classList.add("active");

    }, 40);
}


/* =========================================
   NAME
========================================= */

function saveName() {

    startMusic();

    const input =
        document.getElementById("nameInput");

    const name =
        input.value.trim();


    if (!name) {

        input.focus();

        input.style.borderColor =
            "#a21f47";

        return;
    }


    guestName = name;


    document.getElementById(
        "welcomeName"
    ).textContent = guestName;


    document.getElementById(
        "thankName"
    ).textContent = guestName;


    showScreen("wishScreen");
}


/* =========================================
   WISH
========================================= */

function confirmWish() {

    document.getElementById(
        "wishMessage"
    ).textContent =
        "Good answer. Friendship saved. ❤️";


    setTimeout(() => {

        showScreen("thankScreen");

    },700);
}


function escapeNo() {

    const button =
        document.getElementById("noButton");

    const message =
        document.getElementById("wishMessage");


    const messages = [

        "Nice try 😂",

        "You can't escape.",

        "Birthday police activated 🚨",

        "JUST SAY YES 😭",

        "Okay bro, enough 😂"

    ];


    message.textContent =
        messages[
            Math.min(
                noAttempts,
                messages.length - 1
            )
        ];


    noAttempts++;


    if (noAttempts >= 5) {

        button.textContent =
            "YES ❤️";

        button.onclick =
            confirmWish;

        return;
    }


    button.style.position =
        "relative";

    button.style.left =
        `${Math.random() * 80 - 40}px`;

    button.style.top =
        `${Math.random() * 50 - 25}px`;
}


/* =========================================
   PARTY
========================================= */

function goCelebrate() {

    showScreen("celebrateScreen");
}


function chooseParty() {

    drawWheel();

    showScreen("wheelScreen");
}


/* =========================================
   TRIP ESCAPE
========================================= */

function runAwayTrip() {

    const button =
        document.getElementById("tripButton");

    const message =
        document.getElementById("tripMessage");


    const messages = [

        "Trip? Seriously? 😂",

        "Your travel budget has left the chat.",

        "Trip cancelled 💀",

        "₹0 travel budget detected.",

        "STOP TRYING 😭"

    ];


    message.textContent =
        messages[
            Math.min(
                tripAttempts,
                messages.length - 1
            )
        ];


    tripAttempts++;


    button.style.position =
        "fixed";

    button.style.zIndex =
        "9999";


    const x =
        Math.random() *
        (
            window.innerWidth -
            button.offsetWidth -
            30
        );


    const y =
        Math.random() *
        (
            window.innerHeight -
            button.offsetHeight -
            30
        );


    button.style.left =
        Math.max(15,x) + "px";

    button.style.top =
        Math.max(15,y) + "px";
}


/* =========================================
   FOOD WHEEL
========================================= */

const wheel =
    document.getElementById("wheel");

const ctx =
    wheel.getContext("2d");


const foods = [

    ["PIZZA","🍕"],
    ["BURGER","🍔"],
    ["CHICKEN","🍗"],
    ["NOODLES","🍜"],
    ["MOMOS","🥟"],
    ["BIRYANI","🍛"],
    ["FRIES","🍟"],
    ["CAKE","🎂"],
    ["ICE CREAM","🍦"],
    ["BAD LUCK","😈"]

];


function drawWheel() {

    const size =
        wheel.width;

    const center =
        size / 2;

    const radius =
        size / 2 - 10;


    ctx.clearRect(
        0,
        0,
        size,
        size
    );


    const slice =
        Math.PI * 2 / foods.length;


    const colors = [

        "#76112c",
        "#171116",
        "#921a3d",
        "#24171c",
        "#681027",
        "#120e11",
        "#851536",
        "#2a171d",
        "#5c0d23",
        "#a21f47"

    ];


    foods.forEach(
        (food,index) => {

            const start =
                index * slice;

            const end =
                start + slice;


            ctx.beginPath();

            ctx.moveTo(
                center,
                center
            );

            ctx.arc(
                center,
                center,
                radius,
                start,
                end
            );

            ctx.closePath();


            ctx.fillStyle =
                colors[index];

            ctx.fill();


            ctx.strokeStyle =
                "rgba(217,181,104,.6)";

            ctx.lineWidth = 3;

            ctx.stroke();


            ctx.save();


            ctx.translate(
                center,
                center
            );


            ctx.rotate(
                start + slice / 2
            );


            ctx.textAlign =
                "center";


            ctx.font =
                "25px Arial";

            ctx.fillStyle =
                "#fff";


            ctx.fillText(
                food[1],
                radius * .72,
                -5
            );


            ctx.font =
                "bold 12px DM Sans";

            ctx.fillStyle =
                "#f5dda0";


            ctx.fillText(
                food[0],
                radius * .72,
                18
            );


            ctx.restore();

        }
    );


    ctx.beginPath();

    ctx.arc(
        center,
        center,
        radius,
        0,
        Math.PI * 2
    );


    ctx.strokeStyle =
        "#d9b568";

    ctx.lineWidth =
        7;

    ctx.stroke();
}


/* =========================================
   ALWAYS BAD LUCK
========================================= */

function spinWheel() {

    if (spinning) return;


    spinning = true;


    const button =
        document.getElementById("spinButton");

    const message =
        document.getElementById("spinMessage");


    button.disabled = true;

    button.textContent =
        "CALCULATING...";


    message.textContent =
        "Checking your food destiny... 🔮";


    setTimeout(() => {

        message.textContent =
            "Consulting the Birthday Department... 📞";

    },1200);


    setTimeout(() => {

        message.textContent =
            "Checking your luck... 👀";

    },2500);


    const segment =
        360 / foods.length;


    const badLuckIndex = 9;


    const badLuckCenter =
        badLuckIndex * segment +
        segment / 2;


    const target =
        360 - badLuckCenter;


    const extraSpins =
        360 * 8;


    wheelRotation +=
        extraSpins + target;


    wheel.style.transform =
        `rotate(${wheelRotation}deg)`;


    setTimeout(() => {

        message.innerHTML =
            "RESULT: <strong>😈 BAD LUCK!</strong>";

        button.textContent =
            "DESTINY DECIDED";

    },5200);


    setTimeout(() => {

        spinning = false;

        showScreen("badLuckScreen");

    },6200);
}


/* =========================================
   BAD LUCK
========================================= */

function showTreat() {

    showScreen("treatScreen");
}


/* =========================================
   QUIZ
========================================= */

const questions = [

    {
        question:
        "Mera mood kharab ho toh main sabse pehle kya karta hoon?",

        answers: [
            "A) Sabko ignore 😎",
            "B) Music lagata hoon 🎧",
            "C) Khana khata hoon 🍕",
            "D) Tumhe call karta hoon 😂"
        ]
    },

    {
        question:
        "Agar hum dono ko ek saath ₹10 lakh mil jaaye, toh main sabse pehle kya karunga?",

        answers: [
            "A) Trip ✈️",
            "B) Bike/Car 🚗",
            "C) Business start 💼",
            "D) Sab paisa uda dunga 😂"
        ]
    },

    {
        question:
        "Meri sabse dangerous habit kaunsi hai? 😭",

        answers: [
            "A) Late reply",
            "B) Overthinking",
            "C) Bina reason gayab ho jaana",
            "D) Har baat pe “dekhte hain” bolna 😂"
        ]
    },

    {
        question:
        "Agar main achanak bolu “Bhai, mujhe ek serious baat batani hai…” toh tujhe sabse pehle kya lagega? 😂",

        answers: [
            "A) Pakka love story hai ❤️",
            "B) Koi kand ho gaya 💀",
            "C) Paise chahiye honge 💸",
            "D) Is baar sach mein serious hoga 😭"
        ]
    },

    {
        question:
        "Sach-sach batao… agar meri life par movie bane, toh tumhara character kya hoga? 😂",

        answers: [
            "A) Best Friend ❤️",
            "B) Villain 😈",
            "C) Comedy Partner 🤡",
            "D) Background Character 💀"
        ]
    }

];


function startQuiz() {

    quizIndex = 0;

    selectedAnswers = [];

    showScreen("quizScreen");

    loadQuestion();
}


function loadQuestion() {

    const question =
        questions[quizIndex];


    document.getElementById(
        "questionNumber"
    ).textContent =
        quizIndex + 1;


    document.getElementById(
        "questionText"
    ).textContent =
        question.question;


    const container =
        document.getElementById("answers");


    container.innerHTML = "";


    question.answers.forEach(
        answer => {

            const button =
                document.createElement("button");


            button.className =
                "answer";


            button.textContent =
                answer;


            button.onclick =
                () => selectAnswer(
                    answer,
                    button
                );


            container.appendChild(button);

        }
    );
}


function selectAnswer(
    answer,
    button
) {

    document
        .querySelectorAll(".answer")
        .forEach(btn => {

            btn.classList.remove(
                "selected"
            );

        });


    button.classList.add(
        "selected"
    );


    selectedAnswers[
        quizIndex
    ] = answer;


    setTimeout(() => {

        quizIndex++;


        if (
            quizIndex <
            questions.length
        ) {

            loadQuestion();

        } else {

            prepareSubmit();

        }

    },650);
}


/* =========================================
   PREVIEW
========================================= */

function prepareSubmit() {

    for (
        let i = 0;
        i < 5;
        i++
    ) {

        document.getElementById(
            `preview${i + 1}`
        ).textContent =
            selectedAnswers[i];

    }


    showScreen("submitScreen");
}


/* =========================================
   GOOGLE SHEET SUBMIT
========================================= */

function submitAnswers() {

    if (
        selectedAnswers.length !== 5
    ) {

        document.getElementById(
            "submitStatus"
        ).textContent =
            "Please answer all 5 questions.";

        return;
    }


    const button =
        document.getElementById(
            "submitButton"
        );


    const status =
        document.getElementById(
            "submitStatus"
        );


    button.disabled = true;

    button.textContent =
        "SENDING YOUR ANSWERS...";


    status.textContent =
        "Delivering your honesty to Dushyant... 👀";


    /*
        Hidden iframe + POST form.
        This avoids Apps Script CORS issues.
    */

    let iframe =
        document.getElementById(
            "submitFrame"
        );


    if (!iframe) {

        iframe =
            document.createElement(
                "iframe"
            );

        iframe.name =
            "submitFrame";

        iframe.id =
            "submitFrame";

        iframe.style.display =
            "none";

        document.body.appendChild(
            iframe
        );
    }


    const form =
        document.createElement(
            "form"
        );


    form.method =
        "POST";


    form.action =
        GOOGLE_SCRIPT_URL;


    form.target =
        "submitFrame";


    const data = {

        name: guestName,

        q1: selectedAnswers[0],

        q2: selectedAnswers[1],

        q3: selectedAnswers[2],

        q4: selectedAnswers[3],

        q5: selectedAnswers[4]

    };


    Object.entries(data)
        .forEach(
            ([key,value]) => {

                const input =
                    document.createElement(
                        "input"
                    );


                input.type =
                    "hidden";

                input.name =
                    key;

                input.value =
                    value;


                form.appendChild(
                    input
                );

            }
        );


    document.body.appendChild(
        form
    );


    form.submit();


    setTimeout(() => {

        form.remove();


        button.disabled =
            false;


        button.textContent =
            "SUBMITTED ✓";


        showScreen(
            "responseScreen"
        );


    },1800);
}


/* =========================================
   CERTIFICATE
========================================= */

function showCertificate() {

    document.getElementById(
        "certificateName"
    ).textContent =
        guestName;


    showScreen(
        "certificateScreen"
    );
}


/* =========================================
   SURPRISE
========================================= */

function showSurprise() {

    showScreen(
        "surpriseScreen"
    );
}


/* =========================================
   COUNTDOWN
========================================= */

function startCountdown() {

    showScreen(
        "countdownScreen"
    );


    let number = 3;


    const display =
        document.getElementById(
            "countdownNumber"
        );


    display.textContent =
        number;


    const timer =
        setInterval(() => {

            number--;


            if (number > 0) {

                display.textContent =
                    number;


                display.style.animation =
                    "none";


                void display.offsetWidth;


                display.style.animation =
                    "pop .8s ease";

            } else {

                clearInterval(timer);

                showFireworks();

            }

        },1000);
}


/* =========================================
   FIREWORKS
========================================= */

const fireCanvas =
    document.getElementById(
        "fireworks"
    );

const fireCtx =
    fireCanvas.getContext("2d");


let rockets = [];

let particles = [];

let fireworksActive = false;


function resizeFireworks() {

    fireCanvas.width =
        window.innerWidth;

    fireCanvas.height =
        window.innerHeight;
}


window.addEventListener(
    "resize",
    resizeFireworks
);


resizeFireworks();


class Rocket {

    constructor() {

        this.x =
            Math.random() *
            fireCanvas.width;

        this.y =
            fireCanvas.height + 10;


        this.targetX =
            Math.random() *
            fireCanvas.width;


        this.targetY =
            60 +
            Math.random() *
            fireCanvas.height *
            .45;


        const angle =
            Math.atan2(
                this.targetY - this.y,
                this.targetX - this.x
            );


        const speed =
            9 +
            Math.random() * 3;


        this.vx =
            Math.cos(angle) * speed;

        this.vy =
            Math.sin(angle) * speed;
    }


    update() {

        this.x += this.vx;

        this.y += this.vy;


        const distance =
            Math.hypot(
                this.targetX - this.x,
                this.targetY - this.y
            );


        if (distance < 15) {

            explode(
                this.x,
                this.y
            );

            return false;
        }


        return true;
    }


    draw() {

        fireCtx.beginPath();

        fireCtx.arc(
            this.x,
            this.y,
            2,
            0,
            Math.PI * 2
        );


        fireCtx.fillStyle =
            "#f5dda0";


        fireCtx.fill();
    }
}


class Particle {

    constructor(
        x,
        y,
        vx,
        vy,
        color
    ) {

        this.x = x;

        this.y = y;

        this.vx = vx;

        this.vy = vy;

        this.color = color;

        this.life = 1;

        this.decay =
            .012 +
            Math.random() * .012;
    }


    update() {

        this.vy += .045;

        this.vx *= .99;

        this.vy *= .99;

        this.x += this.vx;

        this.y += this.vy;

        this.life -= this.decay;

        return this.life > 0;
    }


    draw() {

        fireCtx.save();

        fireCtx.globalAlpha =
            this.life;

        fireCtx.fillStyle =
            this.color;

        fireCtx.shadowBlur = 12;

        fireCtx.shadowColor =
            this.color;


        fireCtx.beginPath();

        fireCtx.arc(
            this.x,
            this.y,
            2,
            0,
            Math.PI * 2
        );


        fireCtx.fill();

        fireCtx.restore();
    }
}


function explode(x,y) {

    const colors = [

        "#d9b568",
        "#f5dda0",
        "#ffffff",
        "#a21f47",
        "#c63c5c"

    ];


    const color =
        colors[
            Math.floor(
                Math.random() *
                colors.length
            )
        ];


    for (
        let i = 0;
        i < 90;
        i++
    ) {

        const angle =
            Math.random() *
            Math.PI *
            2;


        const speed =
            2 +
            Math.random() * 7;


        particles.push(

            new Particle(

                x,
                y,

                Math.cos(angle) *
                    speed,

                Math.sin(angle) *
                    speed,

                color

            )

        );
    }
}


function fireLoop() {

    if (!fireworksActive)
        return;


    requestAnimationFrame(
        fireLoop
    );


    fireCtx.fillStyle =
        "rgba(2,2,3,.18)";


    fireCtx.fillRect(
        0,
        0,
        fireCanvas.width,
        fireCanvas.height
    );


    rockets =
        rockets.filter(
            rocket => {

                const alive =
                    rocket.update();


                if (alive)
                    rocket.draw();


                return alive;
            }
        );


    particles =
        particles.filter(
            particle => {

                const alive =
                    particle.update();


                if (alive)
                    particle.draw();


                return alive;
            }
        );


    if (
        Math.random() < .045
    ) {

        rockets.push(
            new Rocket()
        );
    }
}


function showFireworks() {

    document.getElementById(
        "finalName"
    ).textContent =
        `Thank you, ${guestName}! ❤️`;


    showScreen(
        "fireworksScreen"
    );


    resizeFireworks();


    fireworksActive = true;


    fireLoop();


    createConfetti();


    for (
        let i = 0;
        i < 8;
        i++
    ) {

        setTimeout(
            () => {

                rockets.push(
                    new Rocket()
                );

            },
            i * 350
        );
    }
}


/* =========================================
   CONFETTI
========================================= */

function createConfetti() {

    const colors = [

        "#d9b568",
        "#f5dda0",
        "#a21f47",
        "#ffffff"

    ];


    for (
        let i = 0;
        i < 120;
        i++
    ) {

        const piece =
            document.createElement(
                "div"
            );


        piece.style.position =
            "fixed";


        piece.style.left =
            Math.random() * 100 +
            "vw";


        piece.style.top =
            "-20px";


        piece.style.width =
            "6px";


        piece.style.height =
            "12px";


        piece.style.background =
            colors[
                Math.floor(
                    Math.random() *
                    colors.length
                )
            ];


        piece.style.zIndex =
            "99999";


        piece.style.pointerEvents =
            "none";


        document.body.appendChild(
            piece
        );


        const animation =
            piece.animate(

                [

                    {
                        transform:
                            "translateY(0) rotate(0deg)"
                    },

                    {
                        transform:
                            `translateY(110vh)
                             translateX(${Math.random()*300-150}px)
                             rotate(720deg)`
                    }

                ],

                {

                    duration:
                        3000 +
                        Math.random() * 2500,

                    easing:
                        "cubic-bezier(.2,.7,.3,1)"

                }
            );


        animation.onfinish =
            () => piece.remove();

    }
}


/* =========================================
   FINAL
========================================= */

function finalPage() {

    fireworksActive = false;


    document.getElementById(
        "finalMessage"
    ).textContent =
        `Thank you for making my birthday special, ${guestName}. ❤️`;


    showScreen(
        "finalScreen"
    );


    setTimeout(
        createConfetti,
        300
    );
}


/* =========================================
   INITIALIZE
========================================= */

drawWheel();