const listeners = new Set();
let socket;

function connect() {
  const protocol = window.location.protocol === 'http:' ? 'ws' : 'wss';
  socket = new WebSocket(`${protocol}://${window.location.host}/ws`);
  socket.onopen = () => emit({ type: 'system', from: 'CellSim', value: 'connected' });
  socket.onclose = () => {
    emit({ type: 'system', from: 'CellSim', value: 'disconnected' });
    setTimeout(connect, 3000);
  };
  socket.onmessage = async (event) => {
    const text = typeof event.data === 'string' ? event.data : await event.data.text();
    emit(JSON.parse(text));
  };
}

function emit(msg) {
  listeners.forEach((fn) => fn(msg));
}

export function broadcast(type, value) {
  const msg = { type, from: localStorage.getItem('userName') || 'Guest', value };
  if (socket?.readyState === WebSocket.OPEN) socket.send(JSON.stringify(msg));
}

export function subscribe(fn) {
  listeners.add(fn);
  return () => listeners.delete(fn);
}

connect();