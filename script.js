// lesson js
let history = [];
let results = [];
let running = true;

while (running) {
	let choice = prompt(
		'1 — обчислити \n' +
			'2 — історія \n' +
			'3 — статистика\n' +
			'4 - відмінити останню операцію \n' +
			'5 - очистити історію \n' +
			'6 - Пошук за результатом \n' +
			'0 — вихід',
	);
	if (choice === null) {
		running = false;
		break;
	}

	switch (choice) {
		case '1':
			let firstNumber = prompt('Введи перше число: ');

			if (firstNumber === null) {
				alert('Введеня скасовано');
				continue;
			}
			if (firstNumber.trim() === '') {
				alert('Ви не ввели число');
				continue;
			}
			const a = Number(firstNumber);
			if (Number.isNaN(a)) {
				alert('Потрібно ввести число');
				continue;
			}

			let secondNumber = prompt('Введи друге число: ');

			if (secondNumber === null) {
				alert('Введеня скасовано');
				continue;
			}
			if (secondNumber.trim() === '') {
				alert('Ви не ввели число');
				continue;
			}
			const b = Number(secondNumber);
			if (Number.isNaN(b)) {
				alert('Потрібно ввести число');
				continue;
			}
			let operator = prompt('Введіть оператор +, -, *, /, %, ^: ');
			let result;
			switch (operator) {
				case '+':
					result = a + b;

					break;
				case '-':
					result = a - b;
					break;
				case '*':
					result = a * b;
					break;
				case '/':
					if (b === 0) {
						alert(' на нуль ділити не можна');
						continue;
					}
					result = a / b;
					break;
				case '%':
					if (b === 0) {
						alert(' на нуль ділити не можна');
						continue;
					}
					result = a % b;
					break;
				case '^':
					result = Math.pow(a, b);
					break;
				default:
					alert('невідомий оператор');
					continue;
			}
			let record = `${a} ${operator} ${b} = ${result}`;
			history.push(record);
			results.push(result);
			alert(`result: ${result}`);
			break;
		case '2':
			alert('Ви обрали перегляд історії');
			for (let i = 0; i < history.length; i++) {
				console.log(`${i + 1}. ${history[i]}`);
			}
			break;
		case '3':
			if (results.length === 0) {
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
			if (history.length === 0) {
				alert('Історія порожня');
				break;
			}
			const delitedRecord = history.pop();
			results.pop();
			alert(`Останню операцію було видалено : ${delitedRecord}`);
			break;

		case '5':
			if (history.length === 0) {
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
			if (history.length === 0) {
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
