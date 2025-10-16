// Task 1: Declare The Task Array and The Interval ID
const oneTimeTasks = [];
let monitoringTaskId;

// Task 2: Add One-Time Task Function
function addOneTimeTask(func, delay) {
  oneTimeTasks.push({ Function: func, Delay: delay });
}

// Task 3: Run One-Time Tasks Function
function runOneTimeTasks() {
  for (const el of oneTimeTasks) {
    // setTimeout(callbackFunction, delayInMilliseconds);
    setTimeout(el.Function, el.Delay);
  }
}

// Task 4: Start Monitoring Function
function startMonitoring() {
  const MONITOR_INTERVAL = 2000;
  console.log("Spacecraft monitoring system initialized");

  // Generate Random Readings
  function getSensorReadings() {
    return {
    CO2 : Math.random(),                                                // < .7%
    power : Math.floor(Math.random() * 60 + 70),                        // between 75-125kW
    temperature : Math.floor(Math.random() * 10 + 18).toFixed(2)        // between 18-26C
  };
}

  monitoringTaskId = setInterval(function () {
    const {CO2, power, temperature } = getSensorReadings();

    const CO2Level =
      CO2 >= 0.7
        ? `DANGER: Suffocation Risk!`
        : "CO2 Levels Acceptable";
    const powerLevel =
      power >= 75 && power <= 125
        ? "Normal power levels"
        : `Dangerous power levels - ${power}kW`;
    const temperatureLevel =
      temperature >= 18 && temperature <= 26
        ? "Nominal Temperature"
        : `Dangerous Temperature levels - ${temperature}C`;
    console.log(`
      System Status:
						 CO2          : ${CO2Level}
						 Power        : ${powerLevel}
						 Temperature  : ${temperatureLevel}`);
  }, MONITOR_INTERVAL); 
}

// Task 5: Stop Monitoring Function
function stopMonitoring() {
  clearInterval(monitoringTaskId);
  console.log("Continuous monitoring terminated.");
}

// Task 6: Start Countdown Function
function startCountdown(duration) {
  const COUNTDOWN_INTERVAL = 1000;
  let countDownTime = duration;

  console.log(`Countdown started: ${countDownTime} seconds remaining.`);

  // await delay
  const countDown = setInterval(function () {
    countDownTime--;
    console.log(`Time remaining:     ${countDownTime} seconds`);

    if (countDownTime === 0) {
      clearInterval(countDown);
      console.log("LiftOff!");
    }
  }, COUNTDOWN_INTERVAL);
}

// Task 7: Schedule Pre-Launch Activities and Launch
function scheduleMission() {
  const SYSTEM_CHECK_DELAY = 10000;
  const STOP_MONITOR_DELAY = 10000;
  const COUNTDOWN_START_DELAY = 15000;

  // why use setTimer
  startMonitoring();   

  addOneTimeTask(function () { console.log("Pre-launch system check complete."); }, SYSTEM_CHECK_DELAY);
  addOneTimeTask(stopMonitoring, STOP_MONITOR_DELAY); 

  // Could validate successful data before starting countdown
  addOneTimeTask(function () {startCountdown(10); }, COUNTDOWN_START_DELAY); 
  runOneTimeTasks(); 
}

scheduleMission();  
