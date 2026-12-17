// lesson js

const array = [1, '1', 'Alex', true, null, undefined, [1, 2, 3], 'test'];
console.log(array[0]);

console.log(array.length);
console.log(array[array.length - 1]);

// збільшення довжини списку з додаванням пустих значень
array.length = 10;
console.log(array);

// заповнення пустих значень данними
array[array.length - 2] = 'red';
array[array.length - 1] = 'yellow';
console.log(array);

array[15] = 'blue';
console.log(array);

array[2] = 'Melman';
console.log(array);

array.length = 5;
console.log(array);

for (let i = 0; i < array.length; i++) {
	console.log(array[i]);
}

for (const element of array) {
	console.log(element);
}

let table = ['Alex', 'Melman', 'Gloria'];
let matrix = [
	[1, 2, 3],
	[4, 5, 6],
	[7, 8, 9],
];

for (let row = 0; row < matrix.length; row++) {
	for (let col = 0; col < matrix[row].length; col++) {
		console.log(matrix[row][col]);
	}
}
