// Observer module for subscription & notifications
export const Observer = (() => {
  const subscribers = [];
  return {
    subscribe(fn) { subscribers.push(fn); },
    notify(data) { subscribers.forEach(fn => fn(data)); }
  };
})();
