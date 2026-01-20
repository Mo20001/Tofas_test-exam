const questions = [

    /* ================= EASY (1–20) ================= */

    {
        id: 1, title: "السؤال 1", text: "حدد البرنامج الذي يطبع الرقم 10", difficulty: "easy", targetOutput: "10",
        options: [
            { code: 'let x = 10;\nx;' },
            { code: 'let x = 10;\nconsole.log(x);' },
            { code: 'let x == 10;\nconsole.log(x);' },
            { code: 'console.log(10 + x);' }
        ], correctAnswer: 1
    },
    {
        id: 2, title: "السؤال 2", text: "حدد البرنامج الذي يطبع النص Hello", difficulty: "easy", targetOutput: "Hello",
        options: [
            { code: 'let msg = "Hello";\nmsg;' },
            { code: 'let msg = "Hello";\nconsole.log(msg);' },
            { code: 'let msg > "Hello";\nconsole.log(msg);' },
            { code: 'console.log("Hi");' }
        ], correctAnswer: 1
    },
    {
        id: 3, title: "السؤال 3", text: "حدد البرنامج الذي يطبع الرقم 5", difficulty: "easy", targetOutput: "5",
        options: [
            { code: 'let a = 2;\nlet b = 3;\na + b;' },
            { code: 'let a = 2;\nlet b = 3;\nconsole.log(a + b);' },
            { code: 'console.log(a + b);\nlet a = 2;\nlet b = 3;' },
            { code: 'console.log(2 * 3);' }
        ], correctAnswer: 1
    },
    {
        id: 4, title: "السؤال 4", text: "حدد البرنامج الذي يطبع 20", difficulty: "easy", targetOutput: "20",
        options: [
            { code: 'let n = 10;\nconsole.log(n + 10);' },
            { code: 'let n = 10;\nconsole.log(n);' },
            { code: 'console.log(10 + n);' },
            { code: 'let n == 10;\nconsole.log(n + 10);' }
        ], correctAnswer: 0
    },
    {
        id: 5, title: "السؤال 5", text: "حدد البرنامج الذي يطبع Banana", difficulty: "easy", targetOutput: "Banana",
        options: [
            { code: 'let fruit = "Banana";\nfruit;' },
            { code: 'let fruit = "Banana";\nconsole.log(fruit);' },
            { code: 'let fruit > "Banana";\nconsole.log(fruit);' },
            { code: 'console.log("Apple");' }
        ], correctAnswer: 1
    },
    {
        id: 6, title: "السؤال 6", text: "حدد البرنامج الذي يطبع الرقم 3", difficulty: "easy", targetOutput: "3",
        options: [
            { code: 'let x = 6;\nlet y = 3;\nconsole.log(x - y);' },
            { code: 'let x = 6;\nlet y = 3;\nconsole.log(x + y);' },
            { code: 'let x = 6;\nlet y = 3;\nconsole.log(x / y);' },
            { code: 'console.log(1 + 2);' }
        ], correctAnswer: 0
    },
    {
        id: 7, title: "السؤال 7", text: "حدد البرنامج الذي يطبع مساء الخير", difficulty: "easy", targetOutput: "مساء الخير",
        options: [
            { code: 'let greeting < "مساء الخير";\nconsole.log(greeting);' },
            { code: 'let greeting = "مساء الخير";\nconsole.log(greeting);' },
            { code: 'console.log(greeting);\nlet greeting = "مساء الخير";' },
            { code: 'let greeting < "مساء الخير";\nconsole.log = greeting;' }
        ], correctAnswer: 1
    },
    {
        id: 8, title: "السؤال 8", text: "حدد البرنامج الذي يطبع حلوى", difficulty: "easy", targetOutput: "حلوى",
        options: [
            { code: 'console.log(pudding);\nlet pudding = "حلوى";' },
            { code: 'let pudding = "حلوى";\nconsole.log(pudding);' },
            { code: 'pudding;\nlet pudding = "حلوى";' },
            { code: 'let pudding = "حلوى";\nconsole.log = pudding;' }
        ], correctAnswer: 1
    },
    {
        id: 9, title: "السؤال 9", text: "حدد البرنامج الذي يطبع الرقم 100", difficulty: "easy", targetOutput: "100",
        options: [
            { code: 'let num = 10;\nconsole.log(num * num);' },
            { code: 'let num = 10;\nconsole.log(num + num);' },
            { code: 'console.log(num * num);\nlet num = 10;' },
            { code: 'let num = 10;\nconsole.log(num / num);' }
        ], correctAnswer: 0
    },
    {
        id: 10, title: "السؤال 10", text: "حدد البرنامج الذي يطبع اليوم عطلة", difficulty: "easy", targetOutput: "Today is a holiday.",
        options: [
            { code: 'let day = "Sunday";\nif(day == "Sunday") console.log("Today is a holiday.");' },
            { code: 'let day = "Monday";\nif(day == "Sunday") console.log("Today is a holiday.");' },
            { code: 'let day = "Sunday";\nconsole.log("Today is a holiday.");' },
            { code: 'console.log("Today is a holiday.");' }
        ], correctAnswer: 0
    },
    {
        id: 11, title: "السؤال 11", text: "حدد البرنامج الذي يطبع عدد 30", difficulty: "easy", targetOutput: "30",
        options: [
            { code: 'let num = 15;\nnum = num + 15;\nconsole.log(num);' },
            { code: 'let num = 15;\nconsole.log(num);' },
            { code: 'console.log(15 + 15);' },
            { code: 'let num = 15;\nnum = num - 15;\nconsole.log(num);' }
        ], correctAnswer: 0
    },
    {
        id: 12, title: "السؤال 12", text: "حدد البرنامج الذي يطبع استخدام القسيمة", difficulty: "easy", targetOutput: "Using one coupon.",
        options: [
            { code: 'let coupon = 1;\nif(coupon == 1){console.log("Using one coupon.");}' },
            { code: 'let coupon = 2;\nif(coupon == 1){console.log("Using one coupon.");}' },
            { code: 'let coupon = 0;\nconsole.log("Using one coupon.");' },
            { code: 'console.log("Using two coupons.");' }
        ], correctAnswer: 0
    },
    {
        id: 13, title: "السؤال 13", text: "حدد البرنامج الذي يطبع Fuel is full.", difficulty: "easy", targetOutput: "Fuel is full.",
        options: [
            { code: 'let fuel = 100;\nif(fuel == 100){console.log("Fuel is full.");}' },
            { code: 'let fuel = 50;\nif(fuel == 100){console.log("Fuel is full.");}' },
            { code: 'let fuel = 100;\nif(fuel > 100){console.log("Fuel is full.");}' },
            { code: 'console.log("Fuel is not full.");' }
        ], correctAnswer: 0
    },
    {
        id: 14, title: "السؤال 14", text: "حدد البرنامج الذي يطبع Discounts are available.", difficulty: "easy", targetOutput: "Discounts are available.",
        options: [
            { code: 'let visits = 5;\nif(visits > 3){console.log("Discounts are available.");}' },
            { code: 'let visits = 2;\nif(visits > 3){console.log("Discounts are available.");}' },
            { code: 'let visits = 5;\nif(visits < 3){console.log("Discounts are available.");}' },
            { code: 'console.log("No discount.");' }
        ], correctAnswer: 0
    },
    {
        id: 15, title: "السؤال 15", text: "حدد البرنامج الذي يطبع سيارة\nالشينكانسن\nطائرة", difficulty: "easy", targetOutput: "سيارة\nالشينكانسن\nطائرة",
        options: [
            { code: 'let v="سيارة";console.log(v);v="الشينكانسن";console.log(v);v="طائرة";console.log(v);' },
            { code: 'let v="سيارة";v;console.log(v);v="الشينكانسن";' },
            { code: 'console.log("سيارة");console.log("الشينكانسن");console.log("طائرة");' },
            { code: 'let v="سيارة";console.log(v);v<"الشينكانسن";console.log(v);' }
        ], correctAnswer: 0
    },
    {
        id: 16, title: "السؤال 16", text: "حدد البرنامج الذي يطبع عيد ميلادي هذا الشهر.", difficulty: "easy", targetOutput: "عيد ميلادي هذا الشهر.",
        options: [
            { code: 'let month="July";let birthdayMonth="July";if(birthdayMonth==month){console.log("عيد ميلادي هذا الشهر.");}else{console.log("لم يحن عيد ميلادي بعد.");}' },
            { code: 'let month="July";let birthdayMonth="June";if(birthdayMonth==month){console.log("عيد ميلادي هذا الشهر.");}' },
            { code: 'console.log("عيد ميلادي هذا الشهر.");' },
            { code: 'let month="July";let birthdayMonth="July";if(birthdayMonth!=month){console.log("عيد ميلادي هذا الشهر.");}' }
        ], correctAnswer: 0
    },
    {
        id: 17, title: "السؤال 17", text: "حدد البرنامج الذي يطبع يمكنك شراء كتاب.", difficulty: "easy", targetOutput: "يمكنك شراء كتاب.",
        options: [
            { code: 'let bookPrice=1500;let wallet=10000;if(wallet>bookPrice){console.log("يمكنك شراء كتاب.");}' },
            { code: 'let bookPrice=1500;let wallet=1000;if(wallet>bookPrice){console.log("يمكنك شراء كتاب.");}' },
            { code: 'console.log("يمكنك شراء كتاب.");' },
            { code: 'if(wallet<bookPrice){console.log("يمكنك شراء كتاب.");}' }
        ], correctAnswer: 0
    },
    {
        id: 18, title: "السؤال 18", text: "حدد البرنامج الذي يطبع أنا ذاهب إلى المدرسة.", difficulty: "easy", targetOutput: "I am going to school.",
        options: [
            { code: 'let timeZone=8;if(timeZone==8){console.log("I am going to school.");}' },
            { code: 'let timeZone=7;if(timeZone==8){console.log("I am going to school.");}' },
            { code: 'console.log("I am going to school.");' },
            { code: 'let timeZone==8;if(timeZone==8){console.log("I am going to school.");}' }
        ], correctAnswer: 0
    },
    {
        id: 19, title: "السؤال 19", text: "حدد البرنامج الذي يطبع تم شحن البطارية.", difficulty: "easy", targetOutput: "Charging is not needed.",
        options: [
            { code: 'let battery=50;if(battery<20){console.log("Charging recommended.");}else{console.log("Charging is not needed.");}' },
            { code: 'let battery=10;if(battery<20){console.log("Charging is recommended.");}' },
            { code: 'console.log("Charging is not needed.");' },
            { code: 'let battery=50;console.log("Charging is not needed.");' }
        ], correctAnswer: 0
    },
    {
        id: 20, title: "السؤال 20", text: "حدد البرنامج الذي يطبع الساحة الشرقية تضم عدداً أكبر من الحضور.", difficulty: "easy", targetOutput: "الساحة الشرقية تضم عدداً أكبر من الحضور.",
        options: [
            { code: 'let east=15000;let west=10000;if(east>west){console.log("الساحة الشرقية تضم عدداً أكبر من الحضور.");}else{console.log("الساحة الغربية تضم عدداً أكبر.");}' },
            { code: 'let east=10000;let west=15000;if(east>west){console.log("الساحة الشرقية تضم عدداً أكبر.");}' },
            { code: 'console.log("الساحة الشرقية تضم عدداً أكبر من الحضور.");' },
            { code: 'let east=15000;let west=10000;console.log("الساحة الغربية تضم عدداً أكبر.");' }
        ], correctAnswer: 0
    },

    /* ================= MEDIUM (21–40) ================= */

    {
        id: 21, title: "السؤال 21", text: "حدد البرنامج الذي يطبع Correct", difficulty: "medium", targetOutput: "Correct",
        options: [
            { code: 'let score = 80;\nif(score > 90){console.log("Correct");}' },
            { code: 'let score = 80;\nif(score > 70){console.log("Correct");}' },
            { code: 'let score == 80;\nif(score > 70){console.log("Correct");}' },
            { code: 'console.log("Correct");' }
        ], correctAnswer: 1
    },
    {
        id: 22, title: "السؤال 22", text: "حدد البرنامج الذي يطبع You can enter", difficulty: "medium", targetOutput: "You can enter",
        options: [
            { code: 'let age = 15;\nif(age > 18){console.log("You can enter");}' },
            { code: 'let age = 20;\nif(age >= 18){console.log("You can enter");}' },
            { code: 'let age = 20;\nif age >= 18{\nconsole.log("You can enter");}' },
            { code: 'console.log("Access denied");' }
        ], correctAnswer: 1
    },
    {
        id: 23, title: "السؤال 23", text: "حدد البرنامج الذي يطبع Your order: Coffee", difficulty: "medium", targetOutput: "Your order: Coffee",
        options: [
            { code: 'let order = "Coffee";\nif(order == "Coffee"){console.log("Your order: Coffee");}' },
            { code: 'let order = "Tea";\nif(order == "Coffee"){console.log("Your order: Coffee");}' },
            { code: 'console.log("Your order: Coffee");' },
            { code: 'let order = "Coffee";\nconsole.log(order);' }
        ], correctAnswer: 0
    },
    {
        id: 24, title: "السؤال 24", text: "حدد البرنامج الذي يطبع Total: 1500", difficulty: "medium", targetOutput: "Total: 1500",
        options: [
            { code: 'let price = 500;\nlet quantity = 3;\nconsole.log("Total: " + price * quantity);' },
            { code: 'let price = 500;\nlet quantity = 3;\nconsole.log("Total: " + price + quantity);' },
            { code: 'let price = 500;\nconsole.log("Total: " + price * 3);' },
            { code: 'console.log("Total: " + 500 + 3);' }
        ], correctAnswer: 0
    },
    {
        id: 25, title: "السؤال 25", text: "حدد البرنامج الذي يطبع Proper size", difficulty: "medium", targetOutput: "Proper size",
        options: [
            { code: 'let size = 70;\nif(size > 100){console.log("Proper size");}else{console.log("Over size limit");}' },
            { code: 'let size = 70;\nif(size < 100){console.log("Proper size");}else{console.log("Over size limit");}' },
            { code: 'let size => 70;\nif(size < 100){console.log("Proper size");}' },
            { code: 'let size = 70;\nconsole.log("Proper size");' }
        ], correctAnswer: 1
    },
    {
        id: 26, title: "السؤال 26", text: "حدد البرنامج الذي يطبع Over capacity", difficulty: "medium", targetOutput: "Over capacity",
        options: [
            { code: 'let passengers = 12;\nlet add = 4;\nlet cap = 15;\nif(passengers + add > cap){console.log("Over capacity");}else{console.log("Starting to move.");}' },
            { code: 'let passengers = 12;\nlet add = 4;\nif(passengers / add > cap){console.log("Over capacity");}' },
            { code: 'let passengers = 12;\nlet add = 4;\nlet cap = 15;\nif(passengers / add > cap){console.log("Over capacity");}' },
            { code: 'console.log("Over capacity");' }
        ], correctAnswer: 0
    },
    {
        id: 27, title: "السؤال 27", text: "حدد البرنامج الذي يطبع Today is a holiday.\nLet's play outside.", difficulty: "medium", targetOutput: "Today is a holiday.\nLet's play outside.",
        options: [
            { code: 'let day="Sunday";\nlet weather="Cloudy";\nif(day=="Saturday"){\nconsole.log("Today is a holiday.");\n}else if(day=="Sunday"){\nconsole.log("Today is a holiday.");}\nif(weather=="Rainy"){\nconsole.log("Let\'s play indoors.");}else{\nconsole.log("Let\'s play outside.");}' },
            { code: 'let day="Sunday";\nlet weather="Cloudy";\nconsole.log("Today is a holiday.");\nconsole.log("Let\'s play outside.");' },
            { code: 'let day="Sunday";\nlet weather="Rainy";\nconsole.log("Today is a holiday.");' },
            { code: 'console.log("Today is a holiday.");' }
        ], correctAnswer: 0
    },
    {
        id: 28, title: "السؤال 28", text: "حدد البرنامج الذي يطبع Please charge.", difficulty: "medium", targetOutput: "Please charge.",
        options: [
            { code: 'let battery = "Empty";\nif(battery=="Full"){console.log("No need to charge.");}else{console.log("Please charge.");}' },
            { code: 'let battery = "Empty";\nif(battery=="Full"){console.log("Please charge.");}' },
            { code: 'console.log("Please charge.");' },
            { code: 'let battery = "Empty";\nconsole.log("Please charge.");' }
        ], correctAnswer: 0
    },
    {
        id: 29, title: "السؤال 29", text: "حدد البرنامج الذي يطبع Using one coupon.\nThe prices are as follows.\n1990", difficulty: "medium", targetOutput: "Using one coupon.\nThe prices are as follows.\n1990",
        options: [
            { code: 'let price=2000;let coupon=1;\nif(coupon==2){console.log("Using two coupons.");price-=30;}else if(coupon==1){console.log("Using one coupon.");price-=10;}else{console.log("Not using any coupons.");}\nconsole.log("The prices are as follows.");\nconsole.log(price);' },
            { code: 'let price=2000;let coupon=2;\nif(coupon==2){console.log("Using one coupon.");}' },
            { code: 'console.log("Using one coupon.");' },
            { code: 'let price=2000;\nconsole.log(price);' }
        ], correctAnswer: 0
    },
    {
        id: 30, title: "السؤال 30", text: "حدد البرنامج الذي يطبع 200", difficulty: "medium", targetOutput: "200",
        options: [
            { code: 'let num=150;\nnum=num+50;\nconsole.log(num);' },
            { code: 'let num=150;\nnum+50;\nconsole.log(num);' },
            { code: 'let num=150;\nnum=num-50;\nconsole.log(num);' },
            { code: 'console.log(200);' }
        ], correctAnswer: 0
    },
    {
        id: 31, title: "السؤال 31", text: "حدد البرنامج الذي يطبع My friend is older.", difficulty: "medium", targetOutput: "My friend is older.",
        options: [
            { code: 'let myAge=10;\nlet friendAge=12;\nif(myAge>friendAge){console.log("I\'m older.");}else{console.log("My friend is older.");}' },
            { code: 'let myAge=12;\nlet friendAge=10;\nconsole.log("My friend is older.");' },
            { code: 'console.log("I\'m older.");' },
            { code: 'let myAge=10;\nlet friendAge=12;\nconsole.log("I\'m older.");' }
        ], correctAnswer: 0
    },
    {
        id: 32, title: "السؤال 32", text: "حدد البرنامج الذي يطبع Reservations are available.", difficulty: "medium", targetOutput: "Reservations are available.",
        options: [
            { code: 'let limit=20;let reserv=10;\nif(limit>reserv){console.log("Reservations are available.");}else{console.log("Reservations are not available.");}' },
            { code: 'let limit=20;let reserv=10;\nif(limit<reserv){console.log("Reservations are available.");}' },
            { code: 'console.log("Reservations are available.");' },
            { code: 'let limit=20;let reserv=10;console.log("Reservations are available.");' }
        ], correctAnswer: 0
    },
    {
        id: 33, title: "السؤال 33", text: "حدد البرنامج الذي يطبع We rent out large meeting rooms.", difficulty: "medium", targetOutput: "We rent out large meeting rooms.",
        options: [
            { code: 'let people=25;\nif(people<10){console.log("We rent out small meeting rooms.");}else if(people<30){console.log("We rent out large meeting rooms.");}else{console.log("No suitable meeting rooms available.");}' },
            { code: 'let people=25;\nif(people>30){console.log("We rent out large meeting rooms.");}' },
            { code: 'console.log("We rent out large meeting rooms.");' },
            { code: 'let people=25;console.log("We rent out small meeting rooms.");' }
        ], correctAnswer: 0
    },
    {
        id: 34, title: "السؤال 34", text: "حدد البرنامج الذي يطبع العدد زوجي", difficulty: "medium", targetOutput: "العدد زوجي",
        options: [
            { code: 'let n = 4;\nif(n % 2 == 0){console.log("العدد زوجي");}else{console.log("العدد فردي");}' },
            { code: 'let n = 4;\nif(n % 2 != 0){console.log("العدد زوجي");}' },
            { code: 'let n = 4;\nif(n / 2 == 0){console.log("العدد زوجي");}' },
            { code: 'console.log("العدد زوجي");' }
        ], correctAnswer: 0
    },
    {
        id: 35, title: "السؤال 35", text: "حدد البرنامج الذي يطبع 12", difficulty: "medium", targetOutput: "12",
        options: [
            { code: 'let x = 6;\nx = x * 2;\nconsole.log(x);' },
            { code: 'let x = 6;\nconsole.log(x);' },
            { code: 'let x = 6;\nx + 6;\nconsole.log(x);' },
            { code: 'console.log(6 * 6);' }
        ], correctAnswer: 0
    },
    {
        id: 36, title: "السؤال 36", text: "حدد البرنامج الذي يطبع ناجح", difficulty: "medium", targetOutput: "ناجح",
        options: [
            { code: 'let grade = 50;\nif(grade >= 50){console.log("ناجح");}else{console.log("راسب");}' },
            { code: 'let grade = 40;\nif(grade >= 50){console.log("ناجح");}' },
            { code: 'let grade = 50;\nif(grade < 50){console.log("ناجح");}' },
            { code: 'console.log("راسب");' }
        ], correctAnswer: 0
    },
    {
        id: 37, title: "السؤال 37", text: "حدد البرنامج الذي يطبع Welcome Admin", difficulty: "medium", targetOutput: "Welcome Admin",
        options: [
            { code: 'let role = "admin";\nif(role == "admin"){console.log("Welcome Admin");}' },
            { code: 'let role = "user";\nif(role == "admin"){console.log("Welcome Admin");}' },
            { code: 'console.log("Welcome User");' },
            { code: 'let role = "admin";\nif(role != "admin"){console.log("Welcome Admin");}' }
        ], correctAnswer: 0
    },
    {
        id: 38, title: "السؤال 38", text: "حدد البرنامج الذي يطبع القيمة 0", difficulty: "medium", targetOutput: "0",
        options: [
            { code: 'let val = 100;\nval = val - 100;\nconsole.log(val);' },
            { code: 'let val = 100;\nval - 100;\nconsole.log(val);' },
            { code: 'console.log(100);' },
            { code: 'let val = 0;\nval = val + 1;\nconsole.log(val);' }
        ], correctAnswer: 0
    },
    {
        id: 39, title: "السؤال 39", text: "حدد البرنامج الذي يطبع Start", difficulty: "medium", targetOutput: "Start",
        options: [
            { code: 'let ready = true;\nif(ready == true){console.log("Start");}' },
            { code: 'let ready = false;\nif(ready == true){console.log("Start");}' },
            { code: 'let ready = true;\nif(ready == false){console.log("Start");}' },
            { code: 'console.log("Stop");' }
        ], correctAnswer: 0
    },
    {
        id: 40, title: "السؤال 40", text: "حدد البرنامج الذي يطبع Level 2", difficulty: "medium", targetOutput: "Level 2",
        options: [
            { code: 'let xp = 200;\nif(xp >= 200){console.log("Level 2");}' },
            { code: 'let xp = 100;\nif(xp >= 200){console.log("Level 2");}' },
            { code: 'let xp = 200;\nif(xp < 200){console.log("Level 2");}' },
            { code: 'console.log("Level 1");' }
        ], correctAnswer: 0
    },

    /* ================= HARD (41–60) ================= */

    {
        id: 41, title: "السؤال 41", text: "حدد البرنامج الذي يطبع Passed", difficulty: "hard", targetOutput: "Passed",
        options: [
            { code: 'let score=60;\nscore=score+10;\nif(score>=70){console.log("Passed");}' },
            { code: 'let score=60;\nif(score>=70){console.log("Passed");}' },
            { code: 'let score==60;\nscore=score+10;\nif(score>=70){console.log("Passed");}' },
            { code: 'console.log("Failed");' }
        ], correctAnswer: 0
    },
    {
        id: 42, title: "السؤال 42", text: "حدد البرنامج الذي يطبع Available", difficulty: "hard", targetOutput: "Available",
        options: [
            { code: 'let seats=5;\nseats=seats-2;\nif(seats>0){console.log("Available");}' },
            { code: 'let seats=0;\nif(seats>0){console.log("Available");}' },
            { code: 'let seats==5;\nseats=seats-2;\nif(seats>0){console.log("Available");}' },
            { code: 'console.log("Full");' }
        ], correctAnswer: 0
    },
    {
        id: 43, title: "السؤال 43", text: "حدد البرنامج الذي يطبع Maximum reached", difficulty: "hard", targetOutput: "Maximum reached",
        options: [
            { code: 'let max=100;\nlet current=120;\nif(current>max){console.log("Maximum reached");}' },
            { code: 'let max=100;\nlet current=90;\nif(current>max){console.log("Maximum reached");}' },
            { code: 'console.log("Maximum reached");' },
            { code: 'let max=100;console.log("Maximum reached");' }
        ], correctAnswer: 0
    },
    {
        id: 44, title: "السؤال 44", text: "حدد البرنامج الذي يطبع Reservation full", difficulty: "hard", targetOutput: "Reservation full",
        options: [
            { code: 'let limit=10;\nlet reserved=12;\nif(reserved>limit){console.log("Reservation full");}' },
            { code: 'let limit=10;\nif(reserved>limit){console.log("Reservation full");}' },
            { code: 'console.log("Reservation full");' },
            { code: 'let reserved=12;\nconsole.log("Reservation full");' }
        ], correctAnswer: 0
    },
    {
        id: 45, title: "السؤال 45", text: "حدد البرنامج الذي يطبع Alert: Over budget", difficulty: "hard", targetOutput: "Alert: Over budget",
        options: [
            { code: 'let budget=1000;\nlet cost=1200;\nif(cost>budget){console.log("Alert: Over budget");}' },
            { code: 'let budget=1000;\nconsole.log("Alert: Over budget");' },
            { code: 'if(cost>budget){console.log("Alert: Over budget");}' },
            { code: 'let cost=1200;\nconsole.log("Alert: Over budget");' }
        ], correctAnswer: 0
    },
    {
        id: 46, title: "السؤال 46", text: "حدد البرنامج الذي يطبع Ticket sold out", difficulty: "hard", targetOutput: "Ticket sold out",
        options: [
            { code: 'let tickets=0;\nif(tickets<=0){console.log("Ticket sold out");}' },
            { code: 'let tickets=10;\nif(tickets<=0){console.log("Ticket sold out");}' },
            { code: 'console.log("Ticket sold out");' },
            { code: 'let tickets==0;console.log("Ticket sold out");' }
        ], correctAnswer: 0
    },
    {
        id: 47, title: "السؤال 47", text: "حدد البرنامج الذي يطبع Sale ended", difficulty: "hard", targetOutput: "Sale ended",
        options: [
            { code: 'let sale=false;\nif(!sale){console.log("Sale ended");}' },
            { code: 'let sale=true;\nif(!sale){console.log("Sale ended");}' },
            { code: 'console.log("Sale ended");' },
            { code: 'let sale=false;console.log("Sale ended");' }
        ], correctAnswer: 0
    },
    {
        id: 48, title: "السؤال 48", text: "حدد البرنامج الذي يطبع Warning: Low stock", difficulty: "hard", targetOutput: "Warning: Low stock",
        options: [
            { code: 'let stock=3;\nif(stock<5){console.log("Warning: Low stock");}' },
            { code: 'let stock=10;\nif(stock<5){console.log("Warning: Low stock");}' },
            { code: 'console.log("Warning: Low stock");' },
            { code: 'let stock==3;console.log("Warning: Low stock");' }
        ], correctAnswer: 0
    },
    {
        id: 49, title: "السؤال 49", text: "حدد البرنامج الذي يطبع Booking confirmed", difficulty: "hard", targetOutput: "Booking confirmed",
        options: [
            { code: 'let seats=5;\nif(seats>0){console.log("Booking confirmed");}' },
            { code: 'let seats=0;\nif(seats>0){console.log("Booking confirmed");}' },
            { code: 'console.log("Booking confirmed");' },
            { code: 'let seats==5;console.log("Booking confirmed");' }
        ], correctAnswer: 0
    },
    {
        id: 50, title: "السؤال 50", text: "حدد البرنامج الذي يطبع Order ready", difficulty: "hard", targetOutput: "Order ready",
        options: [
            { code: 'let ready=true;\nif(ready){console.log("Order ready");}' },
            { code: 'let ready=false;\nif(ready){console.log("Order ready");}' },
            { code: 'console.log("Order ready");' },
            { code: 'let ready==true;console.log("Order ready");' }
        ], correctAnswer: 0
    },
    {
        id: 51, title: "السؤال 51", text: "حدد البرنامج الذي يطبع Access granted", difficulty: "hard", targetOutput: "Access granted",
        options: [
            { code: 'let level=5;\nif(level>=5){console.log("Access granted");}' },
            { code: 'let level=3;\nif(level>=5){console.log("Access granted");}' },
            { code: 'console.log("Access granted");' },
            { code: 'let level==5;console.log("Access granted");' }
        ], correctAnswer: 0
    },
    {
        id: 52, title: "السؤال 52", text: "حدد البرنامج الذي يطبع Login successful", difficulty: "hard", targetOutput: "Login successful",
        options: [
            { code: 'let passwordCorrect=true;\nif(passwordCorrect){console.log("Login successful");}' },
            { code: 'let passwordCorrect=false;\nif(passwordCorrect){console.log("Login successful");}' },
            { code: 'console.log("Login successful");' },
            { code: 'let passwordCorrect==true;console.log("Login successful");' }
        ], correctAnswer: 0
    },
    {
        id: 53, title: "السؤال 53", text: "حدد البرنامج الذي يطبع Payment processed", difficulty: "hard", targetOutput: "Payment processed",
        options: [
            { code: 'let paid=true;\nif(paid){console.log("Payment processed");}' },
            { code: 'let paid=false;\nif(paid){console.log("Payment processed");}' },
            { code: 'console.log("Payment processed");' },
            { code: 'let paid==true;console.log("Payment processed");' }
        ], correctAnswer: 0
    },
    {
        id: 54, title: "السؤال 54", text: "حدد البرنامج الذي يطبع Status: Active", difficulty: "hard", targetOutput: "Status: Active",
        options: [
            { code: 'let status = "active";\nif(status == "active"){console.log("Status: Active");}' },
            { code: 'let status = "inactive";\nif(status == "active"){console.log("Status: Active");}' },
            { code: 'console.log("Status: Inactive");' },
            { code: 'let status = "active";\nif(status = "inactive"){console.log("Status: Active");}' }
        ], correctAnswer: 0
    },
    {
        id: 55, title: "السؤال 55", text: "حدد البرنامج الذي يطبع Grade: B", difficulty: "hard", targetOutput: "Grade: B",
        options: [
            { code: 'let score = 85;\nif(score >= 90){console.log("A");}else if(score >= 80){console.log("Grade: B");}' },
            { code: 'let score = 75;\nif(score >= 80){console.log("Grade: B");}' },
            { code: 'let score = 85;\nif(score >= 90){console.log("Grade: B");}' },
            { code: 'console.log("Grade: C");' }
        ], correctAnswer: 0
    },
    {
        id: 56, title: "السؤال 56", text: "حدد البرنامج الذي يطبع Bonus: 100", difficulty: "hard", targetOutput: "Bonus: 100",
        options: [
            { code: 'let sales = 1000;\nif(sales >= 1000){console.log("Bonus: 100");}' },
            { code: 'let sales = 500;\nif(sales >= 1000){console.log("Bonus: 100");}' },
            { code: 'let sales = 1000;\nif(sales > 1000){console.log("Bonus: 100");}' },
            { code: 'console.log("No Bonus");' }
        ], correctAnswer: 0
    },
    {
        id: 57, title: "السؤال 57", text: "حدد البرنامج الذي يطبع Valid Age", difficulty: "hard", targetOutput: "Valid Age",
        options: [
            { code: 'let age = 18;\nif(age >= 18 && age <= 60){console.log("Valid Age");}' },
            { code: 'let age = 10;\nif(age >= 18 && age <= 60){console.log("Valid Age");}' },
            { code: 'let age = 70;\nif(age >= 18 && age <= 60){console.log("Valid Age");}' },
            { code: 'console.log("Invalid Age");' }
        ], correctAnswer: 0
    },
    {
        id: 58, title: "السؤال 58", text: "حدد البرنامج الذي يطبع Account Locked", difficulty: "hard", targetOutput: "Account Locked",
        options: [
            { code: 'let attempts = 3;\nif(attempts >= 3){console.log("Account Locked");}' },
            { code: 'let attempts = 1;\nif(attempts >= 3){console.log("Account Locked");}' },
            { code: 'console.log("Account Unlocked");' },
            { code: 'let attempts = 3;\nif(attempts < 3){console.log("Account Locked");}' }
        ], correctAnswer: 0
    },
    {
        id: 59, title: "السؤال 59", text: "حدد البرنامج الذي يطبع System Go", difficulty: "hard", targetOutput: "System Go",
        options: [
            { code: 'let check = true;\nif(check){console.log("System Go");}else{console.log("Stop");}' },
            { code: 'let check = false;\nif(check){console.log("System Go");}' },
            { code: 'let check = true;\nif(!check){console.log("System Go");}' },
            { code: 'console.log("System Halt");' }
        ], correctAnswer: 0
    },
    {
        id: 60, title: "السؤال 60", text: "حدد البرنامج الذي يطبع New High Score", difficulty: "hard", targetOutput: "New High Score",
        options: [
            { code: 'let score = 500;\nlet best = 400;\nif(score > best){console.log("New High Score");}' },
            { code: 'let score = 300;\nlet best = 400;\nif(score > best){console.log("New High Score");}' },
            { code: 'console.log("Try Again");' },
            { code: 'let score = 400;\nlet best = 400;\nif(score > best){console.log("New High Score");}' }
        ], correctAnswer: 0
    }

];
