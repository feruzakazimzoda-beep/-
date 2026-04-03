/**
 * Professional Dashboard Engine
 * 1. Time & Greeting Logic
 * 2. Weather API Integration
 * 3. News Fetching
 * 4. Dynamic Backgrounds
 */

const API_KEY_WEATHER = 'SIZNING_OPENWEATHER_KEY'; // openweathermap.org dan bepul olish mumkin
const API_KEY_NEWS = 'SIZNING_NEWSAPI_KEY'; // newsapi.org dan olish mumkin

// 1. Soat va Salomlashish
function updateClock() {
    const now = new Date();
    const hours = now.getHours();
    const minutes = now.getMinutes().toString().padStart(2, '0');
    const seconds = now.getSeconds().toString().padStart(2, '0');
    
    document.getElementById('time').textContent = `${hours}:${minutes}:${seconds}`;
    
    // Salomlashish va Dinamik fon
    const greeting = document.getElementById('greeting');
    if (hours < 12) {
        greeting.textContent = "Xayrli tong!";
        document.body.style.backgroundImage = "url('https://source.unsplash.com/1600x900/?morning,nature')";
    } else if (hours < 18) {
        greeting.textContent = "Xayrli kun!";
        document.body.style.backgroundImage = "url('https://source.unsplash.com/1600x900/?sunlight,city')";
    } else {
        greeting.textContent = "Xayrli kech!";
        document.body.style.backgroundImage = "url('https://source.unsplash.com/1600x900/?night,stars')";
    }
}

// 2. Ob-havo (Async/Await)
async function getWeather() {
    navigator.geolocation.getCurrentPosition(async (position) => {
        const { latitude, longitude } = position.coords;
        try {
            const res = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&units=metric&appid=${API_KEY_WEATHER}`);
            const data = await res.json();
            
            document.getElementById('location').textContent = data.name;
            document.getElementById('temp').textContent = `${Math.round(data.main.temp)}°C`;
            document.getElementById('weather-desc').textContent = data.weather[0].description;
            document.getElementById('weather-icon').src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
        } catch (err) {
            console.error("Ob-havo xatosi:", err);
        }
    });
}

// 3. Iqtiboslar (Local Array + Random)
const quotes = [
    { text: "Dasturlash - bu fikrlash san'ati.", author: "Anonim" },
      { text: "Dasturlash - bu fikrlash san'ati.", author: "Anonim" },
    { text: "Xatolar - bu siz harakat qilayotganingizning isbotidir.", author: "Bill Gates" },
    { text: "Kod yozish - bu she'riyat kabi murakkab va go'zal.", author: "Grace Hopper" }
];

function setRandomQuote() {
    const random = quotes[Math.floor(Math.random() * quotes.length)];
    document.getElementById('quote').textContent = `"${random.text}"`;
    document.getElementById('author').textContent = `- ${random.author}`;
}

// 4. Yangiliklar (Fetch API)
async function getNews() {
    const newsContainer = document.getElementById('news-container');
    try {
        // Eslatma: NewsAPI localhost-da ishlaydi, host qilinganda bepul versiya cheklangan bo'lishi mumkin
        const res = await fetch(`https://newsapi.org/v2/top-headlines?category=technology&language=en&apiKey=${API_KEY_NEWS}`);
        const data = await res.json();
        
        newsContainer.innerHTML = ''; // Loaderni tozalash
        data.articles.slice(0, 5).forEach(article => {
            const div = document.createElement('div');
            div.className = 'news-item';
            div.innerHTML = `
                <strong>${article.title.substring(0, 50)}...</strong><br>
                <a href="${article.url}" target="_blank">O'qish <i class="fa-solid fa-arrow-right"></i></a>
            `;
            newsContainer.appendChild(div);
        });
    } catch (err) {
        newsContainer.innerHTML = 'Yangiliklarni yuklab bo\'lmadi.';
    }
}

// Dasturni ishga tushirish
setInterval(updateClock, 1000);
updateClock();
getWeather();
setRandomQuote();
getNews();