import { useRef, useState, useCallback } from 'react';
import { genCode, createHostPeer, createGuestPeer } from '../net/peer.js';

export function usePeer({ onMessage, onConnOpen, onConnClose }) {
  const peerRef = useRef(null);
  const connRef = useRef(null);
  const [status, setStatus] = useState('idle'); // idle | hosting | joining | open | closed

  const send = useCallback((msg) => {
    if (connRef.current?.open) connRef.current.send(msg);
  }, []);

  const host = useCallback((code) => {
    const p = createHostPeer(code);
    peerRef.current = p;
    setStatus('hosting');

    p.on('connection', (c) => {
      connRef.current = c;
      c.on('open', () => {
        setStatus('open');
        onConnOpen?.('host', c);
      });
      c.on('data', (d) => onMessage?.(d));
      c.on('close', () => {
        setStatus('closed');
        onConnClose?.({ error: false });
      });
    });

    p.on('error', (e) => {
      if (e.type === 'unavailable-id') {
        p.destroy();
        host(genCode());
      } else {
        setStatus('closed');
      }
    });
  }, [onMessage, onConnOpen, onConnClose]);

  const join = useCallback((code) => {
    const p = createGuestPeer();
    peerRef.current = p;
    setStatus('joining');

    p.on('open', () => {
      const c = p.connect('gf-' + code, { reliable: true });
      connRef.current = c;
      c.on('open', () => {
        setStatus('open');
        onConnOpen?.('guest', c);
      });
      c.on('data', (d) => onMessage?.(d));
      c.on('close', () => {
        setStatus('closed');
        onConnClose?.({ error: false });
      });
    });

    p.on('error', () => {
      setStatus('closed');
      onConnClose?.({ error: true });
    });
  }, [onMessage, onConnOpen, onConnClose]);

  const destroy = useCallback(() => {
    peerRef.current?.destroy();
    peerRef.current = null;
    connRef.current = null;
    setStatus('idle');
  }, []);

  return { peerRef, connRef, status, send, host, join, destroy };
}
