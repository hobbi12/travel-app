const Country = require("../models/country");
async function seedCountries() {
    console.log("🌍 Seeding Countries...");
    await Country.deleteMany({});
    console.log("Old countries deleted.");
   const countries = [
  {
    name: "Syria",
    code: "SY",
    photo: "https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcRemAbIGrBM1mP2XUQUJuvOg-HqwYfY4x_EZNbUGvojaxuD3LdKS_x9qCmBHJ8KyMGWbdcsg0nkn2qxhuxenGsX_I0&s=19",
    description: "سوريا بلد ذو تاريخ عريق وثقافة غنية ويضم آثاراً وحضارات تمتد لآلاف السنين.",
    famousRegions: [
      {
        name: "دمشق",
        description: "أقدم عاصمة مأهولة بالتاريخ.",
        photo: "https://cdn.britannica.com/37/77437-050-F0A9923B/Great-Mosque-courtyard-portico-Syria-Damascus.jpg",
      },
      {
        name: "حلب",
        description: "مدينة تاريخية تشتهر بالقلعة والأسواق القديمة.",
        photo: "https://wmf.imgix.net/images/c9_SYR_Cit_Aleppo_JPEG_img-01.jpg?auto=format,compress&fit=max&w=4040",
      },
    ],
  },

  {
    name: "Germany",
    code: "DE",
    photo: "https://u.osu.edu/berlin2798brandenburgergate/files/2016/06/Brandenburg-Gate-15-1c7iuw6.jpg",
    description: "ألمانيا تجمع بين التاريخ العريق والحداثة، مع مدن نابضة وطبيعة خلابة.",
    famousRegions: [
      {
        name: "برلين",
        description: "عاصمة نابضة بالحياة والتاريخ والفن المعاصر.",
        photo: "https://u.osu.edu/berlin2798brandenburgergate/files/2016/06/Brandenburg-Gate-15-1c7iuw6.jpg",
      },
      {
        name: "ميونخ",
        description: "مدينة مهرجان أكتوبرفست والثقافة البافارية الأصيلة.",
        photo: "https://www.solosophie.com/wp-content/uploads/2023/10/brandenburg-gate-1024x683.jpg",
      },
    ],
  },

  {
    name: "France",
    code: "FR",
    photo: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80",
    description: "فرنسا رمز الرومانسية والفن والمطبخ العالمي.",
    famousRegions: [
      {
        name: "باريس",
        description: "مدينة النور والحب والمعالم الأيقونية.",
        photo: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&q=80&w=800",
      },
      {
        name: "نيس",
        description: "جوهرة الريفييرا الفرنسية وشواطئ البحر المتوسط.",
        photo: "https://images.unsplash.com/photo-1580130718646-9f694209b207?auto=format&fit=crop&q=80&w=800",
      },
    ],
  },

  {
    name: "Japan",
    code: "JP",
    photo: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80",
    description: "اليابان مزيج فريد من التقاليد القديمة والتكنولوجيا المتطورة.",
    famousRegions: [
      {
        name: "طوكيو",
        description: "عاصمة حديثة نابضة بالحياة والابتكار.",
        photo: "https://images.unsplash.com/photo-1540959733332-eab4c0f9be8f?auto=format&fit=crop&q=80&w=800",
      },
      {
        name: "كيوتو",
        description: "قلب الثقافة اليابانية التقليدية والمعابد.",
        photo: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80&w=800",
      },
    ],
  },

  {
    name: "China",
    code: "CN",
    photo: "https://images.unsplash.com/photo-1508804052814-cd3ba865a116?auto=format&fit=crop&q=80",
    description: "الصين حضارة عمرها آلاف السنين وأكبر اقتصاد ناشئ في العالم.",
    famousRegions: [
      {
        name: "بكين",
        description: "العاصمة التاريخية والمدينة المحرمة.",
        photo: "https://images.unsplash.com/photo-1508804052814-cd3ba865a116?auto=format&fit=crop&q=80&w=800",
      },
      {
        name: "السور العظيم",
        description: "أحد أعظم الإنجازات الهندسية في التاريخ.",
        photo: "https://www.travelandleisure.com/thmb/fuFIEDp9sAy0todoXtn0MZDrgyo=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/great-wall-china-winding-GWOC0417-f16a80ebf2e44948be8d6284c15a8b2c.jpg",
      },
    ],
  },

  {
    name: "Turkey",
    code: "TR",
    photo: "https://cdn-imgix.headout.com/media/images/fe315a20d537ce1859899b80c4d5013d-This%20is%20a%20Photograph%20of%20Hagia%20Sophia.jpg?auto=format&w=900&h=562.5&q=90&ar=16%3A10&fit=crop",
    description: "تركيا جسر بين آسيا وأوروبا، مزيج من التاريخ والطبيعة والثقافة.",
    famousRegions: [
      {
        name: "إسطنبول",
        description: "مدينة على قارتين، مهد الحضارات.",
        photo: "https://cdn-imgix.headout.com/media/images/fe315a20d537ce1859899b80c4d5013d-This%20is%20a%20Photograph%20of%20Hagia%20Sophia.jpg?auto=format&w=900&h=562.5&q=90&ar=16%3A10&fit=crop",
      },
      {
        name: "كابادوكيا",
        description: "مناظر طبيعية ساحرة ومنازل الكهوف.",
        photo: "https://www.airpano.ru/files/mosques-istanbul-turkey/images/image1.jpg",
      },
    ],
  },

  {
    name: "Lebanon",
    code: "LB",
    photo: "https://i.natgeofe.com/n/72c172b1-5ad2-40ac-a966-6a32c7f4a10a/beirut-pigeon-rock-590.jpg",
    description: "لبنان بلد التنوع والجمال الطبيعي والمطبخ الرائع.",
    famousRegions: [
      {
        name: "بيروت",
        description: "عاصمة نابضة تجمع بين التاريخ والحداثة.",
        photo: "https://ucarecdn.com/a49fa3fe-4e09-4619-a33a-586556f219f6/-/crop/1000x525/0,34/-/resize/1200x630/",
      },
      {
        name: "جبال لبنان",
        description: "مناظر جبلية خلابة ومنتجعات تزلج.",
        photo: "https://i.natgeofe.com/n/72c172b1-5ad2-40ac-a966-6a32c7f4a10a/beirut-pigeon-rock-590.jpg",
      },
    ],
  },

  {
    name: "Iraq",
    code: "IQ",
    photo: "https://media.gettyimages.com/id/2173089168/photo/a-stunning-sunset-over-the-tigris-river-in-baghdad-iraq.jpg?s=1024x1024&w=gi&k=20&c=An6CuF_XGCZfjlN16Exl5TYC9kB7mNbWHvpHf214XMY=",
    description: "العراق مهد الحضارات وغني بالتاريخ والتراث.",
    famousRegions: [
      {
        name: "بغداد",
        description: "عاصمة التاريخ والثقافة العربية العريقة.",
        photo: "https://media.gettyimages.com/id/2173089168/photo/a-stunning-sunset-over-the-tigris-river-in-baghdad-iraq.jpg?s=1024x1024&w=gi&k=20&c=An6CuF_XGCZfjlN16Exl5TYC9kB7mNbWHvpHf214XMY=",
      },
      {
        name: "أربيل",
        description: "مدينة قديمة في كردستان العراق.",
        photo: "https://images.unsplash.com/photo-1627483262268-9c2b5b2834b5?auto=format&fit=crop&q=80&w=800",
      },
    ],
  },

  {
    name: "United States",
    code: "US",
    photo: "https://content.paulreiffer.com/wp-content/uploads/2014/12/The-Empire-State-2-Freedom-Tower-Building-One-World-Trade-Center-Statue-Liberty-Sunset-Clouds-Paul-Reiffer-Professional-Cityscape-Photographer@2x.jpg",
    description: "الولايات المتحدة بلد الفرص والتنوع والمعالم الشهيرة.",
    famousRegions: [
      {
        name: "نيويورك",
        description: "مدينة لا تنام، قلب المال والثقافة.",
        photo: "https://content.paulreiffer.com/wp-content/uploads/2014/12/The-Empire-State-2-Freedom-Tower-Building-One-World-Trade-Center-Statue-Liberty-Sunset-Clouds-Paul-Reiffer-Professional-Cityscape-Photographer@2x.jpg",
      },
      {
        name: "لوس أنجلوس",
        description: "عاصمة السينما وشواطئ كاليفورنيا.",
        photo: "https://vastphotos.com/files/uploads/photos/10331/beautiful-new-york-city-sunset-photo-vast-xl.jpg?v=20220712043521",
      },
    ],
  },
];
    await Country.insertMany(countries);
    console.log("✔ Countries Seeded Successfully!");
}
module.exports = seedCountries;
