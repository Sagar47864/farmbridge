import React, { useEffect, useRef, useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';



const IMAGES = [
  'https://imgs.search.brave.com/byF8lLX8MK7nQAwfrOMCvhGSBXSk49SJ5lj2QaDd4U4/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90My5m/dGNkbi5uZXQvanBn/LzEzLzM4LzUxLzEy/LzM2MF9GXzEzMzg1/MTEyMjBfbUVvRmxU/TVJPbzVjUG10bVNs/MGNHUjJ6dUU0eWFK/RnUuanBn',
  'https://imgs.search.brave.com/rBbU82xBWkrDpYtDvHESjuzKz5eOFSiT1H3WMnTtf1U/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5pc3RvY2twaG90/by5jb20vaWQvMTA4/MzEzMTU3L3Bob3Rv/L2luZGlhLWZhcm1p/bmcuanBnP3M9NjEy/eDYxMiZ3PTAmaz0y/MCZjPWVJaDVxTHEz/Zm1VSUtmVlZ6ZzFH/Ty1hVTJjVFhDSF82/eWpmMTZ6TVBFSzg9',
  'https://imgs.search.brave.com/4CGkW2DDtKJd7M2TqhFvzoiokMnOZKbbjYH8KNEl4hg/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly90NC5m/dGNkbi5uZXQvanBn/LzA5LzE5Lzc2LzMz/LzM2MF9GXzkxOTc2/MzM5NF9ibTNBbzJp/VUpaNVNhaEk5RHZY/dnBoQXJnY1l2S0Yw/Ti5qcGc',
  'https://imgs.search.brave.com/g5gaAhAAki_v-Ap4xMU_YXpAeFvc4LyctyD1Gq258KQ/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9tZWRp/YS5nZXR0eWltYWdl/cy5jb20vaWQvMTMx/NDQ3Mzc1Mi9waG90/by9mYXJtZXItY2Fy/cnlpbmctYnVuY2gt/b2Ytd2hlYXQtY3Jv/cC1vbi1hZ3JpY3Vs/dHVyZS1maWVsZC5q/cGc_cz02MTJ4NjEy/Jnc9MCZrPTIwJmM9/bmw0YXBDT1I0eGVu/Ty1pVDZVRmQ3UE9P/SEJzWF9WV24yOTZL/YUZPTXVFaz0'
];

const translations = {
  en: {
    homeTitle: "FarmBridge — Your Crop, Our Support",
    homeDesc: "Weather, market rates, schemes & AI advice in one place.",
    docs: "Essential Documents",
    ai: "AI Advice (Hindi)",
    market: "Market Rates",
    weather: "Weather & Crops",
    schemes: "Govt Schemes",
    docsDesc: "Guides for seeds, fertilizer, insurance & subsidy.",
    aiDesc: "Ask farming questions in Hindi — prices, diseases, tips.",
    marketDesc: "View latest mandi prices and trends."
  },
  hi: {
    homeTitle: "FarmBridge — आपकी फसल, हमारा साथ",
    homeDesc: "Weather, market rates, schemes और AI सलाह एक ही जगह।",
    docs: "ज़रूरी दस्तावेज़",
    ai: "AI सलाह (हिन्दी)",
    market: "बाज़ार दरें",
    weather: "मौसम और फसलें",
    schemes: "सरकारी योजनाएँ",
    docsDesc: "बीज, उर्वरक, बीमा और सब्सिडी से जुड़ी जानकारी।",
    aiDesc: "अपनी खेती के प्रश्न हिंदी में पूछें — बाजार दर, रोग पहचान, युक्तियाँ।",
    marketDesc: "ताज़ा मंडी भाव और ट्रेंड देखें।"
  }
};

function Topbar({ lang, setLang }) {
  const t = translations[lang];
  return (
    <header className="topbar">
      <div className="tb-inner">
        <div className="logo-wrap">
          <div className="logo-badge">FB</div>
          <div>
            <div className="brand">FarmBridge</div>
            <div className="tag">Empowering Indian farmers</div>
          </div>
        </div>
        <nav className="nav">
          <Link to="/">{t.homeTitle}</Link>
          <Link to="/docs">{t.docs}</Link>
          <Link to="/ai">{t.ai}</Link>
          <Link to="/market">{t.market}</Link>
          <Link to="/weather">{t.weather}</Link>
          <Link to="/schemes">{t.schemes}</Link>
        </nav>
        <select value={lang} onChange={(e) => setLang(e.target.value)}>
          <option value="en">English</option>
          <option value="hi">हिन्दी</option>
        </select>
      </div>
    </header>
  );
}

function Slider({ lang }) {
  const [idx, setIdx] = useState(0);
  const timer = useRef(null);
  const t = translations[lang];

  useEffect(() => {
    timer.current = setInterval(() => setIdx(i => (i + 1) % IMAGES.length), 4500);
    return () => clearInterval(timer.current);
  }, []);

  return (
    <div className="slider">
      {IMAGES.map((src, i) => (
        <img key={i} src={src} alt={`Slide ${i + 1}`} className={i === idx ? 'slide active' : 'slide'} />
      ))}
      <div className="slider-caption">
        <h2>{t.homeTitle}</h2>
        <p>{t.homeDesc}</p>
      </div>
      <div className="dots">
        {IMAGES.map((_, i) => (
          <button key={i} className={`dot ${i === idx ? 'dot-active' : ''}`} onClick={() => setIdx(i)} aria-label={`slide ${i+1}`} />
        ))}
      </div>
    </div>
  );
}

function Card({ title, desc, to }) {
  return (
    <Link className="card" to={to}>
      <h3>{title}</h3>
      <p>{desc}</p>
    </Link>
  );
}

function Home({ lang }) {
  const t = translations[lang];
  return (
    <main className="main">
      <Slider lang={lang} />
      <section className="cards">
        <Card title={t.docs} desc={t.docsDesc} to="/docs" />
        <Card title={t.ai} desc={t.aiDesc} to="/ai" />
        <Card title={t.market} desc={t.marketDesc} to="/market" />
      </section>
    </main>
  );
}

function Docs({ lang }) {
  const t = translations[lang];
  return (
    <div className="page">
      <h2>{t.docs}</h2>
      <p>{t.docsDesc}</p>
    </div>
  );
}

function AIChat({ lang }) {
  const t = translations[lang];
  return (
    <div className="page ai-chat">
      <h2>{t.ai}</h2>
      <p>{t.aiDesc}</p>
      <div className="iframe-container" style={{ width: "100%", height: "100%", minHeight: "700px" , backgroundColor: "lightgreen"}}>
        <iframe
          src="https://www.chatbase.co/chatbot-iframe/va7JJHg-ZM6HihOUZq-j0"
          width="100%"
          style={{ height: "100%", minHeight: "700px", border: "none" , backgroundColor: "lightgreen"}}
          frameBorder="0"
          title="AI Chatbot"
        ></iframe>
      </div>
    </div>
  );
}


  


function Market({ lang }) {
  const t = translations[lang];

  // Example data (can be fetched from API later)
  const marketRates = [
    { crop: "Wheat", hindi: "गेहूँ", price: "₹2200 / Quintal", change: "+2%", state: "Punjab" },
    { crop: "Rice", hindi: "चावल", price: "₹2500 / Quintal", change: "-1%", state: "Haryana" },
    { crop: "Cotton", hindi: "कपास", price: "₹5800 / Quintal", change: "+3%", state: "Maharashtra" },
    { crop: "Maize", hindi: "मक्का", price: "₹1900 / Quintal", change: "+1.5%", state: "Karnataka" },
    { crop: "Sugarcane", hindi: "गन्ना", price: "₹320 / Quintal", change: "+0.5%", state: "Uttar Pradesh" },
    { crop: "Barley", hindi: "जौ", price: "₹2100 / Quintal", change: "-0.8%", state: "Rajasthan" },
    { crop: "Soybean", hindi: "सोयाबीन", price: "₹4000 / Quintal", change: "+2.2%", state: "Madhya Pradesh" },
    { crop: "Potato", hindi: "आलू", price: "₹800 / Quintal", change: "-1.2%", state: "West Bengal" },
    { crop: "Tomato", hindi: "टमाटर", price: "₹1200 / Quintal", change: "+4%", state: "Tamil Nadu" },
    { crop: "Onion", hindi: "प्याज", price: "₹1500 / Quintal", change: "-0.5%", state: "Gujarat" },
    { crop: "Groundnut", hindi: "मूंगफली", price: "₹4500 / Quintal", change: "+1.8%", state: "Andhra Pradesh" },
    { crop: "Lentil", hindi: "मसूर", price: "₹5000 / Quintal", change: "+2.5%", state: "Bihar" },
    { crop: "Millet", hindi: "बाजरा", price: "₹2300 / Quintal", change: "-1%", state: "Jharkhand" },
    { crop: "Sugarcane", hindi: "गन्ना", price: "₹330 / Quintal", change: "+0.7%", state: "Tamil Nadu" },
    { crop: "Wheat", hindi: "गेहूँ", price: "₹2250 / Quintal", change: "+1.5%", state: "Uttar Pradesh" },
    { crop: "Rice", hindi: "चावल", price: "₹2550 / Quintal", change: "-0.5%", state: "West Bengal" },
    { crop: "Cotton", hindi: "कपास", price: "₹5900 / Quintal", change: "+2.8%", state: "Telangana" },
    { crop: "Maize", hindi: "मक्का", price: "₹1950 / Quintal", change: "+1.2%", state: "Andhra Pradesh" },
    { crop: "Barley", hindi: "जौ", price: "₹2150 / Quintal", change: "-0.6%", state: "Himachal Pradesh" },
    { crop: "Soybean", hindi: "सोयाबीन", price: "₹4100 / Quintal", change: "+2.0%", state: "Chhattisgarh" },
    { crop: "Potato", hindi: "आलू", price: "₹820 / Quintal", change: "-1.0%", state: "Punjab" },
    { crop: "Tomato", hindi: "टमाटर", price: "₹1250 / Quintal", change: "+3.5%", state: "Karnataka" },
    { crop: "Onion", hindi: "प्याज", price: "₹1520 / Quintal", change: "-0.3%", state: "Maharashtra" },
    { crop: "Groundnut", hindi: "मूंगफली", price: "₹4600 / Quintal", change: "+1.5%", state: "Gujarat" },
    { crop: "Lentil", hindi: "मसूर", price: "₹5100 / Quintal", change: "+2.3%", state: "Uttar Pradesh" },
    { crop: "Millet", hindi: "बाजरा", price: "₹2350 / Quintal", change: "-0.8%", state: "Rajasthan" },
    
  ];

  const [query, setQuery] = useState("");

  // Trending Crops (based on price increase)
  const trending = marketRates.filter(item => item.change.startsWith("+")).slice(0, 2);

  // Filtered Crops by Search (supports Hindi & English)
  const filteredRates = marketRates.filter(
    item =>
      item.crop.toLowerCase().includes(query.toLowerCase()) ||
      item.hindi.includes(query)
  );

  return (
    <div className="page">
      <h2 className="market-title">{t.market}</h2>
      <p className="market-desc">{t.marketDesc}</p>

      {/* Search Bar */}
      <div className="search-bar">
        <input
          type="text"
          placeholder={lang === "hi" ? "फसल का नाम खोजें..." : "Search crop name..."}
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
      </div>

      {/* Trending Crops */}
      <h3 className="section-title">🔥 Trending Crops</h3>
      <div className="trending-container">
        {trending.map((item, idx) => (
          <div key={idx} className="trending-card">
            <h4>{item.crop} ({item.hindi})</h4>
            <p>Price: {item.price}</p>
            <p>State: {item.state}</p>
            <span className={`change ${item.change.startsWith("-") ? "down" : "up"}`}>
              {item.change}
            </span>
          </div>
        ))}
      </div>

      {/* Market Prices Table */}
      <h3 className="section-title">📈 Full Market Rates</h3>
      <div className="market-table-wrapper">
        <table className="market-table">
          <thead>
            <tr>
              <th>Crop</th>
              <th>Price</th>
              <th>Change</th>
              <th>State</th>
            </tr>
          </thead>
          <tbody>
            {filteredRates.map((item, idx) => (
              <tr key={idx}>
                <td>{item.crop} ({item.hindi})</td>
                <td>{item.price}</td>
                <td className={item.change.startsWith("-") ? "down" : "up"}>
                  {item.change}
                </td>
                <td>{item.state}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Tips for Farmers */}
      <h3 className="section-title">🌱 Farming Tips</h3>
      <ul className="tips-list">
        <li>Sell crops during peak season when demand is high.</li>
        <li>Check weather conditions before harvesting.</li>
        <li>Diversify crops to reduce risk in price fluctuations.</li>
        <li>Stay updated with government schemes for support.</li>
      </ul>
    </div>
  );
}

// Crop data with ideal weather thresholds

const CROPS = [
  { name: 'Wheat', hindi: 'गेहूँ', minTemp: 5, maxTemp: 25, minRain: 30, maxRain: 100, idealHarvestHumidity: 100 },
  { name: 'Rice', hindi: 'चावल', minTemp: 20, maxTemp: 35, minRain: 100, maxRain: 500, idealHarvestHumidity: 100 },
  { name: 'Maize', hindi: 'मक्का', minTemp: 18, maxTemp: 30, minRain: 50, maxRain: 300, idealHarvestHumidity: 65 },
  { name: 'Cotton', hindi: 'कपास', minTemp: 20, maxTemp: 35, minRain: 50, maxRain: 200, idealHarvestHumidity: 60 },
  { name: 'Sugarcane', hindi: 'गन्ना', minTemp: 20, maxTemp: 35, minRain: 75, maxRain: 400, idealHarvestHumidity: 70 },
  { name: 'Barley', hindi: 'जौ', minTemp: 0, maxTemp: 25, minRain: 30, maxRain: 100, idealHarvestHumidity: 60 },
  { name: 'Sorghum', hindi: 'ज्वार', minTemp: 20, maxTemp: 35, minRain: 40, maxRain: 200, idealHarvestHumidity: 55 },
  { name: 'Millet', hindi: 'बाजरा', minTemp: 20, maxTemp: 35, minRain: 25, maxRain: 200, idealHarvestHumidity: 50 },
  { name: 'Gram', hindi: 'चना', minTemp: 10, maxTemp: 30, minRain: 30, maxRain: 100, idealHarvestHumidity: 60 },
  { name: 'Lentil', hindi: 'मसूर', minTemp: 10, maxTemp: 28, minRain: 40, maxRain: 120, idealHarvestHumidity: 60 },
  { name: 'Pulses', hindi: 'दालें', minTemp: 15, maxTemp: 30, minRain: 40, maxRain: 150, idealHarvestHumidity: 65 },
  { name: 'Soybean', hindi: 'सोयाबीन', minTemp: 20, maxTemp: 32, minRain: 50, maxRain: 250, idealHarvestHumidity: 70 },
  { name: 'Groundnut', hindi: 'मूंगफली', minTemp: 20, maxTemp: 30, minRain: 60, maxRain: 300, idealHarvestHumidity: 70 },
  { name: 'Potato', hindi: 'आलू', minTemp: 10, maxTemp: 25, minRain: 50, maxRain: 200, idealHarvestHumidity: 80 },
  { name: 'Tomato', hindi: 'टमाटर', minTemp: 15, maxTemp: 30, minRain: 50, maxRain: 150, idealHarvestHumidity: 70 },
  { name: 'Onion', hindi: 'प्याज', minTemp: 10, maxTemp: 28, minRain: 40, maxRain: 120, idealHarvestHumidity: 65 },
  { name: 'Okra', hindi: 'भिन्डी', minTemp: 20, maxTemp: 35, minRain: 50, maxRain: 200, idealHarvestHumidity: 70 },
  { name: 'Brinjal', hindi: 'बैंगन', minTemp: 20, maxTemp: 32, minRain: 50, maxRain: 200, idealHarvestHumidity: 75 },
  { name: 'Cabbage', hindi: 'पत्ता गोभी', minTemp: 10, maxTemp: 25, minRain: 50, maxRain: 150, idealHarvestHumidity: 85 },
  { name: 'Cauliflower', hindi: 'फूलगोभी', minTemp: 10, maxTemp: 25, minRain: 50, maxRain: 150, idealHarvestHumidity: 85 },
  { name: 'Peas', hindi: 'मटर', minTemp: 10, maxTemp: 25, minRain: 60, maxRain: 200, idealHarvestHumidity: 75 },
  { name: 'Mustard', hindi: 'सरसों', minTemp: 5, maxTemp: 25, minRain: 30, maxRain: 100, idealHarvestHumidity: 60 },
  { name: 'Sunflower', hindi: 'सनफ्लावर', minTemp: 20, maxTemp: 32, minRain: 50, maxRain: 200, idealHarvestHumidity: 65 }
];


// Example translations object
const sampleTranslations = {
  en: {
    weatherTitle: "Weather & Crop Suggestion",
    enterCity: "Enter city name",
    suggestion: "Suggested Crops based on today's weather:",
    noSuggestion: "No crops match today’s weather well."
  },
  hi: {
    weatherTitle: "मौसम और फसल सुझाव",
    enterCity: "शहर का नाम दर्ज करें",
    suggestion: "आज के मौसम के अनुसार सुझावित फसलें:",
    noSuggestion: "आज के मौसम में कोई उचित फसल नहीं मिली।"
  }
};

function WeatherCrop({ lang }) {
  const t = sampleTranslations[lang];
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [suggested, setSuggested] = useState([]);
  const [error, setError] = useState("");

  const API_KEY = "6f942fb5337e646ce9bce228884815a9"; 

  const fetchWeatherAndSuggest = async () => {
    if (!city) {
      setError(lang === "hi" ? "शहर नाम आवश्यक है।" : "City name is required.");
      return;
    }
    setError("");
    try {
      const resp = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&units=metric&appid=${API_KEY}`
      );
      if (!resp.ok) throw new Error("Weather fetch failed");
      const data = await resp.json();
      // extract needed weather info
      const temp = data.main.temp; // in Celsius
      const humidity = data.main.humidity;
      const rainfall = (data.weather[0].main === "Rain") ? 10 : 0; 
      // Note: For real rainfall hours, use detailed forecast endpoints

      setWeather({ temp, humidity, rainfall, desc: data.weather[0].description });

      // Suggest crops whose thresholds match
      const matches = CROPS.filter(crop =>
        temp >= crop.minTemp &&
        temp <= crop.maxTemp &&
        humidity <= crop.idealHarvestHumidity + 10 && // allow small leeway
        // rainfall between crop.minRain- some margin
        rainfall >= crop.minRain * 0.2 && // some fraction
        rainfall <= crop.maxRain + 20
      );
      setSuggested(matches);
    } catch (err) {
      console.error(err);
      setError(lang === "hi" ? "मौसम डेटा लाने में त्रुटि।" : "Error fetching weather data.");
    }
  };

  return (
    <div className="page">
      <h2>{t.weatherTitle}</h2>
      <div className="weather-input">
        <input
          type="text"
          placeholder={t.enterCity}
          value={city}
          onChange={(e) => setCity(e.target.value)}
        />
        <button onClick={fetchWeatherAndSuggest}>
          {lang === "hi" ? "दर्ज करें" : "Submit"}
        </button>
      </div>

      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-info">
          <p>{lang === "hi" ? "तापमान" : "Temperature"}: {weather.temp}°C</p>
          <p>{lang === "hi" ? "आद्रता" : "Humidity"}: {weather.humidity}%</p>
          <p>{lang === "hi" ? "मौसम" : "Conditions"}: {weather.desc}</p>
        </div>
      )}

      {weather && (
        <div className="crop-suggestions">
          <h3>{t.suggestion}</h3>
          {suggested.length > 0 ? (
            <ul>
              {suggested.map((c, idx) => (
                <li key={idx}>{c.name} ({c.hindi})</li>
              ))}
            </ul>
          ) : (
            <p>{t.noSuggestion}</p>
          )}
        </div>
      )}
    </div>
  );
}

function Schemes({ lang }) {
  const t = translations[lang];

  // Example scheme data (can be fetched from an API later)
  const schemes = [
    {
      name: lang === "hi" ? "पीएम किसान सम्मान निधि" : "PM Kisan Samman Nidhi",
      desc: lang === "hi"
        ? "किसानों को सीधी वित्तीय सहायता प्रदान करता है।"
        : "Provides direct financial assistance to farmers.",
      link: "https://pmkisan.gov.in/",
    },
    {
      name: lang === "hi" ? "प्रधानमंत्री फसल बीमा योजना" : "Pradhan Mantri Fasal Bima Yojana",
      desc: lang === "hi"
        ? "फसलों की सुरक्षा हेतु बीमा कवरेज उपलब्ध कराता है।"
        : "Offers insurance coverage for crops to protect farmers from losses.",
      link: "https://pmfby.gov.in/",
    },
    {
      name: lang === "hi" ? "मृदा स्वास्थ्य कार्ड" : "Soil Health Card",
      desc: lang === "hi"
        ? "मिट्टी की गुणवत्ता सुधारने हेतु जानकारी प्रदान करता है।"
        : "Provides information to improve soil quality and fertility.",
      link: "https://www.india.gov.in/spotlight/soil-health-card",
    },
  ];

  return (
    <div className="page">
      <h2 className="schemes-title">{t.schemes}</h2>
      <p className="schemes-desc">
        {lang === "hi"
          ? "भारत सरकार द्वारा किसानों के लिए प्रमुख योजनाएँ।"
          : "Key government schemes for farmers in India."}
      </p>

      <div className="schemes-container">
        {schemes.map((scheme, idx) => (
          <div key={idx} className="scheme-card">
            <h3>{scheme.name}</h3>
            <p>{scheme.desc}</p>
            <a
              href={scheme.link}
              target="_blank"
              rel="noopener noreferrer"
              className="scheme-link"
            >
              {lang === "hi" ? "अधिक जानकारी" : "Learn More"}
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}


function Footer() {
  return (
    <footer className="footer">
      <div>© {new Date().getFullYear()} FarmBridge — Empowering Indian farmers</div>
    </footer>
  );
}

export default function App() {
  const [lang, setLang] = useState('hi');
  return (
    <Router>
      <Topbar lang={lang} setLang={setLang} />
      <Routes>
        <Route path="/" element={<Home lang={lang} />} />
        <Route path="/docs" element={<Docs lang={lang} />} />
        <Route path="/ai" element={<AIChat lang={lang} />} />
        <Route path="/market" element={<Market lang={lang} />} />
        <Route path="/weather" element={<WeatherCrop lang={lang} />} />
        <Route path="/schemes" element={<Schemes lang={lang} />} />
      </Routes>
      <Footer />
    </Router>
  );
}
