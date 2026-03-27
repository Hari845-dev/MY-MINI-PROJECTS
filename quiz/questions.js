const questions = [
    {
        question: "What is the capital of France?",
        options: ["London", "Paris", "Berlin", "Madrid"],
        correct: 1,
        timer: 8
    },
    {
        question: "2 + 2 × 2 = ?",
        options: ["6", "8", "4", "12"],
        correct: 0
    },
    {
        question: "What is the chemical symbol for gold?",
        options: ["Ag", "Fe", "Au", "Hg"],
        correct: 2
    },
    {
        question: "Who painted the Mona Lisa?",
        options: ["Van Gogh", "Picasso", "Da Vinci", "Rembrandt"],
        correct: 2
    },
    {
        question: "HTML stands for?",
        options: ["Hyperlinks Text Markup Language", "Home Tool Markup Language", "Hyper Text Markup Language", "Hyper Transfer Markup Language"],
        correct: 2
    },
    {
        question: "First man on the moon?",
        options: ["Neil Armstrong", "Buzz Aldrin", "Yuri Gagarin", "Alan Shepard"],
        correct: 0
    },
    {
        question: "Capital of Japan?",
        options: ["Kyoto", "Osaka", "Tokyo", "Hiroshima"],
        correct: 2
    },
    {
        question: "Number of continents?",
        options: ["5", "6", "7", "8"],
        correct: 2
    },
    {
        question: "Ph scale of pure water?",
        options: ["5", "7", "9", "11"],
        correct: 1
    },
    {
        question: "Largest mammal?",
        options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
        correct: 1
    },
    {
        question: "In which year did WWII end?",
        options: ["1939", "1941", "1945", "1950"],
        correct: 2
    },
    {
        question: "JavaScript was created in?",
        options: ["1990", "1995", "2000", "2005"],
        correct: 1
    },
    {
    question: "Which planet is known as the Red Planet?",
    options: ["Earth", "Mars", "Jupiter", "Saturn"],
    correct: 1,
    timer: 8
},
{
    question: "Who developed the theory of relativity?",
    options: ["Isaac Newton", "Albert Einstein", "Galileo Galilei", "Nikola Tesla"],
    correct: 1,
    timer: 8
},
{
    question: "Which programming language is mainly used for web page structure?",
    options: ["Python", "HTML", "Java", "C++"],
    correct: 1,
    timer: 8
},
{
    question: "What is the largest ocean on Earth?",
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    correct: 2,
    timer: 8
},
{
    question: "Who wrote 'Romeo and Juliet'?",
    options: ["William Shakespeare", "Charles Dickens", "Jane Austen", "Leo Tolstoy"],
    correct: 0,
    timer: 8
},
{
    question: "What is the square root of 64?",
    options: ["6", "7", "8", "9"],
    correct: 2,
    timer: 8
},
{
    question: "Which gas do plants absorb from the atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    correct: 2,
    timer: 8
},
{
    question: "Which country hosted the 2016 Summer Olympics?",
    options: ["China", "Brazil", "UK", "Japan"],
    correct: 1,
    timer: 8
},
{
    question: "Who is known as the father of computers?",
    options: ["Alan Turing", "Charles Babbage", "Bill Gates", "Steve Jobs"],
    correct: 1,
    timer: 8
},
{
    question: "Which continent is the Sahara Desert located in?",
    options: ["Asia", "Africa", "Australia", "South America"],
    correct: 1,
    timer: 8
},
{
    question: "Which element has the chemical symbol 'O'?",
    options: ["Gold", "Oxygen", "Osmium", "Zinc"],
    correct: 1,
    timer: 8
},
{
    question: "What is the largest mammal in the world?",
    options: ["Elephant", "Blue Whale", "Giraffe", "Shark"],
    correct: 1,
    timer: 8
},
{
    question: "Which company created the Windows operating system?",
    options: ["Apple", "Microsoft", "Google", "IBM"],
    correct: 1,
    timer: 8
},
{
    question: "Who was the first President of the United States?",
    options: ["Abraham Lincoln", "George Washington", "Thomas Jefferson", "John Adams"],
    correct: 1,
    timer: 8
},
{
    question: "Which sport uses the term 'Love' for a score of zero?",
    options: ["Cricket", "Tennis", "Football", "Basketball"],
    correct: 1,
    timer: 8
},
{
    question: "What is the chemical formula of water?",
    options: ["CO2", "H2O", "O2", "NaCl"],
    correct: 1,
    timer: 8
},
{
    question: "Which planet is the largest in our solar system?",
    options: ["Saturn", "Earth", "Jupiter", "Neptune"],
    correct: 2,
    timer: 8
},
{
    question: "Who painted the Mona Lisa?",
    options: ["Vincent Van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
    correct: 2,
    timer: 8
},
{
    question: "What is the fastest land animal?",
    options: ["Lion", "Tiger", "Cheetah", "Leopard"],
    correct: 2,
    timer: 8
},
{
    question: "Which programming language is commonly used for data analysis?",
    options: ["Python", "HTML", "CSS", "Swift"],
    correct: 0,
    timer: 8
},
{
    question: "What is the capital of Japan?",
    options: ["Seoul", "Tokyo", "Beijing", "Bangkok"],
    correct: 1,
    timer: 8
},
{
    question: "Which organ pumps blood throughout the human body?",
    options: ["Liver", "Brain", "Heart", "Kidney"],
    correct: 2,
    timer: 8
},
{
    question: "Which is the smallest prime number?",
    options: ["0", "1", "2", "3"],
    correct: 2,
    timer: 8
},
{
    question: "Which planet is closest to the Sun?",
    options: ["Mercury", "Venus", "Earth", "Mars"],
    correct: 0,
    timer: 8
},
{
    question: "Which device is used to measure temperature?",
    options: ["Barometer", "Thermometer", "Hygrometer", "Altimeter"],
    correct: 1,
    timer: 8
},
{
    question: "Which planet has the most moons in the solar system?",
    options: ["Jupiter", "Saturn", "Mars", "Neptune"],
    correct: 1,
    timer: 8
},
{
    question: "Which country built the Great Wall?",
    options: ["Japan", "China", "Mongolia", "Korea"],
    correct: 1,
    timer: 8
},
{
    question: "What is the boiling point of water at sea level?",
    options: ["90°C", "100°C", "110°C", "120°C"],
    correct: 1,
    timer: 8
},
{
    question: "Which organ is responsible for breathing in humans?",
    options: ["Heart", "Lungs", "Kidney", "Liver"],
    correct: 1,
    timer: 8
},
{
    question: "Which programming language was created by James Gosling?",
    options: ["Python", "Java", "C#", "Ruby"],
    correct: 1,
    timer: 8
},
{
    question: "Which country invented pizza?",
    options: ["France", "Italy", "Spain", "Greece"],
    correct: 1,
    timer: 8
},
{
    question: "Which gas is most abundant in Earth's atmosphere?",
    options: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
    correct: 1,
    timer: 8
},
{
    question: "Which is the smallest planet in the solar system?",
    options: ["Mercury", "Mars", "Venus", "Pluto"],
    correct: 0,
    timer: 8
},
{
    question: "Who discovered penicillin?",
    options: ["Louis Pasteur", "Alexander Fleming", "Marie Curie", "Robert Koch"],
    correct: 1,
    timer: 8
},
{
    question: "Which data structure uses FIFO principle?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    correct: 1,
    timer: 8
},
{
    question: "Which is the hardest natural substance on Earth?",
    options: ["Gold", "Iron", "Diamond", "Quartz"],
    correct: 2,
    timer: 8
},
{
    question: "What is the capital of Canada?",
    options: ["Toronto", "Ottawa", "Vancouver", "Montreal"],
    correct: 1,
    timer: 8
},
{
    question: "Which instrument measures earthquakes?",
    options: ["Thermometer", "Seismograph", "Barometer", "Anemometer"],
    correct: 1,
    timer: 8
},
{
    question: "Which language is primarily used for iOS app development?",
    options: ["Swift", "Kotlin", "Java", "C#"],
    correct: 0,
    timer: 8
},
{
    question: "Which country gifted the Statue of Liberty to the USA?",
    options: ["France", "Germany", "Italy", "Spain"],
    correct: 0,
    timer: 8
},
{
    question: "Which layer of Earth is the outermost?",
    options: ["Core", "Mantle", "Crust", "Lithosphere"],
    correct: 2,
    timer: 8
},
{
    question: "Which company created the iPhone?",
    options: ["Samsung", "Google", "Apple", "Nokia"],
    correct: 2,
    timer: 8
},
{
    question: "What is the speed of light in vacuum (approx)?",
    options: ["3×10^8 m/s", "3×10^6 m/s", "3×10^5 m/s", "3×10^3 m/s"],
    correct: 0,
    timer: 8
},
{
    question: "Which country won the FIFA World Cup in 2018?",
    options: ["Germany", "Brazil", "France", "Argentina"],
    correct: 2,
    timer: 8
},
{
    question: "Which HTML tag is used to insert an image?",
    options: ["<img>", "<image>", "<picture>", "<src>"],
    correct: 0,
    timer: 8
},
{
    question: "Which vitamin is produced when skin is exposed to sunlight?",
    options: ["Vitamin A", "Vitamin B12", "Vitamin C", "Vitamin D"],
    correct: 3,
    timer: 8
},
{
    question: "Which is the largest desert in the world?",
    options: ["Sahara", "Gobi", "Antarctic Desert", "Arabian Desert"],
    correct: 2,
    timer: 8
},
{
    question: "Which database language is used to query databases?",
    options: ["SQL", "HTML", "CSS", "JSON"],
    correct: 0,
    timer: 8
},
{
    question: "Which country is famous for the Eiffel Tower?",
    options: ["Germany", "France", "Italy", "Belgium"],
    correct: 1,
    timer: 8
},
{
    question: "Which planet has the Great Red Spot?",
    options: ["Mars", "Saturn", "Jupiter", "Uranus"],
    correct: 2,
    timer: 8
},
{
    question: "Which planet is known for its prominent ring system?",
    options: ["Jupiter", "Saturn", "Uranus", "Neptune"],
    correct: 1,
    timer: 8
},
{
    question: "Who invented the World Wide Web?",
    options: ["Tim Berners-Lee", "Bill Gates", "Steve Jobs", "Linus Torvalds"],
    correct: 0,
    timer: 8
},
{
    question: "Which country is home to the Taj Mahal?",
    options: ["India", "Pakistan", "Nepal", "Bangladesh"],
    correct: 0,
    timer: 8
},
{
    question: "What is the largest internal organ in the human body?",
    options: ["Heart", "Liver", "Lungs", "Kidney"],
    correct: 1,
    timer: 8
},
{
    question: "Which number is a prime number?",
    options: ["9", "15", "17", "21"],
    correct: 2,
    timer: 8
},
{
    question: "Which country uses the Yen as its currency?",
    options: ["China", "Japan", "South Korea", "Thailand"],
    correct: 1,
    timer: 8
},
{
    question: "Which scientist discovered radioactivity?",
    options: ["Marie Curie", "Henri Becquerel", "Niels Bohr", "Max Planck"],
    correct: 1,
    timer: 8
},
{
    question: "Which device converts digital signals to analog signals for internet access?",
    options: ["Router", "Switch", "Modem", "Repeater"],
    correct: 2,
    timer: 8
},
{
    question: "Which element has atomic number 1?",
    options: ["Hydrogen", "Helium", "Oxygen", "Carbon"],
    correct: 0,
    timer: 8
},
{
    question: "Which country is known as the Land of a Thousand Lakes?",
    options: ["Canada", "Finland", "Sweden", "Norway"],
    correct: 1,
    timer: 8
},
{
    question: "Which programming paradigm does Java primarily follow?",
    options: ["Procedural", "Object-Oriented", "Functional", "Logic"],
    correct: 1,
    timer: 8
},
{
    question: "Which animal is known as the King of the Jungle?",
    options: ["Tiger", "Lion", "Leopard", "Elephant"],
    correct: 1,
    timer: 8
},
{
    question: "Which city hosted the 2020 Summer Olympics (held in 2021)?",
    options: ["Beijing", "Tokyo", "Paris", "London"],
    correct: 1,
    timer: 8
},
{
    question: "Which blood cells help fight infections?",
    options: ["Red blood cells", "White blood cells", "Platelets", "Plasma"],
    correct: 1,
    timer: 8
},
{
    question: "Which protocol is used to transfer web pages on the internet?",
    options: ["FTP", "SMTP", "HTTP", "TCP"],
    correct: 2,
    timer: 8
},
{
    question: "Which is the largest island in the world?",
    options: ["Greenland", "Australia", "Madagascar", "Borneo"],
    correct: 0,
    timer: 8
},
{
    question: "Which scientist developed the laws of planetary motion?",
    options: ["Kepler", "Newton", "Einstein", "Galileo"],
    correct: 0,
    timer: 8
},
{
    question: "Which programming language was created by Guido van Rossum?",
    options: ["Python", "Java", "C++", "Ruby"],
    correct: 0,
    timer: 8
},
{
    question: "Which vitamin is essential for blood clotting?",
    options: ["Vitamin A", "Vitamin B", "Vitamin K", "Vitamin D"],
    correct: 2,
    timer: 8
},
{
    question: "Which planet rotates on its side?",
    options: ["Venus", "Uranus", "Mars", "Mercury"],
    correct: 1,
    timer: 8
},
{
    question: "Which is the tallest building in the world (as of 2024)?",
    options: ["Shanghai Tower", "Burj Khalifa", "Abraj Al-Bait Clock Tower", "One World Trade Center"],
    correct: 1,
    timer: 8
},
{
    question: "Which gas is used in balloons to make them float?",
    options: ["Oxygen", "Helium", "Nitrogen", "Carbon Dioxide"],
    correct: 1,
    timer: 8
},
{
    question: "Which company developed the Java programming language?",
    options: ["Sun Microsystems", "Microsoft", "IBM", "Oracle"],
    correct: 0,
    timer: 8
},
{
    question: "Which country has the largest land area?",
    options: ["USA", "China", "Russia", "Canada"],
    correct: 2,
    timer: 8
},
{
    question: "Which instrument measures atmospheric pressure?",
    options: ["Barometer", "Thermometer", "Hygrometer", "Altimeter"],
    correct: 0,
    timer: 8
},
{
    question: "Which is the smallest unit of life?",
    options: ["Tissue", "Organ", "Cell", "Molecule"],
    correct: 2,
    timer: 8
},
{
    question: "Which planet has the longest day?",
    options: ["Mercury", "Venus", "Mars", "Jupiter"],
    correct: 1,
    timer: 8
},
{
    question: "Which computer component performs calculations?",
    options: ["RAM", "CPU", "Hard Drive", "GPU"],
    correct: 1,
    timer: 8
},
{
    question: "Which river flows through Egypt?",
    options: ["Amazon", "Nile", "Danube", "Yangtze"],
    correct: 1,
    timer: 8
},
{
    question: "Which scientist is known for the uncertainty principle?",
    options: ["Heisenberg", "Bohr", "Einstein", "Dirac"],
    correct: 0,
    timer: 8
},
{
    question: "Which protocol is used to send emails?",
    options: ["SMTP", "HTTP", "FTP", "SSH"],
    correct: 0,
    timer: 8
},
{
    question: "Which continent has the most countries?",
    options: ["Asia", "Europe", "Africa", "South America"],
    correct: 2,
    timer: 8
},
{
    question: "Which gas is necessary for human respiration?",
    options: ["Carbon Dioxide", "Oxygen", "Hydrogen", "Nitrogen"],
    correct: 1,
    timer: 8
},
{
    question: "Which programming language is known for its use in statistical analysis?",
    options: ["R", "C", "Go", "Rust"],
    correct: 0,
    timer: 8
},
{
    question: "Which country hosted the FIFA World Cup in 2014?",
    options: ["Germany", "Brazil", "South Africa", "Russia"],
    correct: 1,
    timer: 8
},
{
    question: "Which structure in a cell contains genetic material?",
    options: ["Nucleus", "Mitochondria", "Ribosome", "Golgi apparatus"],
    correct: 0,
    timer: 8
},
{
    question: "Which is the largest bird in the world?",
    options: ["Ostrich", "Eagle", "Penguin", "Albatross"],
    correct: 0,
    timer: 8
},
{
    question: "Which planet is known as the Morning Star?",
    options: ["Venus", "Mars", "Mercury", "Jupiter"],
    correct: 0,
    timer: 8
},
{
    question: "Which technology is used for decentralized digital currency?",
    options: ["Blockchain", "Cloud Computing", "Edge Computing", "IoT"],
    correct: 0,
    timer: 8
},
{
    question: "Which ocean lies between Africa and Australia?",
    options: ["Atlantic Ocean", "Indian Ocean", "Pacific Ocean", "Arctic Ocean"],
    correct: 1,
    timer: 8
},
{
    question: "Hex code for white?",
    options: ["#000000", "#FFFFFF", "#888888", "#FF0000"],
    correct: 1,
    timer: 7
    }];

// LocalStorage validation
if(typeof localStorage === 'undefined') {
    alert('Your browser does not support localStorage. Leaderboard will not save!');
}