const express=require('express');
const { getAllCountries, signup, login, getAllJournies, reservSeat,cancelReservSeat, getAllReservations, getAllUsers, getJourneyByName, myReservations, logout, getJourniesByCompanyName, authMiddleware, createNewCompany, getAllCompanies, addUserBySuperVisor, createNewJourney, deleteUserBySuperAdmin} = require('../controllers/travelController');
const router=express.Router();
router.post('/api/signup',signup)
router.post('/api/login',login)
router.post('/api/logout',logout)
router.get('/api/getAllCountries',getAllCountries)
router.get('/api/getAllJournies',getAllJournies)
router.post('/api/reservSeat',authMiddleware,reservSeat)
router.post('/api/createNewCompany',createNewCompany)
router.delete('/api/cancelReservSeat',authMiddleware,cancelReservSeat)
router.get('/api/getAllUsers',getAllUsers)
router.get('/api/getAllCompanies',getAllCompanies)
router.post('/api/addUserBySuperVisor',authMiddleware,addUserBySuperVisor)
router.delete('/api/deleteUserBySuperAdmin',authMiddleware,deleteUserBySuperAdmin)
router.get('/api/getAllReservations',getAllReservations)
router.get('/api/myReservations',authMiddleware,myReservations)
router.get('/api/getJourniesByCompanyName',authMiddleware,getJourniesByCompanyName)
router.post('/api/createNewJourney',authMiddleware,createNewJourney)
// router.get('/api/getJourneyByName/:journeyName',getJourneyByName)
module.exports=router;