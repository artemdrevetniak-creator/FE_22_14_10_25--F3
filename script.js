// lesson js
let cost;
const subscription = 'premium';

if (subscription === 'free') {
	cost = 0;
	console.log(cost);
} else if (subscription === 'pro') {
	cost = 100;
	console.log(cost);
} else if (subscription === 'premium') {
	cost = 500;
	console.log(cost);
} else {
	console.log('');
}

switch (subscription) {
	case 'free':
		cost = 0;
		console.log(cost);
		break;

	case 'pro':
		cost = 100;
		console.log(cost);
		break;

	case 'premium':
		cost = 500;
		console.log(cost);
		break;

	case 'gold':
		cost = 250;
		console.log(cost);
		break;

	default:
		console.log('');
		break;
}

const value = 5;

function testScope() {
	let funcValue = 10;
	console.log('Глобальна змінна в функції:', value);
	console.log('Функціональна змінна в функції:', funcValue);

	if (value === 5) {
		const blockValue = 25;
		funcValue += blockValue;

		console.log('Глобальна змінна в блоці:', value);
		console.log('Функціональна змінна в блоці:', funcValue);
		console.log('Блочна змінна в блоці:', blockValue);
	}

	console.log(funcValue);
	// console.log(blockValue); //error
}

console.log('Глобальна змінна глобально:', value);
// console.log(funcValue); //error
// console.log(blockValue); //error
testScope();
