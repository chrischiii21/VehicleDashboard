// Factory for vehicle state
export function createVehicle(initialState) {
  return {
    getState() { return { ...initialState }; },
    updateState(changes) { Object.assign(initialState, changes); }
  };
}
