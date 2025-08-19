// Footer
const dateTime = document.querySelector('.dateTimeShow');

const date = new Date();

const newYear = date.toLocaleDateString('en-US', {
    weekday: 'long',
    day: 'numeric',
    month: 'long',
    year: 'numeric'
});

dateTime.textContent = newYear;

// Header and Main Section Show and Hide

const addClass = document.querySelector('.addClass');
const signUpBtn = addClass.querySelector('i'); 
const mainSectionShowHide = document.querySelector('.wrapper_section');

addClass.addEventListener('click', ()=>{
    if(addClass.classList.contains('close')){

        addClass.classList.remove('close', 'Hide');
        signUpBtn.classList.add('fa-solid', 'Show');
        mainSectionShowHide.classList.add('Hide');
        mainSectionShowHide.classList.remove('Show');

    } else {
        addClass.classList.add('close', 'Show');
        signUpBtn.classList.remove('fa-solid', 'Hide');
        mainSectionShowHide.classList.remove('Hide');
        mainSectionShowHide.classList.add('Show');
    }
});


// Main logics

const form = document.querySelector('.wrapper_form');
const input_userName = document.getElementById('userName');
const input_email = document.getElementById('userEmail');
const input_password = document.getElementById('userPassword');
const input_repeatPassword = document.getElementById('repeatPassword');
const displayErrorMessage = document.querySelector('.displayErrorMessage');

form.addEventListener('submit', (e)=> {
    let errors = [];

    if(input_userName) {
        errors = signUpFunction(input_userName.value, input_email.value, input_password.value, input_repeatPassword.value);
        
        e.preventDefault();
    } else {
        errors = loginFunction(input_email.value, input_password.value);
        e.preventDefault();
    }

    if(errors.length > 0) {
        e.preventDefault();
        displayErrorMessage.textContent = errors.join('. ');
    }
});

function signUpFunction(userName, email, password, repeatPassword) {
    let errors = [];

    if(userName === '' || userName === null) {
        errors.push('userName is required');
        input_userName.parentElement.classList.add('incorrect');
    }
    if(email === '' || email === null) {
        errors.push('Email is required');
        input_email.parentElement.classList.add('incorrect');
    }
    if(password === '' || password === null) {
        errors.push('Password is required');
        input_password.parentElement.classList.add('incorrect');
    }

    if(password.length < 8) {
        errors.push('Password Must be 8 characters.');
        input_password.parentElement.classList.add('incorrect');
    }

    if(repeatPassword === '' || repeatPassword === null){
        errors.push('repeatPassword is required.')
        input_repeatPassword.parentElement.classList.add('incorrect');
    }

    if(password !== repeatPassword){
        errors.push('Password Does Not Match!');
        input_password.parentElement.classList.add('incorrect');
        input_repeatPassword.parentElement.classList.add('incorrect');
    }

    return errors;
}

const allInputs = [input_userName, input_email, input_password, input_repeatPassword].filter(input=> input != null);

allInputs.forEach(input =>{
    input.addEventListener('input', ()=>{
        if(input.parentElement.classList.contains('incorrect')){
            input.parentElement.classList.remove('incorrect');
            displayMessage.textContent = '';
        }
    });
});


function loginFunction(email, password) {
    let errors = [];

     if(email === '' || email === null) {
        errors.push('Email is required');
        input_email.parentElement.classList.add('incorrect');
    }
    if(password === '' || password === null) {
        errors.push('Password is required');
        input_password.parentElement.classList.add('incorrect');
    }

    return errors;
}