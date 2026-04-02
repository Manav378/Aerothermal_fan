
import express from 'express';
import { sensorController, pwmSliderController, autoModeController, pwmStatusController, relayController, relayStatusController} from '../controller/dashboard.controller.js';
import userAuth from '../middelware/userAuth.js';
import { getTemperaturePrediction } from '../utils/getPredictedTemp.js';

const router = express.Router();

router.post('/sensor', sensorController);


router.post("/pwm/:devicekey",userAuth, pwmSliderController);
router.post("/auto/:devicekey",userAuth, autoModeController);
router.get("/pwm-status/:devicekey", pwmStatusController);


//predictedtemp
router.get("/predict/:devicekey" , getTemperaturePrediction)

// relay 
router.post("/relay/:devicekey", userAuth, relayController);


router.get("/relay-status/:devicekey", relayStatusController);




export default router;
