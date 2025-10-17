// Speed functionality
export function SpeedModule(state) {
  return {
    randomizeSpeed() {
      const speed = Math.floor(Math.random() * 81) + 20; // 20-100 km/h
      state.updateState({ speed });
    },
    setSpeed(val) {
      const speed = Math.max(0, Math.min(120, val));
      state.updateState({ speed });
    },
    accelerate() {
      const speed = Math.min(state.getState().speed + 10, 120);
      state.updateState({ speed });
    },
    brake() {
      const speed = Math.max(state.getState().speed - 10, 0);
      state.updateState({ speed });
    }
  };
}

// Fuel functionality
export function FuelModule(state) {
  return {
    useFuel(amount = null) {
      const cur = state.getState().fuel;
      const dec = amount !== null ? amount : Math.floor(Math.random() * 17 + 4); // Use 4-20
      state.updateState({ fuel: Math.max(0, cur - dec) });
    },
    refuel() { state.updateState({ fuel: 100 }); }
  };
}

// Engine status functionality
export function EngineModule(state) {
  return {
    checkEngine() {
      const { fuel, power } = state.getState();
      state.updateState({ engine: (power ? (fuel <= 10 ? 'Low Fuel!' : 'OK') : '-') });
    }
  };
}
