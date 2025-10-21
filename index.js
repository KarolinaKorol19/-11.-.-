// 1️ Об'єкт bankAccount
const bankAccount = {
  ownerName: "Ілон Маск",
  accountNumber: "UA44145600432",
  balance: 1000,

  deposit(amount) {
    this.balance += amount;
    alert(" Поповнення успішне! Ваш баланс: " + this.balance + " грн");
  },

  withdraw(amount) {
    if (amount <= this.balance) {
      this.balance -= amount;
      alert(" Гроші знято. Ваш баланс: " + this.balance + " грн");
    } else {
      alert(" Недостатньо коштів!");
    }
  },
};

// Використання confirm() та prompt()
if (confirm("Хочете поповнити рахунок? (OK = Так / Cancel = Зняти гроші)")) {
  const sum = Number(prompt("Введіть суму для поповнення:"));
  bankAccount.deposit(sum);
} else {
  const sum = Number(prompt("Введіть суму для зняття:"));
  bankAccount.withdraw(sum);
}

console.log("Поточний баланс:", bankAccount.balance + " грн");

// 2️ Об'єкт weather
const weather = {
  temperature: 0,
  humidity: 60,
  windSpeed: 15,

  isBelowZero() {
    return this.temperature < 0;
  },
};

// Отримуємо температуру з prompt()
weather.temperature = Number(prompt("Введіть температуру (°C):"));

if (weather.isBelowZero()) {
  alert(" Температура нижче 0 градусів Цельсія!");
} else {
  alert(" Температура вище або дорівнює 0 градусів Цельсія!");
}

console.log("Температура:", weather.temperature);
console.log("Вологість:", weather.humidity);
console.log("Швидкість вітру:", weather.windSpeed);

// 3️ Об'єкт user
const user = {
  name: "Admin",
  email: "karolinakoro421@gmail.com",
  password: "2025",

  login(inputEmail, inputPassword) {
    if (inputEmail === this.email && inputPassword === this.password) {
      alert(" Вхід виконано успішно, вітаємо " + this.name + "!");
    } else {
      alert(" Неправильний email або пароль!");
    }
  },
};

// Перевірка входу через prompt()
const emailInput = prompt("Введіть email:");
const passwordInput = prompt("Введіть пароль:");
user.login(emailInput, passwordInput);

// 4️ Об'єкт movie
const movie = {
  title: "Inception",
  director: "Christopher Nolan",
  year: 2010,
  rating: 9,

  isHighRated() {
    return this.rating > 8;
  },
};

// Виведення інформації про фільм
console.log(" Назва:", movie.title);
console.log(" Режисер:", movie.director);
console.log(" Рік випуску:", movie.year);
console.log(" Рейтинг:", movie.rating);

// Перевірка рейтингу
if (movie.isHighRated()) {
  console.log(" Це дуже крутий фільм!");
} else {
  console.log(" Звичайний фільм.");
}
