import React, { useState, useMemo, useEffect } from "react";
import {
  Sparkles,
  MapPin,
  Users,
  Wallet,
  Calendar,
  Car,
  Bus,
  Hotel,
  Utensils,
  Compass,
  CheckCircle2,
  AlertCircle,
  Plus,
  Check,
  ClipboardList,
  X,
  CloudSun,
  CloudRain,
  AlertTriangle,
  ShieldCheck,
  Navigation,
  Share2,
  Printer,
} from "lucide-react";
import {
  PAKISTAN_DESTINATIONS,
  ORIGIN_CITIES,
  VEHICLE_TYPES,
} from "./pakistanData";
import "./App.css";

const STARS = Array.from({ length: 42 }, (_, i) => ({
  id: i,
  top: `${(i * 19) % 90}%`,
  left: `${(i * 37) % 98}%`,
  size: `${(i % 3) + 1.5}px`,
  duration: `${4 + (i % 5)}s`,
  delay: `${(i % 4) * 0.7}s`,
}));

export default function App() {
  const [origin, setOrigin] = useState("Islamabad");
  const [selectedCityId, setSelectedCityId] = useState("hunza");
  const [startDate, setStartDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 2);
    return tomorrow.toISOString().split("T")[0];
  });
  const [persons, setPersons] = useState(4);
  const [days, setDays] = useState(4);
  const [totalBudget, setTotalBudget] = useState(80000);
  const [travelMode, setTravelMode] = useState("car"); // 'car' | 'local'
  const [vehicleId, setVehicleId] = useState("1300cc");
  const [weatherScenario, setWeatherScenario] = useState("clear"); // 'clear' | 'bad'

  const [selectedHotelName, setSelectedHotelName] = useState("");
  const [selectedFoods, setSelectedFoods] = useState([]);
  const [selectedSpots, setSelectedSpots] = useState([]);

  const city = useMemo(
    () =>
      PAKISTAN_DESTINATIONS.find((c) => c.id === selectedCityId) ||
      PAKISTAN_DESTINATIONS[0],
    [selectedCityId]
  );

  const vehicle = useMemo(
    () => VEHICLE_TYPES.find((v) => v.id === vehicleId) || VEHICLE_TYPES[1],
    [vehicleId]
  );

  useEffect(() => {
    const cheapestHotel = [...city.hotels].sort(
      (a, b) => a.perNight - b.perNight
    )[0];
    setSelectedHotelName(cheapestHotel.name);
    setSelectedFoods(city.restaurants.slice(0, 2).map((r) => r.name));
    setSelectedSpots(city.spots.slice(0, 2).map((s) => s.name));
  }, [city]);

  const toggleFood = (foodName) => {
    setSelectedFoods((prev) =>
      prev.includes(foodName)
        ? prev.filter((item) => item !== foodName)
        : [...prev, foodName]
    );
  };

  const toggleSpot = (spotName) => {
    setSelectedSpots((prev) =>
      prev.includes(spotName)
        ? prev.filter((item) => item !== spotName)
        : [...prev, spotName]
    );
  };

  const handleResetPlan = () => {
    const cheapestHotel = [...city.hotels].sort(
      (a, b) => a.perNight - b.perNight
    )[0];
    setSelectedHotelName(cheapestHotel.name);
    setSelectedFoods([]);
    setSelectedSpots([]);
  };

  // Day-by-Day Weather Forecast Generator
  const dailyForecast = useMemo(() => {
    const safeDays = Math.min(10, Math.max(1, Number(days) || 1));
    const baseDate = startDate ? new Date(startDate) : new Date();
    const month = baseDate.getMonth();

    const isWinter = month === 11 || month === 0 || month === 1;
    const isSummer = month >= 4 && month <= 7;
    const seasonOffset = isWinter ? -9 : isSummer ? +7 : 0;

    return Array.from({ length: safeDays }, (_, idx) => {
      const current = new Date(baseDate);
      current.setDate(baseDate.getDate() + idx);
      const formattedDate = current.toLocaleDateString("en-PK", {
        weekday: "short",
        day: "numeric",
        month: "short",
      });

      const tempVariation = ((idx * 3 + city.id.length) % 5) - 2;
      const estimatedTemp =
        city.weatherProfile.baseTempC + seasonOffset + tempVariation;

      const isBadMode = weatherScenario === "bad";
      const condition = isBadMode
        ? estimatedTemp <= 3
          ? "Snowfall & Fog"
          : "Heavy Rain & Clouds"
        : idx % 3 === 1
        ? "Partly Cloudy"
        : "Sunny & Clear";

      return {
        dayNum: idx + 1,
        dateStr: formattedDate,
        temp: isBadMode ? estimatedTemp - 4 : estimatedTemp,
        condition,
        isBad: isBadMode,
      };
    });
  }, [startDate, days, city, weatherScenario]);

  // Real-time PKR Calculation
  const tripPlan = useMemo(() => {
    const safePersons = Math.max(1, Number(persons) || 1);
    const safeDays = Math.max(1, Number(days) || 1);
    const safeBudget = Math.max(1000, Number(totalBudget) || 0);
    const nights = Math.max(1, safeDays - 1);
    const roomsNeeded = Math.ceil(safePersons / 3);

    const originData = ORIGIN_CITIES[origin] || ORIGIN_CITIES.Islamabad;
    const oneWayKm = Math.max(
      60,
      city.distanceFromIsbKm + originData.baseDistanceBonus
    );
    const roundTripKm = oneWayKm * 2 + safeDays * 35;

    let totalTransport = 0;
    let transportBreakdown = "";
    if (travelMode === "car") {
      const litersNeeded = roundTripKm / vehicle.avgKmPerLiter;
      const fuelCost = Math.round(litersNeeded * city.petrolPrice);
      const tollCost = Math.round(city.tollAndMiscCar * originData.multiplier);
      totalTransport = fuelCost + tollCost;
      transportBreakdown = `${vehicle.id.toUpperCase()} (~${roundTripKm} km fuel Rs ${fuelCost.toLocaleString()} + Toll Rs ${tollCost.toLocaleString()})`;
    } else {
      const busTickets =
        Math.round(city.localBusPerPerson * originData.multiplier) * safePersons;
      const localJeepShare =
        city.localJeepPerDay * Math.max(1, safeDays - 1);
      totalTransport = busTickets + localJeepShare;
      transportBreakdown = `Bus tickets + Local Hiace/Jeep split`;
    }
    const transportPerPerson = Math.round(totalTransport / safePersons);

    const chosenHotel =
      city.hotels.find((h) => h.name === selectedHotelName) || city.hotels[0];
    const totalHotelCost = chosenHotel.perNight * roomsNeeded * nights;
    const hotelPerPerson = Math.round(totalHotelCost / safePersons);

    const baseDailyFood = 700 * safeDays;
    const addedMealsCost = city.restaurants
      .filter((r) => selectedFoods.includes(r.name))
      .reduce((sum, r) => sum + r.avgMeal, 0);
    const foodPerPerson = baseDailyFood + addedMealsCost;

    const spotsTotalPerPerson = city.spots
      .filter((s) => selectedSpots.includes(s.name))
      .reduce((sum, s) => sum + s.costPerPerson, 0);

    const grandTotal =
      totalTransport +
      totalHotelCost +
      (foodPerPerson + spotsTotalPerPerson) * safePersons;
    const perPersonTotal = Math.round(grandTotal / safePersons);
    const perPersonBudget = Math.round(safeBudget / safePersons);
    const difference = safeBudget - grandTotal;

    return {
      nights,
      roomsNeeded,
      transportPerPerson,
      transportBreakdown,
      chosenHotel,
      hotelPerPerson,
      foodPerPerson,
      spotsTotalPerPerson,
      grandTotal,
      perPersonTotal,
      perPersonBudget,
      difference,
    };
  }, [
    origin,
    city,
    persons,
    days,
    totalBudget,
    travelMode,
    vehicle,
    selectedHotelName,
    selectedFoods,
    selectedSpots,
  ]);

  // WhatsApp Group Share Handler
  const handleWhatsAppShare = () => {
    const modeLabel =
      travelMode === "car"
        ? `Apni Gari (${vehicle.name})`
        : "Local Transport (Bus + Jeep)";

    const message = `🇵🇰 *SafarPK.ai — Trip Plan Summary*
📍 *Route:* ${origin} ➡️ ${city.name}
📅 *Date:* ${startDate} (${days} Days / ${tripPlan.nights} Nights)
👥 *Group:* ${persons} Persons
🚗 *Safar Mode:* ${modeLabel}

💰 *PER PERSON KHARCHA:* *Rs ${tripPlan.perPersonTotal.toLocaleString()}*
• Safar/Fuel Split: Rs ${tripPlan.transportPerPerson.toLocaleString()}
• Hotel (${tripPlan.chosenHotel.name}): Rs ${tripPlan.hotelPerPerson.toLocaleString()}
• Khana Peena: Rs ${tripPlan.foodPerPerson.toLocaleString()}
• Ghoomne Ke Spots: Rs ${tripPlan.spotsTotalPerPerson.toLocaleString()}

🍽️ *Selected Food:* ${selectedFoods.join(", ") || "Basic Meals"}
📍 *Selected Spots:* ${selectedSpots.join(", ") || "Sightseeing"}
💵 *Total Group Bill:* Rs ${tripPlan.grandTotal.toLocaleString()}`;

    const encoded = encodeURIComponent(message);
    window.open(`https://wa.me/?text=${encoded}`, "_blank");
  };

  return (
    <div className="page-wrapper">
      {/* Moving Stars Layer */}
      <div className="stars-layer">
        <div className="shooting-star" />
        <div className="shooting-star" />
        {STARS.map((star) => (
          <span
            key={star.id}
            className="star"
            style={{
              top: star.top,
              left: star.left,
              width: star.size,
              height: star.size,
              animationDuration: star.duration,
              animationDelay: star.delay,
            }}
          />
        ))}
      </div>

      <div className="container">
        {/* Navbar */}
        <header className="navbar">
          <div className="brand">
            <div className="brand-icon">
              <Sparkles size={22} color="#fff" />
            </div>
            <span>SafarPK.ai</span>
          </div>
          <div className="pak-badge">🇵🇰 Smart Trip, Weather & Road Advisor</div>
        </header>

        {/* Hero Heading */}
        <section className="hero">
          <h1>Apna Custom Pakistan Trip Banayein</h1>
          <p>
            Budget, Gari, Hotels, Khana Peena aur Spots select karein — sath hi
            dekhein ke <strong>kis din kya mausam hoga</strong>,{" "}
            <strong>road par kis point par kya issue</strong> aa sakta hai aur
            plan WhatsApp par share karein.
          </p>
        </section>

        {/* Glassmorphism Planner Bar */}
        <section className="planner-bar">
          <div className="controls-grid">
            <div className="input-box">
              <label className="input-label">
                <MapPin size={14} /> Kahan Se
              </label>
              <select value={origin} onChange={(e) => setOrigin(e.target.value)}>
                {Object.keys(ORIGIN_CITIES).map((orig) => (
                  <option key={orig} value={orig}>
                    {orig}
                  </option>
                ))}
              </select>
            </div>

            <div className="input-box">
              <label className="input-label">
                <Compass size={14} /> Kahan Jana Hai
              </label>
              <select
                value={selectedCityId}
                onChange={(e) => setSelectedCityId(e.target.value)}
              >
                {PAKISTAN_DESTINATIONS.map((dest) => (
                  <option key={dest.id} value={dest.id}>
                    {dest.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="input-box">
              <label className="input-label">
                <Calendar size={14} /> Safar Ki Tareekh
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
              />
            </div>

            <div className="input-box">
              <label className="input-label">
                <Users size={14} /> Persons
              </label>
              <input
                type="number"
                min="1"
                max="30"
                value={persons}
                onChange={(e) => setPersons(e.target.value)}
              />
            </div>

            <div className="input-box">
              <label className="input-label">
                <Calendar size={14} /> Kitne Din
              </label>
              <input
                type="number"
                min="1"
                max="15"
                value={days}
                onChange={(e) => setDays(e.target.value)}
              />
            </div>

            <div className="input-box">
              <label className="input-label">
                <Wallet size={14} /> Total Budget (PKR)
              </label>
              <input
                type="number"
                step="1000"
                min="3000"
                value={totalBudget}
                onChange={(e) => setTotalBudget(e.target.value)}
              />
            </div>
          </div>

          <div className="mode-bar">
            <div className="toggle-group">
              <button
                type="button"
                className={`toggle-btn ${travelMode === "car" ? "active" : ""}`}
                onClick={() => setTravelMode("car")}
              >
                <Car size={17} /> Apni Gari (Fuel + Toll Split)
              </button>
              <button
                type="button"
                className={`toggle-btn ${travelMode === "local" ? "active" : ""}`}
                onClick={() => setTravelMode("local")}
              >
                <Bus size={17} /> Local Transport (Bus + Jeep)
              </button>
            </div>

            <div
              className={`budget-status ${
                tripPlan.difference >= 0 ? "status-ok" : "status-tight"
              }`}
            >
              {tripPlan.difference >= 0 ? (
                <>
                  <CheckCircle2 size={18} />
                  <span>
                    In Budget! Rs {tripPlan.difference.toLocaleString()} bachat hogi
                  </span>
                </>
              ) : (
                <>
                  <AlertCircle size={18} />
                  <span>
                    Budget Rs {Math.abs(tripPlan.difference).toLocaleString()} barh gaya hai
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Vehicle Type Selector when "Apni Gari" is active */}
          {travelMode === "car" && (
            <div className="vehicle-bar">
              <div className="vehicle-select-group">
                <label>Apni Gari Select Karein:</label>
                <select
                  value={vehicleId}
                  onChange={(e) => setVehicleId(e.target.value)}
                >
                  {VEHICLE_TYPES.map((v) => (
                    <option key={v.id} value={v.id}>
                      {v.name} ({v.avgKmPerLiter} km/L)
                    </option>
                  ))}
                </select>
              </div>
              <div className="vehicle-tip">
                <strong>Gari Guide:</strong> {vehicle.advice}
                {city.requires4x4ForSpots && !vehicle.canDoOffroad && (
                  <span>
                    {" "}
                    (Note: {city.name} ke off-road spots ke liye aage local 4x4
                    Jeep leni paregi.)
                  </span>
                )}
              </div>
            </div>
          )}
        </section>

        {/* Per-Person Live Summary Cards */}
        <section className="summary-grid">
          <div className="stat-card highlight">
            <div className="stat-title">Per Person Total Kharcha</div>
            <div className="stat-value">
              Rs {tripPlan.perPersonTotal.toLocaleString()}
            </div>
            <div className="stat-sub">
              Target Budget: Rs {tripPlan.perPersonBudget.toLocaleString()} / person
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-title">
              {travelMode === "car"
                ? "Apni Gari (Per Person)"
                : "Local Safar (Per Person)"}
            </div>
            <div className="stat-value">
              Rs {tripPlan.transportPerPerson.toLocaleString()}
            </div>
            <div className="stat-sub">{tripPlan.transportBreakdown}</div>
          </div>

          <div className="stat-card">
            <div className="stat-title">Selected Hotel (Per Person)</div>
            <div className="stat-value">
              Rs {tripPlan.hotelPerPerson.toLocaleString()}
            </div>
            <div className="stat-sub">
              {tripPlan.chosenHotel.name} ({tripPlan.roomsNeeded} room ×{" "}
              {tripPlan.nights} night)
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-title">Selected Food + Spots</div>
            <div className="stat-value">
              Rs{" "}
              {(
                tripPlan.foodPerPerson + tripPlan.spotsTotalPerPerson
              ).toLocaleString()}
            </div>
            <div className="stat-sub">
              Food Rs {tripPlan.foodPerPerson.toLocaleString()} +{" "}
              {selectedSpots.length} Spots (Rs{" "}
              {tripPlan.spotsTotalPerPerson.toLocaleString()})
            </div>
          </div>
        </section>

        {/* Interactive Add-on Cards */}
        <div className="section-header">
          <h2>{city.name} — Apni Pasand Ke Items Select Karein</h2>
          <span>+ Add par click karke apna package banayein</span>
        </div>

        <section className="cards-grid">
          {/* 1. Hotels */}
          <div className="panel-card">
            <div className="panel-title">
              <div className="panel-title-left">
                <Hotel size={20} />
                <span>1. Hotel Select Karein</span>
              </div>
              <span className="badge">1 Selected</span>
            </div>

            {city.hotels.map((hotel) => {
              const isSelected = selectedHotelName === hotel.name;
              const perPersonStay = Math.round(
                (hotel.perNight * tripPlan.roomsNeeded * tripPlan.nights) /
                  Math.max(1, Number(persons) || 1)
              );

              return (
                <div
                  key={hotel.name}
                  className={`item-row ${isSelected ? "selected-item" : ""}`}
                >
                  <div className="item-top">
                    <span className="item-name">{hotel.name}</span>
                    <span
                      className={`badge ${
                        hotel.tier === "Cheapest" ? "cheap" : ""
                      }`}
                    >
                      {hotel.tag} • ★ {hotel.rating}
                    </span>
                  </div>
                  <div className="item-meta">
                    <span>Rs {hotel.perNight.toLocaleString()}/night</span>
                    <span className="price-text">
                      Rs {perPersonStay.toLocaleString()} / person
                    </span>
                  </div>
                  <button
                    type="button"
                    className={`action-btn ${isSelected ? "added" : "add"}`}
                    onClick={() => setSelectedHotelName(hotel.name)}
                  >
                    {isSelected ? (
                      <>
                        <Check size={16} /> Selected in Plan
                      </>
                    ) : (
                      <>
                        <Plus size={16} /> Select This Hotel
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* 2. Food */}
          <div className="panel-card">
            <div className="panel-title">
              <div className="panel-title-left">
                <Utensils size={20} />
                <span>2. Khana Peena Add Karein</span>
              </div>
              <span className="badge">{selectedFoods.length} Added</span>
            </div>

            {city.restaurants.map((rest) => {
              const isAdded = selectedFoods.includes(rest.name);
              return (
                <div
                  key={rest.name}
                  className={`item-row ${isAdded ? "selected-item" : ""}`}
                >
                  <div className="item-top">
                    <span className="item-name">{rest.name}</span>
                    <span className="badge">Must Try</span>
                  </div>
                  <div className="item-meta">
                    <span>{rest.dish}</span>
                    <span className="price-text">+Rs {rest.avgMeal} / person</span>
                  </div>
                  <button
                    type="button"
                    className={`action-btn ${isAdded ? "added" : "add"}`}
                    onClick={() => toggleFood(rest.name)}
                  >
                    {isAdded ? (
                      <>
                        <Check size={16} /> Added to Food Plan
                      </>
                    ) : (
                      <>
                        <Plus size={16} /> Add Food to Plan
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>

          {/* 3. Spots */}
          <div className="panel-card">
            <div className="panel-title">
              <div className="panel-title-left">
                <Compass size={20} />
                <span>3. Ghoomne Ki Jaghein Add Karein</span>
              </div>
              <span className="badge">{selectedSpots.length} Added</span>
            </div>

            {city.spots.map((spot) => {
              const isAdded = selectedSpots.includes(spot.name);
              return (
                <div
                  key={spot.name}
                  className={`item-row ${isAdded ? "selected-item" : ""}`}
                >
                  <div className="item-top">
                    <span className="item-name">{spot.name}</span>
                    <span className="badge cheap">{spot.note}</span>
                  </div>
                  <div className="item-meta">
                    <span>Entry / Jeep Share</span>
                    <span className="price-text">
                      +Rs {spot.costPerPerson.toLocaleString()} / person
                    </span>
                  </div>
                  <button
                    type="button"
                    className={`action-btn ${isAdded ? "added" : "add"}`}
                    onClick={() => toggleSpot(spot.name)}
                  >
                    {isAdded ? (
                      <>
                        <Check size={16} /> Added to Itinerary
                      </>
                    ) : (
                      <>
                        <Plus size={16} /> Add Spot to Plan
                      </>
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </section>

        {/* Weather & Road Conditions Advisor */}
        <section className="weather-road-section">
          <div className="wr-header">
            <div className="wr-title-box">
              <h3>
                <CloudSun size={22} color="#d8b4fe" />
                {city.name} — Mausam Aur Road Conditions Advisor
              </h3>
              <p>
                Dekhein kis din kya weather hoga aur road par kis point par kya
                mushkil aa sakti hai
              </p>
            </div>

            <div className="scenario-toggle">
              <button
                type="button"
                className={`scenario-btn ${
                  weatherScenario === "clear" ? "active-clear" : ""
                }`}
                onClick={() => setWeatherScenario("clear")}
              >
                <ShieldCheck size={16} /> Agar Mausam Saaf Ho
              </button>
              <button
                type="button"
                className={`scenario-btn ${
                  weatherScenario === "bad" ? "active-bad" : ""
                }`}
                onClick={() => setWeatherScenario("bad")}
              >
                <CloudRain size={16} /> Agar Mausam Kharab Ho
              </button>
            </div>
          </div>

          <div className="forecast-strip">
            {dailyForecast.map((d) => (
              <div key={d.dayNum} className="day-weather-card">
                <div className="day-label">Day {d.dayNum}</div>
                <div className="date-label">{d.dateStr}</div>
                {d.isBad ? (
                  <CloudRain
                    size={24}
                    color="#fda4af"
                    style={{ margin: "0 auto" }}
                  />
                ) : (
                  <CloudSun
                    size={24}
                    color="#fde047"
                    style={{ margin: "0 auto" }}
                  />
                )}
                <div className="weather-temp">{d.temp}°C</div>
                <div className="weather-desc">{d.condition}</div>
              </div>
            ))}
          </div>

          <div
            className={`journey-verdict ${
              weatherScenario === "clear" ? "verdict-clear" : "verdict-bad"
            }`}
          >
            {weatherScenario === "clear" ? (
              <ShieldCheck size={22} style={{ flexShrink: 0, marginTop: 2 }} />
            ) : (
              <AlertTriangle size={22} style={{ flexShrink: 0, marginTop: 2 }} />
            )}
            <div>
              <strong>
                {weatherScenario === "clear"
                  ? "Saaf Mausam Mein Safar Ka Haal: "
                  : "Kharab Mausam / Barish Mein Khatraat: "}
              </strong>
              {weatherScenario === "clear"
                ? city.weatherProfile.clearJourney
                : city.weatherProfile.badWeatherJourney}
            </div>
          </div>

          <div className="road-points-grid">
            {city.weatherProfile.roadPoints.map((rp) => (
              <div key={rp.point} className="road-point-card">
                <div className="road-point-top">
                  <span className="road-point-name">
                    <Navigation
                      size={14}
                      style={{ marginRight: 6, verticalAlign: "middle" }}
                    />
                    {rp.point}
                  </span>
                  <span className={`risk-pill ${weatherScenario}`}>
                    {weatherScenario === "clear" ? "Route Clear" : rp.riskLevel}
                  </span>
                </div>
                <p className="road-point-desc">
                  {weatherScenario === "clear" ? rp.clearNote : rp.badNote}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Live Selected Trip Plan Summary + WhatsApp & PDF Share */}
        <section className="my-plan-box">
          <div className="plan-header">
            <h3>
              <ClipboardList size={22} />
              Aapka Final Selected Trip Plan ({city.name} — {persons} Persons,{" "}
              {days} Days)
            </h3>

            <div className="share-actions">
              <button
                type="button"
                className="whatsapp-btn"
                onClick={handleWhatsAppShare}
              >
                <Share2 size={16} /> Share on WhatsApp
              </button>
              <button
                type="button"
                className="pdf-btn"
                onClick={() => window.print()}
              >
                <Printer size={16} /> Save PDF Slip
              </button>
              <button
                type="button"
                className="reset-btn"
                onClick={handleResetPlan}
              >
                Clear Food & Spots
              </button>
            </div>
          </div>

          <div className="selected-chips">
            <div className="plan-chip">
              🏨 Hotel: {tripPlan.chosenHotel.name}
            </div>
            <div className="plan-chip">
              {travelMode === "car"
                ? `🚗 ${vehicle.name}`
                : "🚌 Local Bus + Jeep"}
            </div>
            {selectedFoods.map((food) => (
              <div key={food} className="plan-chip">
                🍽️ {food}
                <button
                  type="button"
                  title="Remove"
                  onClick={() => toggleFood(food)}
                >
                  <X size={13} />
                </button>
              </div>
            ))}
            {selectedSpots.map((spot) => (
              <div key={spot} className="plan-chip">
                📍 {spot}
                <button
                  type="button"
                  title="Remove"
                  onClick={() => toggleSpot(spot)}
                >
                  <X size={13} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Quick City Switcher (All 10 Pakistani Destinations) */}
        <section className="explore-section">
          <div className="section-header">
            <h2>Tamam 10 Pakistani Destinations Dekhein</h2>
            <span>Click karke foran plan switch karein</span>
          </div>
          <div className="city-pills">
            {PAKISTAN_DESTINATIONS.map((dest) => (
              <button
                key={dest.id}
                type="button"
                className={`city-pill ${
                  dest.id === selectedCityId ? "active" : ""
                }`}
                onClick={() => setSelectedCityId(dest.id)}
              >
                <h4>{dest.name}</h4>
                <p>{dest.tagline}</p>
              </button>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}