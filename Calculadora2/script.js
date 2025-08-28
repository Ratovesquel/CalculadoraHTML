let history = document.getElementById("history");
let current = document.getElementById("current");
signalValidation = false;
commaValidation = true;
result = "";
signals = ["%", "/", "*", "-", "+", ","]


// Clear --------------------------
function clearPainel(){
    current.value = "";
    signalValidation = false;
    commaValidation = true;
    history.value = history.value.slice(0, -2);
}

// Numbers --------------------------
function entry(button){
        current.value += button.innerText;
        signalValidation = true;
}

// Signals --------------------------
function signalEntry(button){
    if(signalValidation === true){
        current.value += button.innerText;
        signalValidation = false;
        commaValidation = true;
    }
}

// Delete --------------------------
function deleteLast(){
    if(current.value.length > 0){
        if(signals.includes(current.value.slice(-1))){
            signalValidation = true;
        }
        current.value = current.value.slice(0, -1);
    }
}


// Comma --------------------------
function comma(button){
    if(commaValidation && !signals.includes(current.value.slice(-1))){
        current.value += button.innerText;
        signalValidation = false;
        commaValidation = false;
    }
}

// Equal --------------------------
function equalCalc(){
    history.value = current.value + " =";
    try {
        console.log("current.value", current.value);
        result = String(eval(current.value.replaceAll(",", "."))).replaceAll(",", ".");
        current.value = result;
        commaValidation = true;
    } catch (error) {
        current.value = "Erro";
    }
}