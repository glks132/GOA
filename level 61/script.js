// 1) შექმენით პროგრამა, რომელიც მომხმარებელს შეაყვანინებს სახელსა და გვარს.სახელი გადაიყვანეთ მთლიანად დიდ ასოებში, გვარი მთლიანად პატარა ასოებში, შემდეგ გააერთიანეთ ისინი ერთ წინადადებაში და კონსოლში გამოიტანეთ მიღებული ტექსტი და მისი სიგრძე.


let Name = "alexandre"
let Surname = "fircxelani"
console.log(Name.toUpperCase)
console.log(Surname.toLowerCase)
let text = Name + " " + Surname;
console.log(text)
console.log(text.length)


// 2) მომხმარებელს შეაყვანინეთ ნებისმიერი წინადადება. კონსოლში გამოიტანეთ თავდაპირველი წინადადება, ზედმეტი გამოტოვებებისგან გაწმენდილი წინადადება, დიდი და პატარა ასოებით დაწერილი ვერსიები. ასევე შეამოწმეთ, იწყება თუ არა წინადადება სიტყვით "Hello" და მთავრდება თუ არა წერტილით ".".

let sentence = "Hello world"

console.log(sentence)
console.log(sentence.trim())
console.log(sentence.toUpperCase())
console.log(sentence.toLowerCase())
console.log(sentence.startsWith("Hello"))
console.log(sentence.endsWith("."))


// 3) შექმენით სამი ცვლადი და მიანიჭეთ მათ შემდეგი მნიშვნელობები: 17.85, 24.32 და 9.76. კონსოლში გამოიტანეთ ამ რიცხვების ჯამი, საშუალო არითმეტიკული, თითოეული რიცხვის უახლოეს მთელ რიცხვამდე დამრგვალებული მნიშვნელობა, ასევე იპოვეთ მათ შორის ყველაზე დიდი და ყველაზე პატარა რიცხვი.


let num1 = 17.85
let num2 = 24.32
let num3 = 9.76

console.log(num1 + num2 + num3);

console.log((num1 + num2 + num3) / 3);

console.log(Math.round(num1));
console.log(Math.round(num2));
console.log(Math.round(num3));

console.log(Math.max(num1, num2, num3));
console.log(Math.min(num1, num2, num3));


// 4) მომხმარებელს შეაყვანინეთ ორი სხვადასხვა რიცხვი და შეინახეთ ისინი ცვლადებში. კონსოლში გამოიტანეთ ამ რიცხვების ჯამი, სხვაობა და ნამრავლი. ასევე იპოვეთ პირველი რიცხვის კვადრატი, მეორე რიცხვის კუბი და ორივე რიცხვის აბსოლუტური მნიშვნელობა.



let numm1 = 12
let numm2 = 4

console.log(numm1 + numm2)
console.log(numm1 - numm2)
console.log(numm1 * numm2)
console.log(Math.pow(numm1, 2))
console.log(Math.pow(numm2, 4))
console.log(Math.abs(numm1))
console.log(Math.abs(numm2))

// 5) შექმენით ცვლადი და მიანიჭეთ მას მნიშვნელობა 45.78. კონსოლში გამოიტანეთ ამ რიცხვის დამრგვალებული მნიშვნელობები Math.round(), Math.ceil(), Math.floor() და Math.trunc() მეთოდების გამოყენებით. თითოეული შედეგი ცალ-ცალკე დაბეჭდეთ.


let a = 45.78
console.log(Math.round(a))
console.log(Math.ceil(a))
console.log(Math.floor(a))
console.log(Math.trunc(a))



// 6) მომხმარებელს შეაყვანინეთ ერთი რიცხვი და შეინახეთ ცვლადში. იპოვეთ ამ რიცხვის კვადრატული და კუბური ფესვები, კვადრატი და კუბი. მიღებული კვადრატული ფესვი დაამრგვალეთ უახლოეს მთელ რიცხვამდე და დაბეჭდეთ ყველა შედეგი კონსოლში.



let b = 10

console.log(Math.sqrt(b))
console.log(Math.cbrt(b))
console.log(Math.pow(b, 2))
console.log(Math.pow(b, 3))
console.log(Math.round(b))


// 7) შექმენით სამი ცვლადი და თითოეულში შეინახეთ შემთხვევითი მთელი რიცხვი. პირველი რიცხვი დააგენერირეთ 0-დან 10-მდე, მეორე 0-დან 50-მდე, ხოლო მესამე 0-დან 200-მდე შუალედში. კონსოლში გამოიტანეთ სამივე რიცხვი, მათი ჯამი და ნამრავლი.

let x = console.log(Math.random() * 11)
let y = console.log(Math.random() * 51)
let z = console.log(Math.random() * 201)


console.log(x + y + z)
console.log(x * y * z)



// 8) შექმენით ექვსი ცვლადი და მიანიჭეთ მათ შემდეგი მნიშვნელობები: 15, 23.5, 100, -7, 0.5 და 42. თითოეულ ცვლადზე გამოიყენეთ Number.isInteger() მეთოდი და კონსოლში გამოიტანეთ, აბრუნებს თუ არა თითოეული მათგანი true-ს ან false-ს.


let cvladi1 = 15
let cvladi2 = 23.5
let cvladi3 = 100
let cvladi4 = -7
let cvladi5 = 0.5
let cvladi6 = 42

console.log(Number.isInteger(cvladi1))
console.log(Number.isInteger(cvladi2))
console.log(Number.isInteger(cvladi3))
console.log(Number.isInteger(cvladi4))
console.log(Number.isInteger(cvladi5))
console.log(Number.isInteger(cvladi6))



// 9) მომხმარებელს შეაყვანინეთ სამი სხვადასხვა რიცხვი და შეინახეთ ისინი ცვლადებში. კონსოლში გამოიტანეთ ამ სამ რიცხვის ჯამი და საშუალო არითმეტიკული. დამატებით იპოვეთ პირველი რიცხვის კვადრატული ფესვი, მეორე რიცხვის კუბური ფესვი და მესამე რიცხვის აბსოლუტური მნიშვნელობა.

let a1 = 15
let a2 = 20
let a3 = 25

console.log(a1 + a2 + a3)

console.log((a1 + a2 + a3) / 3)

console.log(Math.sqrt(a1))

console.log(Math.cbrt(a2))

console.log(Math.abs(a3))