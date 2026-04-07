const Journey = require('../models/journey');
const Country = require('../models/country');
const Company = require('../models/company');

const seedJourneys = async () => {
  try {
    console.log("✈ Seeding Journeys...");

    await Journey.deleteMany({});
    console.log("Old journeys deleted.");

    // جلب الشركات والبلدان
    const companies = await Company.find();
    const countries = await Country.find();

    if (companies.length === 0) {
      console.error("❌ No companies found! Please seed companies first.");
      return;
    }
    if (countries.length === 0) {
      console.error("❌ No countries found! Please seed countries first.");
      return;
    }
const countryMap = {};
    countries.forEach(country => {
      countryMap[country.name] = country._id;
    });
const journeys = [
 // من لبنان (Lebanon)
  {
    company: companies.find(c => c.name === "MEA")?. _id || companies[0]._id,
    companyName: companies.find(c => c.name === "MEA")?.name || companies[0].name,
    fromCountry: countryMap["Lebanon"],
    toCountry: countryMap["Turkey"],
    date: new Date("2025-03-15"),
    time: "10:45",
    totalSeats: 150,
    availableSeats: 150,
    price: 180,
    description: "رحلة مباشرة من بيروت إلى إسطنبول مع الخطوط الجوية اللبنانية.",
  },

  {
    company: companies.find(c => c.name === "Turkish Airlines")?._id || companies[0]._id,
    companyName: companies.find(c => c.name === "Turkish Airlines")?.name || companies[0].name,
    fromCountry: countryMap["Lebanon"],
    toCountry: countryMap["Germany"],
    date: new Date("2025-04-10"),
    time: "13:20",
    totalSeats: 220,
    availableSeats: 220,
    price: 350,
    description: "بيروت إلى برلين عبر إسطنبول – خدمة ممتازة.",
  },

  // من سوريا (Syria)
  {
    company: companies.find(c => c.name === "Royal Jordanian")?._id || companies[0]._id,
    companyName: companies.find(c => c.name === "Royal Jordanian")?.name || companies[0].name,
    fromCountry: countryMap["Syria"],
    toCountry: countryMap["Turkey"],
    date: new Date("2025-05-05"),
    time: "08:30",
    totalSeats: 140,
    availableSeats: 140,
    price: 210,
    description: "دمشق إلى إسطنبول مع توقف قصير في عمان.",
  },

  {
    company: companies.find(c => c.name === "Flydubai")?._id || companies[0]._id,
    companyName: companies.find(c => c.name === "Flydubai")?.name || companies[0].name,
    fromCountry: countryMap["Syria"],
    toCountry: countryMap["United States"],
    date: new Date("2025-06-12"),
    time: "22:15",
    totalSeats: 180,
    availableSeats: 180,
    price: 950,
    description: "دمشق إلى نيويورك عبر دبي – رحلة طويلة مريحة.",
  },

  // من ألمانيا (Germany)
  {
    company: companies.find(c => c.name === "Lufthansa")?._id || companies[0]._id,
    companyName: companies.find(c => c.name === "Lufthansa")?.name || companies[0].name,
    fromCountry: countryMap["Germany"],
    toCountry: countryMap["France"],
    date: new Date("2025-03-25"),
    time: "11:00",
    totalSeats: 200,
    availableSeats: 200,
    price: 120,
    description: "برلين إلى باريس – رحلة قصيرة داخل أوروبا.",
  },

  {
    company: companies.find(c => c.name === "Turkish Airlines")?._id || companies[0]._id,
    companyName: companies.find(c => c.name === "Turkish Airlines")?.name || companies[0].name,
    fromCountry: countryMap["Germany"],
    toCountry: countryMap["Turkey"],
    date: new Date("2025-04-20"),
    time: "14:50",
    totalSeats: 240,
    availableSeats: 240,
    price: 190,
    description: "برلين إلى إسطنبول مباشرة.",
  },

  // من فرنسا (France)
  {
    company: companies.find(c => c.name === "Air France")?._id || companies[0]._id,
    companyName: companies.find(c => c.name === "Air France")?.name || companies[0].name,
    fromCountry: countryMap["France"],
    toCountry: countryMap["United States"],
    date: new Date("2025-05-10"),
    time: "17:30",
    totalSeats: 280,
    availableSeats: 280,
    price: 650,
    description: "باريس إلى نيويورك – رحلة مباشرة طويلة.",
  },

  {
    company: companies.find(c => c.name === "Pegasus Airlines")?._id || companies[0]._id,
    companyName: companies.find(c => c.name === "Pegasus Airlines")?.name || companies[0].name,
    fromCountry: countryMap["France"],
    toCountry: countryMap["Turkey"],
    date: new Date("2025-06-05"),
    time: "09:40",
    totalSeats: 190,
    availableSeats: 190,
    price: 140,
    description: "باريس إلى إسطنبول – خيار اقتصادي.",
  },
// من اليابان (Japan)
{
  company: companies.find(c => c.name === "ANA")?._id || companies[0]._id,
  companyName: companies.find(c => c.name === "ANA")?.name || companies[0].name,
  fromCountry: countryMap["Japan"],
  toCountry: countryMap["United States"],
  date: new Date("2025-07-01"),
  time: "19:20",
  totalSeats: 320,
  availableSeats: 320,
  price: 920,
  description: "طوكيو إلى لوس أنجلوس مباشرة.",
},

{
  company: companies.find(c => c.name === "Japan Airlines")?._id || companies[0]._id,
  companyName: companies.find(c => c.name === "Japan Airlines")?.name || companies[0].name,
  fromCountry: countryMap["Japan"],
  toCountry: countryMap["China"],
  date: new Date("2025-07-15"),
  time: "10:55",
  totalSeats: 210,
  availableSeats: 210,
  price: 380,
  description: "طوكيو إلى بكين – رحلة آسيوية سريعة.",
},

// من الصين (China)
{
  company: companies.find(c => c.name === "Air China")?._id || companies[0]._id,
  companyName: companies.find(c => c.name === "Air China")?.name || companies[0].name,
  fromCountry: countryMap["China"],
  toCountry: countryMap["Japan"],
  date: new Date("2025-03-18"),
  time: "08:10",
  totalSeats: 260,
  availableSeats: 260,
  price: 320,
  description: "بكين إلى طوكيو مباشرة.",
},

{
  company: companies.find(c => c.name === "China Southern")?._id || companies[0]._id,
  companyName: companies.find(c => c.name === "China Southern")?.name || companies[0].name,
  fromCountry: countryMap["China"],
  toCountry: countryMap["United States"],
  date: new Date("2025-04-22"),
  time: "00:30",
  totalSeats: 290,
  availableSeats: 1,
  price: 780,
  description: "بكين إلى لوس أنجلوس عبر توقف.",
},

// من تركيا (Turkey)
{
  company: companies.find(c => c.name === "Turkish Airlines")?._id || companies[0]._id,
  companyName: companies.find(c => c.name === "Turkish Airlines")?.name || companies[0].name,
  fromCountry: countryMap["Turkey"],
  toCountry: countryMap["Germany"],
  date: new Date("2025-05-08"),
  time: "15:35",
  totalSeats: 230,
  availableSeats: 230,
  price: 160,
  description: "إسطنبول إلى برلين – رحلة يومية.",
},

{
  company: companies.find(c => c.name === "Pegasus Airlines")?._id || companies[0]._id,
  companyName: companies.find(c => c.name === "Pegasus Airlines")?.name || companies[0].name,
  fromCountry: countryMap["Turkey"],
  toCountry: countryMap["Lebanon"],
  date: new Date("2025-06-25"),
  time: "11:20",
  totalSeats: 180,
  availableSeats: 1,
  price: 130,
  description: "إسطنبول إلى بيروت – خيار منخفض التكلفة.",
},

// من العراق (Iraq)
{
  company: companies.find(c => c.name === "Iraqi Airways")?._id || companies[0]._id,
  companyName: companies.find(c => c.name === "Iraqi Airways")?.name || companies[0].name,
  fromCountry: countryMap["Iraq"],
  toCountry: countryMap["Turkey"],
  date: new Date("2025-04-12"),
  time: "13:00",
  totalSeats: 160,
  availableSeats: 160,
  price: 200,
  description: "بغداد إلى إسطنبول مباشرة.",
},

{
  company: companies.find(c => c.name === "Flydubai")?._id || companies[0]._id,
  companyName: companies.find(c => c.name === "Flydubai")?.name || companies[0].name,
  fromCountry: countryMap["Iraq"],
  toCountry: countryMap["United Arab Emirates"],
  date: new Date("2025-07-20"),
  time: "20:45",
  totalSeats: 170,
  availableSeats: 170,
  price: 280,
  description: "بغداد إلى دبي – رحلة شائعة.",
},

// من الولايات المتحدة (United States)
{
  company: companies.find(c => c.name === "United Airlines")?._id || companies[0]._id,
  companyName: companies.find(c => c.name === "United Airlines")?.name || companies[0].name,
  fromCountry: countryMap["United States"],
  toCountry: countryMap["Germany"],
  date: new Date("2025-03-30"),
  time: "16:00",
  totalSeats: 300,
  availableSeats: 300,
  price: 550,
  description: "نيويورك إلى فرانكفورت – رحلة عبر الأطلسي.",
},

{
  company: companies.find(c => c.name === "Delta")?._id || companies[0]._id,
  companyName: companies.find(c => c.name === "Delta")?.name || companies[0].name,
  fromCountry: countryMap["United States"],
  toCountry: countryMap["France"],
  date: new Date("2025-05-15"),
  time: "19:50",
  totalSeats: 280,
  availableSeats: 280,
  price: 620,
  description: "نيويورك إلى باريس مباشرة.",
},
];

 // فلترة الرحلات التي لها fromCountry و toCountry صحيحة
    const validJourneys = journeys.filter(j => 
      j.fromCountry && j.toCountry && j.company
    );

    if (validJourneys.length === 0) {
      console.error("❌ No valid journeys to seed!");
      return;
    }

    await Journey.insertMany(validJourneys);
    console.log(`✔ ${validJourneys.length} Journeys Seeded Successfully!`);

  } catch (error) {
    console.error("❌ Error seeding journeys:", error.message);
    if (error.errors) console.error(JSON.stringify(error.errors, null, 2));
  }
};

module.exports = seedJourneys;
