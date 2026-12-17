// lesson js
const kowalskiName = 'Kowalski';
// split() розбиває рядок Kowalski на окремі символи.
const kowalskiCharacters = kowalskiName.split('');

const penguinDescription = 'Kowalski is a penguin.';
// split() розбиває речення на окремі слова.
const descriptionWords = penguinDescription.split(' ');

const animalsDescription = 'Kowalski is a penguin. Alex is a lion';
// split() розбиває текст на речення.
const descriptionSentences = animalsDescription.split('. ');

// join() об'єднує речення назад в один рядок.
const joinedAnimalsDescription = descriptionSentences.join('. ');
console.log(joinedAnimalsDescription);

const animalNames = [
	'Alex',
	'Melman',
	'Gloria',
	'Martin',
	'Kowalski',
	'Shkiper',
	'Alex',
];

// indexOf() шукає позицію елемента в масиві.
console.log(animalNames.indexOf('Alex', 2));

// includes() перевіряє, чи масив містить елемент.
console.log(animalNames.includes('Alex'));

// shift() видаляє перший елемент масиву.
animalNames.shift();
// pop() видаляє останній елемент масиву.
animalNames.pop();

// unshift() додає елементи на початок масиву.
animalNames.unshift('Julian', 'Morty');
// push() додає елементи в кінець масиву.
animalNames.push('Julian', 'Morty');

// slice() копіює частину масиву, починаючи з індекса 4 до кінця.
const firstSlice = animalNames.slice(4);

// slice() копіює частину масиву до передостаннього елемента.
const middleSlice = animalNames.slice(4, -1);
const limitedSlice = animalNames.slice(4, animalNames.length - 1);

// indexOf() знаходить індекс Kowalski.
const kowalskiIndex = animalNames.indexOf('Kowalski');
// slice() копіює елементи з певного індекса до Kowalski.
const kowalskiSlice = animalNames.slice(1, kowalskiIndex + 1);
console.log(kowalskiSlice);

//! Видалення
// splice() видаляє перший елемент, як shift().
animalNames.splice(0, 1);

// splice() видаляє останній елемент, як pop().
animalNames.splice(animalNames.length - 1, 1);

// splice() видаляє елемент за вказаним індексом.
animalNames.splice(2, 1);

// indexOf() знаходить Kowalski для видалення.
const kowalskiDeleteIndex = animalNames.indexOf('Kowalski');
// splice() видаляє Kowalski.
animalNames.splice(kowalskiDeleteIndex, 1);

//! Додавання
// splice() додає Julian на початок масиву, як unshift().
animalNames.splice(0, 0, 'Julian');

// splice() додає Julian в кінець масиву, як push().
animalNames.splice(animalNames.length, 0, 'Julian');

// splice() додає Julian за індексом 2.
animalNames.splice(2, 0, 'Julian');

// indexOf() знаходить Kowalski для вставки перед ним.
const kowalskiInsertIndex = animalNames.indexOf('Kowalski');
// splice() вставляє Julian перед Kowalski.
animalNames.splice(kowalskiInsertIndex, 0, 'Julian');

//! Заміна
// splice() замінює елемент за індексом 2 двома новими елементами.
animalNames.splice(2, 1, 'Julian', 'Morty');

// Обчислюємо довжину половини масиву.
const arrayMiddleLength = animalNames.length / 2;
// Округлюємо значення до індекса центрального елемента.
const middleIndex = Math.floor(arrayMiddleLength);

// console.log() виводить центральний елемент масиву.
console.log(animalNames[middleIndex]);

// splice() замінює центральний елемент на Julian.
animalNames.splice(middleIndex, 1, 'Julian');
// console.log() виводить змінений масив.
console.log(animalNames);
