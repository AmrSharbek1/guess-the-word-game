//setting game name 
let gameName = "Guess the word";
document.title = gameName;
document.querySelector("h1").innerHTML = gameName;
document.querySelector("footer").innerHTML = `${gameName} game created by Amr Sharbek (K.F.K)`;
//setting game options  
let numbersOfTries = 6;
let numbersOfLetter = 6;
let currentTry = 1;
let numberOfHints = 2;
// manage hints 
// hints نحط عدد 
document.querySelector(".hint span").innerHTML = numberOfHints;
//  hintsزر 
const getHintButton = document.querySelector(".hint");
//  function : getHintعند الضغط عل الزر بتتنفذ  
getHintButton.addEventListener("click", getHint);
// الكلمات يلي لح يشتغل البرنامج عليها
let wordToGuess = "";
let words = ["Create", "Update", "Delete", "Master", "Branch", "Mainly", "Elzero", "School"];
// اختيار كلمة عشوائيةْ
wordToGuess = words[Math.floor(Math.random() * words.length)].toLowerCase();
console.log(wordToGuess)
// متغير الرسالة
let messageArea = document.querySelector(".message");


function generateInput() {
    const inputsContainer = document.querySelector(".inputs");
    for (let i = 1; i <= numbersOfTries; i++) {
        const tryDiv = document.createElement("div");
        tryDiv.classList.add(`try-${i}`);
        tryDiv.innerHTML = `<span>try ${i} </span>`;
        if (i !== 1) {
            tryDiv.classList.add("disabled-inputs")
        }
        for (let j = 1; j <= numbersOfLetter; j++) {
            const input = document.createElement("input");
            input.type = "text";
            input.id = `guess-${i}-letter-${j}`;
            input.setAttribute("maxlength", "1");
            tryDiv.appendChild(input);
        }
        inputsContainer.appendChild(tryDiv);
    }
    inputsContainer.children[0].children[1].focus();
    // disable all inputs except the first one 
    const inputsInDisabledDiv = document.querySelectorAll(".disabled-inputs input");
    inputsInDisabledDiv.forEach(input => (input.disabled = true));
    const inputs = document.querySelectorAll("input");
    inputs.forEach((input, index) => {
        input.addEventListener("input", function () {
            this.value = this.value.toUpperCase();// تحويل القيمة الى حرف كبير
            const nextInput = inputs[index + 1];
            if (nextInput) nextInput.focus();
        })
        input.addEventListener("keydown", function (event) {
            const currentIndex = Array.from(inputs).indexOf(event.target);
            // التحكم بالاسهم 
            if (event.key == "ArrowRight") {
                const nextInput = currentIndex + 1;
                if (nextInput < inputs.length) inputs[nextInput].focus();
            }
            if (event.key == "ArrowLeft") {
                const prevInput = currentIndex - 1;
                if (prevInput >= 0) inputs[prevInput].focus();
            }
        })
    })
}
const guessButton = document.querySelector(".check");
guessButton.addEventListener("click", handleGuesses);

function handleGuesses() {
    let successGuess = true;
    console.log(wordToGuess);
    for (let i = 1; i <= numbersOfLetter; i++) {
        const inputField = document.querySelector(`#guess-${currentTry}-letter-${i}`);
        const letter = inputField.value.toLowerCase();//تحويل للصغير
        const actualLetter = wordToGuess[i - 1];
        //game logic
        if (letter === actualLetter) {
            inputField.classList.add("yes-in-place")
        } else if (wordToGuess.includes(letter) && letter !== "") {
            inputField.classList.add("not-in-place");
            successGuess = false;
        } else {
            inputField.classList.add("no");
            successGuess = false
        }
    }
    //check if user win or lose

    if (successGuess) {// هون وقت بيكتب الكلمة كاملة صح
        messageArea.innerHTML = `you win the word <span>${wordToGuess}</span>`;
        if (numberOfHints === 2) {
            messageArea.innerHTML = `<p> congratz you didn't use hints</p>`;
        }
        // بدنا نضيف كلاس ايقاف الكتابة عل الكل منشان ما تقعد تكبس
        let allTries = document.querySelectorAll(".inputs > div");
        allTries.forEach((trydiv) => trydiv.classList.add("disabled-inputs"));

        // كمان الزر لزم نضيف عليه
        guessButton.disabled = true;
        getHintButton.disabled = true;
    } else {
        // استدعاء العنصر و وضع عليه الكلاس منشان يصير غامق وما يقدر المستخدم يعمل شي 
        document.querySelector(`.try-${currentTry}`).classList.add("disabled-inputs");
        // العناصر الداخلية
        const currentTryInputs = document.querySelectorAll(`.try-${currentTry} input`);
        currentTryInputs.forEach((input) => (input.disabled = true));
        // للانتقال للمحاولة يلي بعدها
        currentTry++;
        // للازلة الكلاس عن المحاولة التالية

        const nextTryInputs = document.querySelectorAll(`.try-${currentTry} input`);
        nextTryInputs.forEach((input) => (input.disabled = false))
        let el = document.querySelector(`.try-${currentTry}`);
        // عملنا هدا الشرط منشان ما يصير خطأ لانو بالاخر لح يصير برات مجال المحاولات و يصر العنصر غير موجود
        if (el) {
            document.querySelector(`.try-${currentTry}`).classList.remove("disabled-inputs");
            //input منشان فورا ينقلك للمحاولة التالية و يأشر عل ال 
            el.children[1].focus();
        } else {
            guessButton.disabled = true;
            getHintButton.disabled = true;
            messageArea.innerHTML = ` You lose the word is <span> ${wordToGuess} </span> `;
        }
    }
}
function getHint() {
    if (numberOfHints > 0) {
        numberOfHints--;
        document.querySelector(".hint span").innerHTML = numberOfHints;
    }
    if (numberOfHints === 0) {
        // لما يصير صفر بسكر الزر
        getHintButton.disabled = true;
    }
    // يلي شغالة  input بجيب ال 
    const enabledInputs = document.querySelectorAll("input:not([disabled])");
    // يلي فاضيين input بجيب ال
    const emptyEnabledInput = Array.from(enabledInputs).filter((input) => input.value === "");
    if (emptyEnabledInput.length > 0) {
        const randomIndex = Math.floor(Math.random() * emptyEnabledInput.length);

        const randomInput = emptyEnabledInput[randomIndex];

        const indexToFill = Array.from(enabledInputs).indexOf(randomInput);
        // منشان نجيب الحرف يلي لازم ينكتب
        if (indexToFill !== -1) {
            randomInput.value = wordToGuess[indexToFill].toUpperCase();
        }
    }
}
function handleBackSpace(event) {
    if (event.key === "Backspace") {
        const inputs = document.querySelectorAll("input:not([disabled])");
        const currentIndex = Array.from(inputs).indexOf(document.activeElement);
        console.log(currentIndex);
        if(currentIndex > 0 ){
            const currentInput = inputs[currentIndex]; 
            const prevInput = inputs [currentIndex -1];
            currentInput.value  ="";
               prevInput.value  ="";
            prevInput.focus();
        }
    }
}
document.addEventListener("keydown", handleBackSpace);
window.onload = function () {
    generateInput();
}