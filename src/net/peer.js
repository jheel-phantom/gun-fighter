import { Peer } from 'peerjs';

export function genCode() {
  const ch = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let c = '';
  for (let i = 0; i < 6; i++) c += ch[Math.floor(Math.random() * ch.length)];
  return c;
}

export function createHostPeer(code) {
  return new Peer('gf-' + code, { debug: 0 });
}

export function createGuestPeer() {
  return new Peer(undefined, { debug: 0 });
}
