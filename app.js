import { Observer } from './utils/observer.js';
import { createVehicle } from './utils/vehicleFactory.js';
import { SpeedModule, FuelModule, EngineModule } from './utils/modules.js';
import { renderDashboard } from './page/Dashboard.js';

const vehicle = createVehicle({ speed: 0, fuel: 50, engine: '-', power: false });
const speedModule = SpeedModule(vehicle);
const fuelModule = FuelModule(vehicle);
const engineModule = EngineModule(vehicle);

function updateAll(msg = '') {
  Observer.notify({ ...vehicle.getState(), msg });
}

function powerOn() {
  if (vehicle.getState().power) { updateAll(); return; }
  vehicle.updateState({ power: true });
  engineModule.checkEngine();
  updateAll('Vehicle powered ON.');
}
function powerOff() {
  vehicle.updateState({ power: false, speed: 0, engine: '-' });
  updateAll('Vehicle powered OFF.');
}
function drive() {
  if (!vehicle.getState().power) {
    updateAll('Please power ON to drive.');
    return;
  }
  if(vehicle.getState().fuel <= 0) {
    updateAll('Cannot drive: fuel empty!');
    return;
  }
  speedModule.randomizeSpeed();
  fuelModule.useFuel();
  engineModule.checkEngine();
  const eng = vehicle.getState().engine;
  updateAll(eng !== 'OK' ? 'Warning: Refuel soon!' : 'Smooth drive!');
}
function accelerate() {
  if(!vehicle.getState().power) return;
  speedModule.accelerate();
  fuelModule.useFuel(7);
  engineModule.checkEngine();
  updateAll('Accelerated.');
}
function brake() {
  if(!vehicle.getState().power) return;
  speedModule.brake();
  engineModule.checkEngine();
  updateAll('Braked.');
}
function refuel() {
  if(!vehicle.getState().power) return;
  fuelModule.refuel();
  engineModule.checkEngine();
  updateAll('Tank refueled!');
}
function reset() {
  vehicle.updateState({ speed: 0, fuel: 50, engine: '-', power: false });
  updateAll('Dashboard reset.');
}

// Initial render & observer wiring
const dashboardElem = document.getElementById('dashboard');
Observer.subscribe(state => renderDashboard(state, dashboardElem));

dashboardElem.addEventListener('click', e => {
  switch (e.target.id) {
    case 'powerOnBtn': powerOn(); break;
    case 'powerOffBtn': powerOff(); break;
    case 'driveBtn': drive(); break;
    case 'accelerateBtn': accelerate(); break;
    case 'brakeBtn': brake(); break;
    case 'refuelBtn': refuel(); break;
    case 'resetBtn': reset(); break;
  }
});

updateAll('');
