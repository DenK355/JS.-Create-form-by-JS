'use strict';

const body = document.body;

const divContainer = document.createElement('div');
const form = document.createElement('form');

divContainer.className = 'container';

body.append(divContainer);

const header = document.createElement('header');

divContainer.append(header, form);

const h1 = document.createElement('h1');
const p = document.createElement('p');

h1.textContent = 'CREATE AN ACCOUNT';
p.textContent = 'We always keep your name and email address private.';

header.append(h1, p);

const divFlexContainer = document.createElement('div');
divFlexContainer.className = 'flex-container';

const divChoiceBlock = document.createElement('div');
divChoiceBlock.className = 'choice-block';

const divCheckBlock = document.createElement('div');
divCheckBlock.className = 'check-block';

const divButton = document.createElement('div');
divButton.className = 'btn';

form.append(divFlexContainer, divChoiceBlock, divCheckBlock, divButton)

const input1 = document.createElement('input');
input1.type = 'text';
input1.placeholder = 'First name';

const input2 = document.createElement('input');
input2.type = 'text';
input2.placeholder = 'Last name';

const input3 = document.createElement('input');
input3.type = 'text';
input3.placeholder = 'Display Name';

const input4 = document.createElement('input');
input4.type = 'text';
input4.placeholder = 'Email Address';

const input5 = document.createElement('input');
input5.type = 'password';
input5.placeholder = 'Password';

const input6 = document.createElement('input');
input6.type = 'password';
input6.placeholder = 'Password Confirmation';

divFlexContainer.append(input1);
divFlexContainer.append(input2);
divFlexContainer.append(input3);
divFlexContainer.append(input4);
divFlexContainer.append(input5);
divFlexContainer.append(input6);

const divInnerChoiceBlock = document.createElement('div');
const divInnerChoiceBlock2 = document.createElement('div');

divChoiceBlock.append(divInnerChoiceBlock, divInnerChoiceBlock2);

const input7 = document.createElement('input');
input7.type = 'radio';
input7.name = 'rad-1';

const divInfo = document.createElement('div');
divInfo.className = 'info';

divInnerChoiceBlock.append(input7, divInfo);

const h2 = document.createElement('h2');
h2.textContent = 'Join As a Buyer';

const p2 = document.createElement('p');
p2.textContent = 'I am looking for a Name, Logo or Tagline for my business, brand or product.';

divInfo.append(h2, p2)

const input8 = document.createElement('input');
input8.type = 'radio';
input8.name = 'rad-1';

const divInfo2 = document.createElement('div');
divInfo2.className = 'info';

divInnerChoiceBlock2.append(input8, divInfo2)

const secondH2 = document.createElement('h2');
secondH2.textContent = 'Join As a Creative or Marketplace Seller';

const secondP2 = document.createElement('p');
secondP2.textContent = 'I plan to submit name ideas, Logo designs or sell names in Domain Marketplace.';

divInfo2.append(secondH2, secondP2)

const input9 = document.createElement('input');
input9.type = 'checkbox';
input9.id = 'check-box';

const label1 = document.createElement('label');
label1.for = 'check-box';
label1.textContent = 'Allow Squadhelp to sent marketing/promotional offers from time to time';

divCheckBlock.append(input9, label1)

const button = document.createElement('button');
button.type = 'submit';
button.textContent = 'Create account';

divButton.append(button);

// JS. Email validation

form.addEventListener('submit', (e) => {

    e.preventDefault();

    const reg = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const reg2 = / /;

    if (!reg.test(input4.value)) {
        
        input4.value = '';
        input4.placeholder = 'Wrong email!';

        input4.style.border = '2px solid red';

    } 
    
    else if(input5.value !== input6.value){
        
        input6.value = '';
        input6.placeholder = 'Doesnt match';

        input6.style.border = '2px solid red';
    }
    
    else {
        form.submit();
    }

});