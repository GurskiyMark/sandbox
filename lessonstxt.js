

// function calculateAverage(scores) {
//     let sum = 0 // Инициализируем переменную для суммы оценок

//     for (let i = 0; i < scores.length; i++) {
//         sum += scores[i] // Добавляем каждую оценку к сумме
//     }

//     // Возвращаем средний балл округленный до ближайшего целого
//     return Math.round(sum / scores.length)
// }

// const myScores = [82, 75, 91, 85, 93, 88, 99]

// const average = calculateAverage(myScores)
// console.log(`Средний балл студента: ${average}`) // Выведет средний балл 88



// function classifyScores(scores) {
//   const classifiedScores = []

//   for (let i = 0; i < scores.length; i++) {
//     let grade // Переменная для хранения оценки
//     const score = scores[i]

//     if (score >= 90) {
//       grade = 'A'
//     } else if (score >= 80) {
//       grade = 'B'
//     } else if (score >= 70) {
//       grade = 'C'
//     } else if (score >= 50) {
//       grade = 'D'
//     } else {
//       grade = 'F'
//     }

//     classifiedScores.push(grade)
//   }

//     return classifiedScores
// }


// const myScores = [82, 75, 91, 85, 93, 88, 99]

// const classifiedScores = classifyScores(myScores)
// console.log(`Classified scores: ${classifiedScores}`)





// function isAdult(age) {
//   if (age >= 18) {
//     return true;
//   } else {
//     return false;
//   }
// }
// console.log(isAdult(17)); // false
// console.log(isAdult(18)); // true


// function getSquare(number) {
//   return number * number;
// }
// console.log(getSquare(5)); // 25


// function greetUser(name) {
//   return `Привет, ${name}!`
// }
// greetUser("Мария"); // "Привет, Мария!"



// const isAdult = age => age >= 18; 


// const getMaxNumber = (a, b) => a > b ? a : b;


// for(let i = 1; i <= 5 ; i++){
//   console.log(i);
// }

// let a = 1;
// while (a <= 5){
// console.log(a);
// a++
// }

// let b = 1;
// do {
//   console.log(b);
//   b++
// } while(b <= 5)


// function findMax(numbers) {

// }

// console.log(findMax([1, 5, 3, 9, 2])); // → 9
// console.log(findMax([-10, -5, -20])); // → -5


// function findMin(numbers) {
//     let min = numbers[0]; // начинаем с первого элемента

//     for (let i = 1; i < numbers.length; i++) {
//         if (numbers[i] < min) {
//             min = numbers[i]; // нашли число меньше
//         }
//     }

//     return min;
// }

// Задача 7: Работа с массивами
// Создайте функцию, которая принимает массив чисел и возвращает самый большой элемент массива.
// const numbers= [1, 2 ,5 ,9]
// function maxNumberInArray(array) {
//     let max = array[0]
//     for (let i = 0; i <array.length; i++){
//         if(array[i] > max){
//             max = array [i]
//         }
//     }
//     return max
// }

// console.log(maxNumberInArray(numbers));



// Задача 8: Функция с несколькими параметрами
// Напишите функцию, которая принимает три числа и возвращает наименьшее из них
// function findMin(a, b, c) {
//     if (a <= b && a <= c) {
//         return a
//     } else if (b <= a && b <= c) {
//         return b
//     } else {
//         return c
//     }
// }
// console.log(findMin(5, 2, 8)); // должно вернуть 2
// console.log(findMin(10, 15, 3)); // должно вернуть 3
// console.log(findMin(-1, -5, 0)); // должно вернуть -5



// Задача 9: Функция с строковыми параметрами
// Создайте функцию, которая принимает имя и фамилию, и возвращает строку в формате "Фамилия, Имя".
// function formatName (name, lastName) {
//     return `${lastName}, ${name}`
// }

// console.log(formatName("Иван", "Иванов"))
// console.log(formatName("Anna", "Smith"))


// Задача 10: Функция с логикой
// Напишите функцию, которая принимает возраст и возвращает:

// "Ребенок" если возраст < 18
// "Взрослый" если возраст от 18 до 65 включительно
// "Пенсионер" если возраст > 65

// function getAgeCategory (age) {
//     if (age < 18) {
//         return "Ребенок"
//     } else if (age >= 18 && age <= 65){
//         return "Взрослый"
//     } else {
//         return "Пенсионер"
//     }
// }
// console.log(getAgeCategory(15));
// console.log(getAgeCategory(30))
// console.log(getAgeCategory(70))
// console.log(getAgeCategory(65))


// Задача 11: Функция с циклом
// Создайте функцию, которая принимает число n и выводит в консоль таблицу умножения для этого числа (от 1 до 10).
// Пример для n = 5:

// function multiplicationNumX10 (n) {
//     let multiplier = 1
//     while (multiplier <= 10) {
//         let multiNum = n * multiplier 
//         console.log(`${n} * ${multiplier} = ${multiNum}`);
//         multiplier++
//     }

// }

// multiplicationNumX10(5);


// function multiplicationNumX10 (n) {

//         for (let i = 1; i <= 10; i++) {
//             const result = n * i
//             console.log(`${n} * ${i} = ${result}`);

//         }
//     }

// multiplicationNumX10(5);



// Задача 12: Составная функция
// Напишите функцию, которая принимает массив чисел и возвращает новый массив, где каждое число умножено на 2.

// function doubleArray (arr) {
//    let result = []
//     for (let i = 0; i < arr.length; i++) {
//         result.push(arr[i]*2)
//     }
//     return result
// }


// console.log(doubleArray([1, 2, 3]));
// console.log(doubleArray([5, 10, 15]));
// console.log(doubleArray([0, -1, 2.5]));

// function doubleArray2 (arr) {
//     return arr.map(abc => abc * 2)
// }


// console.log(doubleArray2([1, 2, 3]));
// console.log(doubleArray2([5, 10, 15]));
// console.log(doubleArray2([0, -1, 2.5]));



// Задача 1: Базовые операции
// Напишите функцию, которая принимает массив чисел и возвращает их сумму.


// //мой стандартный
// function arraySum (arr) {
//     let sum = 0;
//     for (let i = 0; i < arr.length; i++) {
//         sum = sum + arr[i];
//     }
//     return sum
// }


// //через .reduce
// function arraySum2 (arr) {
//     return arr.reduce((sum, value) => sum + value, 0)
// }

// //через for of
// function arraySum3(arr) {
//     let sum = 0;
//     for (currentValue of arr) {
//         sum += currentValue;
//     }
//     return sum
// }

// //через forEach c стрелочной 
// function arraySum4 (arr) {
//     let sum = 0;
//     arr.forEach(currentValue => sum += currentValue);
//     return sum;
// }

// //через forEach без стрелочной с явной функцией и return
// function arraySum5 (arr) {
//     let sum = 0;
//     arr.forEach(function(currentValue) {
//         sum += currentValue
//     });
//     return sum
// }

// console.log(arraySum([1, 5, 10]));
// console.log(arraySum([20, 20, 10]));
// console.log(arraySum2([5, 5, 5]));
// console.log(arraySum3([5, 5, 5]));
// console.log(arraySum4([5, 5, 5]));
// console.log(arraySum5([5, 5, 5]));


// Задача 2: Поиск элемента
// Напишите функцию, которая принимает массив и число, и возвращает true, если число есть в массиве, и false если нет.

// function findNumber (arr, num) {

//     for (let i = 0; i < arr.length; i++) {
//         if (arr[i] === num) {
//             return true
//         } 

//     }
//     return false
// }

// // проверить наличие элемента .includes()
// function findNumber2 (arr, num) {
//     return arr.includes(num);
// }
// // проверить наличие элемента по условию .some() abc 
// function findNumber3 (arr, num) {
//     return arr.some(element => element === num);
// }

// function findNumber4 (arr, num) {
//     return arr.find(element => element === num)
// }

// function findNumber5 (arr, num) {
//     let i = 0;
//     while (i < arr.length){
//         if (arr[i] === num) {
//             return true;
//         }
//         i++
//     }
//     return false;
// }

// function findNumber6 (arr, num) {

//     for (let currentValue of arr) {
//         if (currentValue === num) {
//             return true
//         }
//     }
//     return false
// }



// console.log(findNumber([1, 2, 3, 4, 5], 3)); //true
// console.log(findNumber([1, 2, 3, 4, 5], 6)); //false
// console.log(findNumber(['apple', 'banana', 'orange'], 'banana')); //true
// console.log(findNumber([10, 20, 30], 15)); // false

// console.log(findNumber2([1, 2, 3, 4, 5], 3));
// console.log(findNumber3([1, 2, 3, 4, 5], 3));
// console.log(findNumber4([1, 2, 3, 4, 5], 3));
// console.log(findNumber5([1, 2, 3, 4, 5], 3));
// console.log(findNumber6([1, 2, 3, 4, 5], 3));



//  Задача 3: Фильтрация
// Напишите функцию, которая принимает массив чисел и возвращает новый массив только с четными числами


// function getEvenNumbers (arr) {
//     const eveNumbers = arr.filter(value => value % 2 === 0);
//     return eveNumbers
// }

// function getEvenNumbers2 (arr) {
//     return arr.filter (value => value % 2 === 0);
// }

// const getEvenNumbers3 = arr => arr.filter(value => value % 2 === 0);

// const result = [1, 2, 3, 4, 5, 6]
//     .filter(value => value % 2 === 0)
//     .map(value => value * 1)

// console.log(getEvenNumbers([1, 2, 3, 4, 5, 6])); // [2, 4, 6]
// console.log(getEvenNumbers([10, 15, 20, 25])); // [10, 20]
// console.log(getEvenNumbers([1, 3, 5])); // []
// console.log(getEvenNumbers2([1, 2, 3, 4, 5, 6])); // [2, 4, 6]
// console.log(getEvenNumbers3([1, 2, 3, 4, 5, 6])); // [2, 4, 6]
// console.log(([1, 2, 3, 4, 5, 6].filter(value => value % 2 === 0)))
// console.log(result);



// 1. Функция reverseArray
// Напишите функцию reverseArray, которая принимает массив и возвращает новый массив, 
// элементы которого расположены в обратном порядке. В функции не должны использоваться методы массива,
// реализуйте её с помощью цикла for.
// Входные данные:
// array: Массив, элементы которого нужно расположить в обратном порядке.
// Выходные данные:
// Массив с элементами в обратном порядке.

// function reverseArray(arr) {
//     const reversed = []
//     for (let i = arr.length -1; i >= 0; i--) {
//         reversed.push(arr[i])
//     }
//     return reversed
// }

// console.log(reverseArray([1, 2, 3, 4, 5]));

// function reverseArray(arr) {
//     return [...arr].reverse()
// }
// console.log(reverseArray([1, 2, 3]));

// Функция findMax
// Напишите функцию findMax, которая принимает массив чисел и возвращает максимальное число из этого массива.
// Не используйте встроенные методы Math.max или spread оператор. Реализуйте с помощью цикла for.
// Входные данные:
// numbers: Массив чисел
// Выходные данные:
// Максимальное число из массива

// function findMax(array) {
//     let maxNumber = array[0]
//     for(let i = 0; i < array.length; i++) {
//         if (array[i] >= maxNumber) {
//             maxNumber = array[i]
//      } 
//     }
//     return maxNumber
// }
// console.log(findMax([1, 2, 3, 4, 5, 20]));

// const arr = [5, 6, 7]
// arr.push(8, 9)
// console.log(arr); // [5, 6, 7, 8, 9]

// const arr = [5, 6, 7]
// const x = arr.push(8, 9)
// console.log(arr); // [5, 6, 7, 8, 9]
// console.log(x); // 5 (длина массива)

// const arr = [5, 6, 7]
// const x = [...arr].push(8, 9) 
// console.log(arr); // [5, 6, 7]
// console.log(x); //  5 (длина массива)

// const arr = [5, 6, 7]
// const y = [...arr]
// y.push(8, 9)
// console.log(arr);// [5, 6, 7]
// console.log(y); // [5, 6, 7, 8, 9]

// const arr = [1, 2, 3]
// const x = [...arr].push(4)

// [1, 2, 3, 4]


// const arr = [1, 2, 3]
// const x = [...arr]
// x.push(4)

// const arr = ["mark","Dima"]
// const x = arr.push();
// console.log(arr);
// console.log(x);

//❓Напишите функцию reverseArray, которая принимает массив и возвращает новый массив,
// элементы которого расположены в обратном порядке. 
// В функции не должны использоваться методы массива, реализуйте её с помощью цикла for.

// const arr = [1, 2, 3]
// function reverseArray(arr) {
//     let result = [];

//     for (let i = arr.length-1; i >= 0; i--) {
//         result[result.length] = arr[i];
//     }

//     return result;
// }


// function reverseArray(arr) {
//     let result = [];

//     for (let i = arr.length-1; i >= 0; i--) {
//         result.push(arr[i]);
//     }

//     return result;
// }



//❓Напишите функцию removeElement, которая принимает массив и элемент, 
// а затем возвращает новый массив без указанного элемента.
//  Для перебора элементов используйте цикл for.
// Входные данные:
// array: Массив, из которого нужно удалить элемент. Массив может содержать любые типы данных.
// element: Элемент, который нужно удалить из массива.
// Выходные данные:
// Новый массив, который не содержит указанный элемент.
// const arr = [1, 2, 3]
// function removeElement (arr, el) {
//     const result = [];
//     for(let i = 0; i < arr.length; i++){
//         if (arr[i] !== el){
//             result.push(arr[i])
//         }
//     }

//     return result;

// }



//❓В этом простом задании вам дано число и нужно сделать его отрицательным.
// Но, может быть, число уже отрицательное?

// function makeNegative(num) {
//     return num > 0? -num : num;
// }

// console.log(makeNegative(1));
// console.log(makeNegative(-5));
// console.log(makeNegative(0));
// console.log(makeNegative(0.12));


// ❓Дополните метод, который принимает логическое значение и возвращает строку «Да» для значения «истина»
// или строку «Нет» для значения «ложь».

// function boolToWord( bool ){
//     return bool ? `Yes` : `No`
// }



// ❓Создайте боевую функцию, которая принимает текущее здоровье игрока и количество полученного урона,
// а затем возвращает новое здоровье игрока. Здоровье не может быть меньше 0.
// function combat(health, damage) {
//     if(health > damage) {
//         return health - damage;
//     } else {
//         return 0;  
//     }
// }

// console.log(combat(100, 5)); // 95
// console.log(combat(92, 8));  // 84
// console.log(combat(20, 30)); // Health cannot go below 0

// ❓В этой игре герой ходит слева направо. Игрок бросает кубик и дважды перемещается на выпавшее на кубике число клеток.
// Создайте функцию для терминальной игры, которая принимает текущую позицию героя и результат броска (1-6) и возвращает новую позицию.
// function move (position, roll) {

//     if (roll >= 1 && roll <= 6) {
//         return position + (roll * 2)
//     } else {
//         return 0;
//     }
// }

// console.log(move(0, 4)); // 8
// console.log(move(3, 6)); // 15 
// console.log(move(2, 5)); // 12




/*
Напишите функцию `findUniqueElements`, которая принимает массив и возвращает новый массив, содержащий только уникальные элементы из исходного массива.

**Входные данные:**

- **`array`**: Массив, который может содержать повторяющиеся элементы.

**Выходные данные:**

- Массив, содержащий только уникальные элементы из исходного массива.

**Пример использования:**
`findUniqueElements([1, 2, 3, 2, 1, 4])` вернёт `[1, 2, 3, 4]`.

Подсказка: можно использовать функцию `includesElement`, которую мы написали ранее. 
Переписывать её не нужно, она доступна по всему проекту за счёт hoisting.
*/

// function findUniqueElements(arr) {
//     const unique = [];
//     for (let i = 0; i < arr.length; i++) {
//         if (unique.includes(arr[i]) === false) {
//             unique.push(arr[i])
//         }
//     }
//     return unique;
// }


// console.log(findUniqueElements([1, 2, 3, 2, 1, 4])); // [1, 2, 3, 4]



//❓Дан массив целых чисел в виде строк и чисел. 
//Верните сумму значений массива, как если бы все они были числами.
//Верните ответ в виде числа ?

// function sumMix(x){
//     let sum = 0;
//     for(let i = 0; i < x.length; i++){
//         sum += Number(x[i])
//     }
//     return sum;
// }

// function sumMix2(x) {
//     return x.reduce((sum, el ) => sum += Number(el), 0)
// }

// console.log(sumMix([9, 3, '7', '3']),); // 22
// console.log(sumMix(['5', '0', 9, 3, 2, 1, '9', 6, 7])); //42 
// console.log(sumMix(['3', 6, 6, 0, '5', 8, 5, '6', 2,'0'])); //41


//❓Учитывая массив целых чисел, ваше решение должно найти наименьшее целое число.
// Например:
// Если задано [34, 15, 88, 2], ваше решение вернет 2.
// Если задано [34, -345, -1, 100], ваше решение вернет -345.
// В рамках этого задания можно предположить, что предоставленный массив не будет пустым.

// function findSmallestInt(arr) {
//     let minValue = arr[0];
//     for (let i = 1; i < arr.length; i++){
//         if (arr[i] < minValue){
//             minValue = arr[i]
//         }
//     }
//   return minValue;
// }

// function findSmallestInt(arr) {
//     return arr.reduce((minValue, el) => {return el < minValue ? el : minValue }, arr[0])
// }



//❓ Я новичок в программировании и теперь хочу получить сумму двух массивов... вернее, сумму всех их элементов. Буду благодарен за помощь.
// P.S. Каждый массив содержит только целые числа. Вывод тоже — число

// function arrayPlusArray(arr1, arr2) {
//     let sum = 0;
//     for(let i = 0; i <arr1.length; i++){
//         sum += arr1[i];
//     }

//     for(let i = 0; i <arr2.length; i++){
//         sum += arr2[i]
//     }
//     return sum;
// }


// console.log(arrayPlusArray([1, 2, 3], [4, 5, 6]))  //  21
// console.log(arrayPlusArray([-1, -2, -3], [-4, -5, -6]))  // -21
// console.log(arrayPlusArray([0, 0, 0], [4, 5, 6]))  //  15
// console.log(arrayPlusArray([100, 200, 300], [400, 500, 600]))  // 2100

// function arrayPlusArray(arr1, arr2) {
//     return arr1.concat(arr2).reduce((sum,el) => sum + el, 0);
// }


//❓ Конец учебного года, решающий момент вашего школьного отчёта. Необходимо рассчитать средние баллы. 
// Все ученики приходят к вам и умоляют рассчитать их средний балл. Легко! Вам просто нужно написать скрипт.
// Верните среднее значение заданного массива, округлённое до ближайшего целого числа.
// Массив никогда не будет пустым.

// function getAverage(marks){
//     let sum = 0;
//     for(let i = 0; i < marks.length; i++) {
//         sum += marks[i]
//     }
//     return Math.floor(sum / marks.length)
// }

// function getAverage(marks){
//     let sum = 0;
//     marks.map( el => sum += el)
//     return Math.floor(sum / marks.length)
// }

// function getAverage(marks){
//     let sum = marks.reduce((accum, el) => accum += el, 0)
//     return Math.floor(sum / marks.length)
// }

// console.log(getAverage([2,2,2,2]))         //2
// console.log(getAverage([1,2,3,4,5,]))      //3
// console.log(getAverage([1,1,1,1,1,1,1,2])) //1




// ❓Дополните решение так, чтобы оно перевернуло переданную ему строку.
// 'world' => 'dlrow'
// 'word' => 'drow

// function solution(str){
//     let result = "";
//     for(let i = str.length -1; i >= 0; i--) {
//             result += str[i]
//     }
//     return result
// }

// function solution(str){
//     return [...str].toReversed().join("")
// }

// const solution = str => [...str].toReversed().join("")


// console.log(solution('world'))  // 'dlrow'
// console.log(solution('hello'))  // 'olleh'
// console.log(solution(''))       // ''
// console.log(solution('h'))      // 'h'

// function findElementIndex(array, element) {
//   const index = array.indexOf(element);
//   if (index === -1) {
//     return 'элемент не найден'
//   } else {
//     return {index
//   }
// }
// }
// const technologies = ["HTML", "CSS", "JavaScript"]
// console.log(findElementIndex(technologies, "CSS")) // должно вернуть 1
// console.log(findElementIndex(technologies, "Node.js")) // должно вернуть 'элемент не найден'

//Напишите вместо XXX строку кода, чтобы из массива pets был удалён элемент 'parrot'

// const pets = ['dog', 'cat', 'parrot', 'fish']
//     pets.splice(2, 1)
// console.log(pets) // Должно вывести ['dog', 'cat', 'fish']

// Что необходимо написать вместо XXX, чтобы вывести в консоль элементы массива notes в обратном порядке?

// const notes = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si']
// for (let i = notes.length -1; i >= 0; i--) {
//   console.log(notes[i])
// }


// // Что нужно написать вместо XXX, чтобы найти индекс элемента 'Mars' в массиве planets?



// const planets = [
//   "Mercury",
//   "Venus",
//   "Earth",
//   "Mars",
//   "Jupiter",
//   "Saturn",
//   "Uranus",
//   "Neptune" 
// ]
// const marsIndex = planets.indexOf("Mars")

// Что нужно написать вместо XXX, чтобы вывести в консоль количество книг в массиве books?

// const books = [
//   'Head First JavaScript Programming',
//   'You Don’t Know JS',
//   'JavaScript: The Definitive Guide',
//   'Lord of the Rings',
// ]
// console.log(books.length)

// Что нужно написать вместо XXX, чтобы добавить книгу 'Grokking Algorithms' в конец массива books?



// const books = [
//   'Head First JavaScript Programming',
//   'You Don’t Know JS',
//   'JavaScript: The Definitive Guide',
//   'Lord of the Rings',
// ]
// books.push('Grokking Algorithms')


// Функция findMax принимает массив чисел и возвращает максимальное значение.

// Что нужно написать вместо XXX, чтобы функция корректно работала?



function findMax(numbers) {
  if (numbers.length === 0) {
    return undefined
  }
  let max = numbers[0]  // Предполагаем, что максимальное значение - это первый элемент массива
  for (let i = 1; i < numbers.length; i++) {
    if (numbers[i] > max) {
      max = numbers[i]
    }
  }
  return max
}



