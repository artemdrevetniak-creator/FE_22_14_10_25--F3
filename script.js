// lesson js
let history = [];
let results = [];
let running = true;

// ---------- Допоміжні функції ----------

// Повертає true, якщо історія порожня, інакше false
function isHistoryEmpty() {
	return history.length === 0;
}

// Запитує число. Повертає число або null, якщо введення некоректне
function readNumber(message) {
	let input = prompt(message);

	if (input === null) {
		alert('Введеня скасовано');
		return null;
	}
	if (input.trim() === '') {
		alert('Ви не ввели число');
		return null;
	}
	const number = Number(input);
	if (Number.isNaN(number)) {
		alert('Потрібно ввести число');
		return null;
	}

	return number;
}

// Повертає результат обчислення або null, якщо порахувати не можна
function calculate(a, b, operator) {
	switch (operator) {
		case '+':
			return a + b;
		case '-':
			return a - b;
		case '*':
			return a * b;
		case '/':
			if (b === 0) {
				alert(' на нуль ділити не можна');
				return null;
			}
			return a / b;
		case '%':
			if (b === 0) {
				alert(' на нуль ділити не можна');
				return null;
			}
			return a % b;
		case '^':
			return Math.pow(a, b);
		default:
			alert('невідомий оператор');
			return null;
	}
}

// ---------- Функції для пунктів меню ----------

// 1 — обчислити
function addCalculation() {
	const a = readNumber('Введіть перше число: ');
	if (a === null) {
		return;
	}
	const b = readNumber('Введіть друге число: ');
	if (b === null) {
		return;
	}

	let operator = prompt('Введіть оператор +, -, *, /, %, ^: ');
	const result = calculate(a, b, operator);
	if (result === null) {
		return;
	}

	let record = `${a} ${operator} ${b} = ${result}`;
	history.push(record);
	results.push(result);
	alert(`result: ${result}`);
}

// 2 — історія

// 3 — статистика

// 4 — відмінити останню операцію

// 5 — очистити історію

// 6 — пошук за результатом

// ---------- Головний цикл програми ----------

while (running) {
	let choice = prompt(
		'1 — обчислити \n' +
			'2 — історія \n' +
			'3 — статистика\n' +
			'4 - відмінити останню операцію \n' +
			'5 - очистити історію \n' +
			'6 - пошук за результатом \n' +
			'0 — вихід',
	);
	if (choice === null) {
		running = false;
		break;
	}

	switch (choice) {
		case '1':
			addCalculation();
			break;
		case '2':
			alert('Ви обрали перегляд історії');
			for (let i = 0; i < history.length; i++) {
				console.log(`${i + 1}. ${history[i]}`);
			}
			break;
		case '3':
			if (isHistoryEmpty()) {
				alert('Немає результатів');
				break;
			}

			let minIndex = 0;
			let sum = 0;
			let maxIndex = 0;

			for (let i = 0; i < results.length; i++) {
				sum += results[i];
				if (results[i] < results[minIndex]) {
					minIndex = i;
				}
				if (results[i] > results[maxIndex]) {
					maxIndex = i;
				}
			}
			console.log(`Кількість операцій: ${history.length}`);
			console.log(`Сума результатів: ${sum}`);
			console.log(`Мінімальний результат: ${results[minIndex]}`);
			console.log(`Максимальний результат: ${results[maxIndex]}`);
			alert(`Сума: ${sum}`);
			break;
		case '4':
			if (isHistoryEmpty()) {
				alert('Історія порожня');
				break;
			}
			const delitedRecord = history.pop();
			results.pop();
			alert(`Останню операцію було видалено : ${delitedRecord}`);
			break;
		case '5':
			if (isHistoryEmpty()) {
				alert('Історія порожня');
				break;
			}
			let confirmation = confirm('Ви впевнені, що хочете очистити історію?');
			if (confirmation) {
				history = [];
				results = [];
				alert('Історію очищено');
			} else {
				alert('Очищення скасовано');
			}
			break;
		case '6':
			if (isHistoryEmpty()) {
				alert('Історія порожня');
				break;
			}

			let sergInput = prompt('Введіть результат для пошуку');
			if (sergInput === null || sergInput.trim() === '') {
				alert('Пошук скасовано або число невведено');
				break;
			}

			const sergValue = Number(sergInput);
			if (!Number.isFinite(sergValue)) {
				alert('Некоректне число');
				break;
			}
			const index = results.indexOf(sergValue);
			if (index === -1) {
				alert('Такий результат не знайдено');
			} else {
				alert(`Знайдено під номером ${index + 1} : ${history[index]}`);
			}
			break;
		case '0':
			running = false;
			break;
		default:
			alert('Невідома команда');
	}
}
