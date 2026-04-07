const User=require('../models/user')
const Country=require('../models/country');
const Journey = require('../models/journey');
const Reserved =require('../models/reserved')
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Company = require('../models/company');

const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  const token = authHeader.split(" ")[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded; // 👈 هون بصير عنا userId + role
    next();
  } catch (err) {
    return res.status(401).json({ message: "Invalid token" });
  }
};

const signup = async (req, res) => {
  const { username, email, password } = req.body;
  const existUser = await User.findOne({ username });
  if (existUser) {
    return res.status(400).json({ message: "User already exists" });
  }

  const hashedPassword = await bcrypt.hash(password, 10);

  const newUser = new User({
    username,
    email,
    password: hashedPassword,
  });

  await newUser.save();

  // create token
  const token = jwt.sign(
    { id: newUser._id, role: newUser.role, username: newUser.username },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  res
    .status(201)
    .cookie("token", token, {
      httpOnly: true,
      secure: false, // true بالإنتاج
      sameSite: "lax",
      maxAge: 24 * 60 * 60 * 1000,
    }).cookie("role",newUser.role, {     // ← إرسال الـ role
      httpOnly: false,                    // لازم يكون false عشان الـ frontend يقرأه
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .json({ message: "User created successfully" });
};

// const login = async (req, res) => {
//   const { username, password } = req.body;

//   const existUser = await User.findOne({ username }).populate('company'); // ← مهم: populate الشركة

//   if (!existUser) {
//     return res.status(400).json({ message: "User not found" });
//   }

//   const isMatch = await bcrypt.compare(password, existUser.password);

//   if (!isMatch) {
//     return res.status(400).json({ message: "Wrong password" });
//   }

//   // إنشاء التوكن مع معلومات الشركة إذا موجودة
//   const tokenPayload = {
//     id: existUser._id,
//     username: existUser.username,
//     role: existUser.role,
//   };

//   // إذا كان admin أو company_owner، أضف بيانات الشركة
//   if (existUser.role === 'admin' || existUser.role === 'company_owner') {
//     if (existUser.company) {
//       tokenPayload.company = {
//         id: existUser.company._id,
//         name: existUser.company.name,
//         // أضف أي حقل تاني بدك ياه (logo, description...)
//       };
//     } else {
//       console.warn(`User ${username} has role ${existUser.role} but no company assigned`);
//     }
//   }

//   const token = jwt.sign(
//     tokenPayload,
//     process.env.JWT_SECRET,
//     { expiresIn: "1d" }
//   );

//   res
//     .status(200)
//     .cookie("token", token, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "strict",
//       maxAge: 24 * 60 * 60 * 1000,
//     })
//     .cookie("username", username, {
//       httpOnly: true,
//       secure: process.env.NODE_ENV === "production",
//       sameSite: "strict",
//       maxAge: 24 * 60 * 60 * 1000,
//     })
//     .json({
//       message: `Welcome ${username}`,
//       role: existUser.role,
//       company: existUser.company ? {
//         id: existUser.company._id,
//         name: existUser.company.name,
//       } : null,  // رجّع الشركة في الـ json كمان
//       token,     // رجّع التوكن في الـ body (مفيد للـ frontend)
//     });
// };

const login = async (req, res) => {
  const { username, password } = req.body;

  const existUser = await User.findOne({ username }).populate('company');

  if (!existUser) {
    return res.status(400).json({ message: "User not found" });
  }

  const isMatch = await bcrypt.compare(password, existUser.password);
  if (!isMatch) {
    return res.status(400).json({ message: "Wrong password" });
  }

  const tokenPayload = {
    id: existUser._id,
    username: existUser.username,
    role: existUser.role,
    companyId: existUser.company ? existUser.company._id.toString() : null,
  };

  const token = jwt.sign(tokenPayload, process.env.JWT_SECRET, { expiresIn: "1d" });

  res
    .status(200)
    .cookie("token", token, { httpOnly: false, secure: false, sameSite: "lax", maxAge: 86400000 })
    .cookie("role", existUser.role, {     // ← إرسال الـ role
      httpOnly: false,                    // لازم يكون false عشان الـ frontend يقرأه
      secure: process.env.NODE_ENV === "production",
      sameSite: "strict",
      maxAge: 7 * 24 * 60 * 60 * 1000,
    })
    .cookie("username", username, { httpOnly: true, secure: false, sameSite: "lax", maxAge: 86400000 })
    .json({
      message: `Welcome ${username}`,
      role: existUser.role,
      company: existUser.company ? {
        id: existUser.company._id,
        name: existUser.company.name
      } : null,
      token,
    });
};

const logout = async (req, res) => {
  res.clearCookie("token");
  res.json({ message: "Logged out successfully" });
};


const getAllCountries = async (req, res) => {
    try {
        const countries = await Country.find({});
        return res.status(200).json(countries);
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Server Error" });
    }
};
const getAllJournies = async (req, res) => {
  try {
    const journies = await Journey.find({})
      .populate("company", "name logo")   // جلب اسم ولوجو الشركة
      .populate("fromCountry", "name")
      .populate("toCountry", "name");

    return res.status(200).json(journies);
    } catch (err) {
        console.error(err);
        res.status(500).json({ message: "Server Error" });
    }
};

const getJourneyByName = async (req, res) => {
        const { journeyName } = req.params;

        try {
            const journies = await Journey.find({})
            .populate("fromCountry", "name")
            .populate("toCountry", "name");

            const filtered = journies.filter(
            j => j.toCountry?.name === journeyName
            );

            return res.status(200).json(filtered);
        } catch (err) {
            console.error(err);
            res.status(500).json({ message: "Server Error" });
        }
};

const reservSeat = async (req, res) => {
    try {
        const { journeyId, seatsBooked = 1 } = req.body;
        const userId = req.user.id; // 👈 من JWT

        const existJourney = await Journey.findById(journeyId);
        if (!existJourney) {
        return res.status(404).json({ message: "Journey not found" });
        }

        if (existJourney.availableSeats < seatsBooked) {
        return res.status(400).json({ message: "Not enough seats" });
        }

        const newReservation = new Reserved({
        journeyId,
        userId,
        seatsBooked,
        });

        await newReservation.save();

        existJourney.availableSeats -= seatsBooked;
        await existJourney.save();

        res.status(201).json({
        message: "Seat reserved successfully",
        reservation: newReservation,
        });

    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};

const cancelReservSeat = async (req, res) => {
  try {
    const { journeyId, seatsBooked = 1 } = req.body;

    const userId = req.user.id; // 👈 جاي من middleware

    const existReserved = await Reserved.findOneAndDelete({
      userId: userId,
      journeyId,
    });

    if (!existReserved) {
      return res.status(400).json({ message: "No reservation found" });
    }

    await Journey.findByIdAndUpdate(journeyId, {
      $inc: { availableSeats: seatsBooked },
    });

    res.status(200).json({ message: "Canceled successfully" });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

const getAllReservations = async (req, res) => {
    const reservations = await Reserved.find()
        .populate("userId", "username")
        .populate("journeyId", "fromCountry toCountry date");

    res.json(reservations);
};

const myReservations = async (req, res) => {
    try {
        const userId = req.user.id; 

        const allReservations = await Reserved.find({ userId })
        .populate({
            path: "journeyId",
            populate: [
            { path: "fromCountry", select: "name" },
            { path: "toCountry", select: "name" },
            { path: "company",select: "name logo" }
            ]
        });
        const cleanedReservations = allReservations.filter(res => res.journeyId !== null);
        res.status(200).json(cleanedReservations);

    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "server error" });
    }
};

// const myReservations = async (req, res) => {
//     try {
//         const userId = req.user.id;

//         const allReservations = await Reserved.find({ userId })
//             .populate({
//                 path: "journeyId",
//                 populate: [
//                     { 
//                         path: "fromCountry", 
//                         select: "name code" 
//                     },
//                     { 
//                         path: "toCountry", 
//                         select: "name code" 
//                     },
//                     { 
//                         path: "company",           // ← أضف هذا
//                         select: "name logo"        // جيب اسم الشركة + اللوجو
//                     }
//                 ]
//             })
//             .sort({ createdAt: -1 });   // رتب حسب الأحدث أولاً

//         // تنظيف النتيجة لو في حجوزات قديمة فيها journeyId = null
//         const cleanedReservations = allReservations.filter(res => res.journeyId !== null);

//         res.status(200).json({
//             // message: "تم جلب الحجوزات بنجاح",
//             // count: cleanedReservations.length,
//            cleanedReservations
//         });

//     } catch (err) {
//         console.error("Error in myReservations:", err);
//         res.status(500).json({ 
//             message: "Server error",
//             error: err.message 
//         });
//     }
// };

const getAllUsers = async (req, res) => {
    try {
        const all = await User.find(
            { role: { $ne: "superAdmin" } }   // استثناء السوبر أدمن
        )
        .select("-password")                  // إخفاء كلمة المرور (مهم جداً للأمان)
        .populate("company", "name")          // جلب اسم الشركة فقط إذا كان موجود
        .sort({ createdAt: -1 });             // ترتيب من الأحدث إلى الأقدم

        if (!all || all.length === 0) {
            return res.status(404).json({ 
                message: "لم يتم العثور على مستخدمين" 
            });
        }

        return res.status(200).json(all);

    } catch (error) {
        console.error("Error in getAllUsers:", error);
        res.status(500).json({ 
            message: "خطأ في الخادم" 
        });
    }
};

// const getJourniesByCompanyName=async(req,res)=>{
//     try{
//             const {companyName}=req.query
//             const existCompanyName=await Journey.find({companyName}).populate("fromCountry", "name")
//             .populate("toCountry", "name");
//             if(!existCompanyName){
//                 return res.status(401).json({message:"companyName doesn't exist"})
//             }
//             return res.status(200).json(existCompanyName)
//         }catch(err){
//             console.log(err)
//         }
// }
const getJourniesByCompanyName = async (req, res) => {
  try {
    const companyId = req.user.companyId
    // res.status(200).json(companyId)
    if (!companyId) {
      return res.status(403).json({ 
        message: "غير مصرح – هذا المستخدم ليس مرتبط بشركة" 
      });
    }

    const journeys = await Journey.find({ company: companyId })
      .populate("fromCountry", "name code")
      .populate("toCountry", "name code")
      .populate("company", "name logo")   // جلب اسم ولوجو الشركة
      .sort({ date: 1 });
      const companyName= journeys[0].company.name
    res.status(200).json({
      message: "تم جلب الرحلات بنجاح",
      count: journeys.length,
      journeys,
      companyName
    });

  } catch (err) {
    console.error("Error in getJourniesByCompanyName:", err);
    res.status(500).json({ 
      message: "خطأ في الخادم", 
      error: err.message 
    });
  }
};  

const addUserBySuperVisor = async (req, res) => {
  try {
    // 1. تحقق الصلاحية
    if (req.user.role !== 'superAdmin') {
      return res.status(403).json({ message: "غير مصرح – فقط SuperAdmin يمكنه إضافة مستخدمين" });
    }

    const { username, email, password, role, company } = req.body;

    // 2. التحقق من الحقول الأساسية
    if (!username || !email || !password || !role) {
      return res.status(400).json({ message: "جميع الحقول مطلوبة: username, email, password, role" });
    }

    // 3. الـ roles المسموحة (أضفت company_owner)
    const validRoles = ['user', 'admin', 'company_owner'];
    if (!validRoles.includes(role)) {
      return res.status(400).json({
        message: `الدور غير صالح. الخيارات المتاحة: ${validRoles.join(', ')}`
      });
    }

    // 4. إذا admin أو company_owner → لازم company
    if ((role === 'admin' || role === 'company_owner') && !company) {
      return res.status(400).json({ message: "يجب تحديد اسم الشركة" });
    }

    let companyId = null;

    // 5. التعامل مع الشركة
    if (company) {
      const existCompany = await Company.findOne({ name: company });

      if (!existCompany) {
        // خيار 1: رفض الطلب (أكثر أمانًا)
        // return res.status(404).json({ message: `الشركة "${company}" غير موجودة` });

        // خيار 2: إنشاء الشركة تلقائيًا (أسرع للتطوير)
        const newCompany = new Company({
          name: company,
          description: `شركة تم إنشاؤها تلقائيًا بواسطة superAdmin`,
          contactEmail: `info@${company.toLowerCase().replace(/\s+/g, '')}.com`
        });
        const savedCompany = await newCompany.save();
        companyId = savedCompany._id;
        console.log(`تم إنشاء شركة جديدة: ${company}`);
      } else {
        companyId = existCompany._id;
      }
    }

    // 6. تحقق من وجود المستخدم
    const existingUser = await User.findOne({
      $or: [{ username }, { email }]
    });

    if (existingUser) {
      return res.status(400).json({ message: "اسم المستخدم أو الإيميل موجود مسبقًا" });
    }

    // 7. تشفير كلمة المرور
    const hashedPassword = await bcrypt.hash(password, 10);

    // 8. إنشاء المستخدم
    const newUser = new User({
      username,
      email,
      password: hashedPassword,
      role,
      company: companyId, // null لو ما في company
    });

    await newUser.save();

    // 9. إنشاء توكن
    const token = jwt.sign(
      {
        id: newUser._id,
        username: newUser.username,
        role: newUser.role,
        company: newUser.company || null
      },
      process.env.JWT_SECRET,
      { expiresIn: "7d" }
    );

    // 10. رد ناجح
    res
      .cookie("token", token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === "production",
        sameSite: "strict",
        maxAge: 7 * 24 * 60 * 60 * 1000,
      })
      .status(201)
      .json({
        message: "تم إنشاء المستخدم بنجاح",
        user: {
          id: newUser._id,
          username: newUser.username,
          email: newUser.email,
          role: newUser.role,
          company: newUser.company || null
        },
        token // أرجع التوكن في الـ json كمان (اختياري)
      });

  } catch (error) {
    console.error("Error in addUserByAdmin:", error);
    res.status(500).json({
      message: "خطأ في الخادم",
      error: error.message
    });
  }
};

const createNewCompany=async(req,res)=>{
    try{
        const {name,logo,description,website,contactEmail}=req.body
        const existCompany=await Company.findOne({name})
        if(existCompany){
            return res.status(401).json({message:"Company already exist"})
        }
        const newCompany=await Company({
            name,
            logo,
            description,
            website,
            contactEmail
        })
        await newCompany.save()
        res.status(200).json({message:'Created successfuly'})
    }catch(error){
        console.error("Error in createNewCompany:", error);
        res.status(500).json({ message: "خطأ في الخادم", error: error.message });
    }
}

const getAllCompanies=async(req,res)=>{
    try{
        const all=await Company.find();
        if(!all){
            return res.status(400).json({message:"Companies don't found"})
        }
        return res.status(200).json(all)
    }catch(error){
        console.error("Error in getAllCompanies:", error);
        res.status(500).json({ message: "خطأ في الخادم", error: error.message });
    }
}

const createNewJourney = async (req, res) => {
    try {
        const companyId = req.user.companyId;

        if (!companyId) {
            return res.status(403).json({ 
                message: "غير مصرح – هذا المستخدم ليس مرتبط بشركة" 
            });
        }

        const { 
            fromCountry,      // ← string (اسم البلد)
            toCountry,        // ← string (اسم البلد)
            date, 
            time, 
            totalSeats, 
            price, 
            description 
        } = req.body;

        // التحقق من الحقول
        if (!fromCountry || !toCountry || !date || !time || !totalSeats || !price) {
            return res.status(400).json({ 
                message: "الحقول جميعها مطلوبة" 
            });
        }

        // البحث عن البلدين حسب الاسم وتحويلهم إلى ObjectId
        const fromCountryDoc = await Country.findOne({ name: fromCountry });
        const toCountryDoc = await Country.findOne({ name: toCountry });

        if (!fromCountryDoc || !toCountryDoc) {
            return res.status(404).json({ 
                message: "بلد من أو إلى غير موجود. تأكد من كتابة الاسم بشكل صحيح." 
            });
        }

        const newJourney = new Journey({
            company: companyId,
            fromCountry: fromCountryDoc._id, 
            toCountry: toCountryDoc._id,         
            date,
            time,
            totalSeats,
            availableSeats: totalSeats,
            price,
            description
        });

        await newJourney.save();

        res.status(201).json({
            message: "تم إنشاء الرحلة بنجاح",
            journey: newJourney
        });

    } catch (error) {
        console.error("Error in createNewJourney:", error);
        res.status(500).json({ 
            message: "خطأ في الخادم", 
            error: error.message 
        });
    }
};
const deleteUserBySuperAdmin = async (req, res) => {
    try {
        if (req.user.role !== "superAdmin") {
            return res.status(403).json({ message: "غير مصرح - فقط SuperAdmin" });
        }

        const { userId } = req.body;

        const deletedUser = await User.findByIdAndDelete(userId);

        if (!deletedUser) {
            return res.status(404).json({ message: "المستخدم غير موجود" });
        }

        res.status(200).json({ 
            message: `تم حذف المستخدم ${deletedUser.username} بنجاح` 
        });

    } catch (error) {
        res.status(500).json({ message: "خطأ في الخادم" });
    }
};
    module.exports={signup,login,logout,addUserBySuperVisor,getAllCountries,getAllJournies,reservSeat,cancelReservSeat,getAllUsers,getAllReservations,getJourneyByName,myReservations,getJourniesByCompanyName,authMiddleware,createNewCompany,getAllCompanies,createNewJourney,deleteUserBySuperAdmin}