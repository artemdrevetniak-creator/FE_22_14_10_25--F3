// lesson js

console.log(5 > 3); // true
console.log(5 == '5'); // true
console.log(5 != '5'); // false
console.log(5 === '5'); // false
console.log(5 !== '5'); // true

console.log(Boolean(0));
console.log(Boolean(''));

console.log(Boolean('0'));
console.log(false == '0');

console.log(Boolean([]));
console.log(false == []);

console.log(Boolean({}));
console.log(false == {});

const userName = prompt("Ваше ім'я");

if (
	userName !== null &&
	userName != Number(userName)
	// && !isNaN(Number(userName))
) {
	console.log('Hello ' + userName);
} else {
	console.log('User canceled input');
}

if (userName) {
	console.log('Hello ' + userName);
} else {
	console.log('User canceled input');
}

userName
	? console.log('Hello ' + userName)
	: console.log('User canceled input');

const age = 15;
const ticket = true;

console.log(age >= 16 && ticket);
console.log(age >= 16 || ticket);
console.log(!ticket);
console.log(!(age >= 16));

console.log('' || 'Гість');
console.log(0 && 'ok');
console.log(!(5 > 3 || 2 > 4));

const x = 15;
console.log(10 <= x <= 20);
console.log(x >= 10 && x <= 20);
