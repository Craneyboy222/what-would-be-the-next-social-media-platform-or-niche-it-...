import { useState, useEffect } from 'react';

export const useWebSocket = (url: string) => {
  const [socket, setSocket] = useState<WebSocket | null>(null);
  const [message, setMessage] = useState<string>('');
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    const ws = new WebSocket(url);
    ws.onopen = () => setConnected(true);
    ws.onmessage = event => setMessage(event.data);
    ws.onerror = error => console.error('WebSocket error:', error);
    ws.onclose = () => setConnected(false);

    setSocket(ws);

    return () => {
      ws.close();
    };
  }, [url]);

  const sendMessage = (msg: string) => {
    if (socket && connected) {
      socket.send(msg);
    }
  };

  return { message, sendMessage, connected };
};