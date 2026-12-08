// lesson js

// нескінченний цикл
// while (true) {}

// цикл while
let i = 1;
while (i <= 5) {
	console.log(i);
	i++; // i += 1
}

// цикл do..while
let j = 1;
do {
	console.log(j);
	j++;
} while (j <= 5);

// цикл for з передчасним виходом з циклу за допомогою break
for (let index = 0; index <= 100; index++) {
	if (index === 5) break;
	console.log(index);
}

// цикл for з пропуском кроку ітерації за певною умовою за допомогою break
for (let index = 0; index <= 100; index++) {
	if (index % 2 === 1) continue;
	console.log(index);
}

// вкладені цикли
for (let r = 1; r <= 3; r++) {
	let line = '';
	for (let c = 1; c <= 3; c++) {
		line += '* ';
		console.log(line);
	}
}
