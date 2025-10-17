import { renderSpeedBar } from '../components/SpeedBar.js';
import { renderFuelBar } from '../components/FuelBar.js';
import { renderEngineStatus } from '../components/EngineStatus.js';
import { renderMessage } from '../components/Message.js';

export function renderDashboard({ speed, fuel, engine, msg, power }, dashboardElem) {
  dashboardElem.innerHTML = '';
  const h2 = document.createElement('h2');
  h2.textContent = 'Simple Vehicle Dashboard';
  dashboardElem.appendChild(h2);

  dashboardElem.appendChild(renderMessage(msg));

  // Power controls
  const powerBtnWrap = document.createElement('div');
  powerBtnWrap.style.margin = '10px 0 18px';
  const powerOnBtn = document.createElement('button');
  powerOnBtn.id = 'powerOnBtn';
  powerOnBtn.textContent = 'Power ON';
  powerOnBtn.className = 'powerBtnOn';
  powerOnBtn.disabled = !!power;
  powerBtnWrap.appendChild(powerOnBtn);

  const powerOffBtn = document.createElement('button');
  powerOffBtn.id = 'powerOffBtn';
  powerOffBtn.textContent = 'Power OFF';
  powerOffBtn.className = 'powerBtnOff';
  powerOffBtn.disabled = !power;
  powerBtnWrap.appendChild(powerOffBtn);

  dashboardElem.appendChild(powerBtnWrap);

  // Engine
  const engineDiv = document.createElement('div');
  engineDiv.className = 'status';
  engineDiv.appendChild(renderEngineStatus(engine, power));
  dashboardElem.appendChild(engineDiv);

  const speedDiv = document.createElement('div');
  speedDiv.className = 'status';
  speedDiv.innerHTML = `Speed: <span id="speedNum">${speed}</span> km/h`;
  dashboardElem.appendChild(speedDiv);

  const speedBarWrap = document.createElement('div');
  speedBarWrap.className = 'bar-wrap';
  speedBarWrap.appendChild(renderSpeedBar(speed));
  dashboardElem.appendChild(speedBarWrap);

  const fuelDiv = document.createElement('div');
  fuelDiv.className = 'status';
  fuelDiv.innerHTML = `Fuel: <span id="fuelNum">${fuel}</span>%`;
  dashboardElem.appendChild(fuelDiv);

  const fuelBarWrap = document.createElement('div');
  fuelBarWrap.className = 'bar-wrap';
  fuelBarWrap.appendChild(renderFuelBar(fuel));
  dashboardElem.appendChild(fuelBarWrap);

  // Action Buttons
  function makeBtn(id, txt, disabled = false) {
    const btn = document.createElement('button');
    btn.id = id;
    btn.textContent = txt;
    btn.disabled = disabled;
    return btn;
  }
  const controlsDiv = document.createElement('div');
  controlsDiv.appendChild(makeBtn('driveBtn', 'Simulate Drive', !power));
  controlsDiv.appendChild(makeBtn('accelerateBtn', 'Accelerate', !power));
  controlsDiv.appendChild(makeBtn('brakeBtn', 'Brake', !power || speed === 0));
  controlsDiv.appendChild(makeBtn('refuelBtn', 'Refuel', !power || fuel >= 100));
  controlsDiv.appendChild(makeBtn('resetBtn', 'Reset'));
  dashboardElem.appendChild(controlsDiv);
}
