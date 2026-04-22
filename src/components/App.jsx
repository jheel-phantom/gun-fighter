import { useState, useRef, useCallback, useEffect } from 'react';
import { usePeer } from '../hooks/usePeer.js';
import { makeGame } from '../game/state.js';
import { spawnHitFx } from '../game/physics.js';
import { TWEAK_DEFAULTS } from '../config/tweaks.js';
import { BULLET_LIFE } from '../config/constants.js';
import { playSound, initAudio } from '../audio/sounds.js';
import { genCode } from '../net/peer.js';
import { MSG } from '../net/protocol.js';

import { GameCanvas } from './GameCanvas.jsx';
import { TweaksPanel } from './TweaksPanel.jsx';
import { MenuScreen } from './screens/MenuScreen.jsx';
import { CreateScreen } from './screens/CreateScreen.jsx';
import { JoinScreen } from './screens/JoinScreen.jsx';
import { WaitingScreen } from './screens/WaitingScreen.jsx';
import { OverScreen } from './screens/OverScreen.jsx';

export function App() {
  const [screen,     setScreen]     = useState('MENU');
  const [roomCode,   setRoomCode]   = useState('');
  const [selPreset,  setSelPreset]  = useState(0);
  const [myNum,      setMyNum]      = useState(1);
  const [winner,     setWinner]     = useState(null);
  const [showTweaks, setShowTweaks] = useState(false);

  // Ref mirrors — updated synchronously in render, readable inside RAF/PeerJS callbacks
  const screenRef   = useRef('MENU');
  const myNumRef    = useRef(1);
  const roomCodeRef = useRef('');
  screenRef.current   = screen;
  myNumRef.current    = myNum;
  roomCodeRef.current = roomCode;

  // Game state refs — mutated every frame, never trigger re-renders
  const gameRef = useRef(null);
  const cfgRef  = useRef({ ...TWEAK_DEFAULTS });

  // Latest-handler pattern: stableOnMessage is stable (safe for usePeer),
  // but messageHandlerRef.current is reassigned each render for fresh state access.
  const messageHandlerRef = useRef(null);
  const stableOnMessage   = useCallback((d) => messageHandlerRef.current?.(d), []);

  const doRestartGame = useCallback(() => {
    gameRef.current = makeGame(selPreset, cfgRef.current);
    setWinner(null);
    setScreen('GAME');
  }, [selPreset]);

  const { connRef, status: connStatus, send, host, join, destroy: destroyPeer } = usePeer({
    onMessage: stableOnMessage,
    onConnOpen: (role) => {
      if (role === 'host') {
        send({ type: MSG.START, preset: selPreset, hp: cfgRef.current.maxHp });
        gameRef.current = makeGame(selPreset, cfgRef.current);
        setScreen('GAME');
      }
    },
    onConnClose: ({ error } = {}) => {
      if (error) {
        alert('Could not connect to room. Check the code and try again.');
        setScreen('JOIN');
        return;
      }
      if (screenRef.current === 'GAME' && gameRef.current && !gameRef.current.winner) {
        gameRef.current.winner = myNumRef.current;
        setWinner(myNumRef.current);
        setScreen('OVER');
      }
    },
  });

  // Always-current message handler
  messageHandlerRef.current = (d) => {
    if (!d) return;
    switch (d.type) {
      case MSG.START:
        cfgRef.current.maxHp = d.hp || cfgRef.current.maxHp;
        gameRef.current = makeGame(d.preset, cfgRef.current);
        setScreen('GAME');
        break;

      case MSG.FIRE: {
        if (!gameRef.current) return;
        const remGun = myNumRef.current === 1 ? gameRef.current.p2 : gameRef.current.p1;
        remGun.x = d.gx; remGun.y = d.gy;
        remGun.vx = d.gvx; remGun.vy = d.gvy;
        remGun.angle = d.ga;
        gameRef.current.bullets.push({
          x: d.bx, y: d.by, vx: d.bvx, vy: d.bvy,
          owner: myNumRef.current === 1 ? 2 : 1,
          life: BULLET_LIFE, dead: false, id: d.bid,
        });
        break;
      }

      case MSG.STATE: {
        if (!gameRef.current) return;
        const rg = myNumRef.current === 1 ? gameRef.current.p2 : gameRef.current.p1;
        rg.x = d.x; rg.y = d.y;
        rg.vx = d.vx; rg.vy = d.vy;
        rg.angle = d.a;
        break;
      }

      case MSG.HIT: {
        if (!gameRef.current) return;
        const myGun = myNumRef.current === 1 ? gameRef.current.p1 : gameRef.current.p2;
        myGun.hp = d.hp;
        spawnHitFx(gameRef.current.hitFx, myGun.x, myGun.y, myNumRef.current);
        playSound('hit');
        break;
      }

      case MSG.OVER:
        if (gameRef.current) {
          gameRef.current.winner = d.winner;
          setWinner(d.winner);
          setScreen('OVER');
          playSound('win');
        }
        break;

      case MSG.RESTART:
        doRestartGame();
        break;
    }
  };

  const handleHit = useCallback((w) => {
    setWinner(w);
    setScreen('OVER');
  }, []);

  const handleCreateRoom = useCallback(() => {
    initAudio();
    const code = genCode();
    setRoomCode(code);
    setMyNum(1);
    setScreen('CREATE');
    host(code);
  }, [host]);

  const handleJoinRoom = useCallback((code) => {
    initAudio();
    setRoomCode(code);
    setMyNum(2);
    setScreen('WAITING');
    join(code);
  }, [join]);

  const handleBack = useCallback(() => {
    destroyPeer();
    setScreen('MENU');
  }, [destroyPeer]);

  const handlePlayAgain = useCallback(() => {
    doRestartGame();
    send({ type: MSG.RESTART });
  }, [doRestartGame, send]);

  const handleMainMenu = useCallback(() => {
    destroyPeer();
    gameRef.current = null;
    setWinner(null);
    setScreen('MENU');
  }, [destroyPeer]);

  // T key toggles tweaks panel during game
  useEffect(() => {
    const onKey = (e) => {
      if (e.code === 'KeyT' && (screenRef.current === 'GAME' || screenRef.current === 'OVER')) {
        setShowTweaks(prev => !prev);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const isGameActive = screen === 'GAME' || screen === 'OVER';

  return (
    <div id="wrapper">
      {/* Canvas is always mounted when game is active so the RAF loop isn't reset */}
      <div
        className="game-wrapper"
        style={{ display: isGameActive ? 'flex' : 'none', position: 'relative' }}
      >
        <GameCanvas
          gameRef={gameRef}
          cfgRef={cfgRef}
          screenRef={screenRef}
          myNumRef={myNumRef}
          connRef={connRef}
          roomCodeRef={roomCodeRef}
          onHit={handleHit}
        />
        {screen === 'OVER' && (
          <OverScreen
            winner={winner}
            myNum={myNum}
            connOpen={connStatus === 'open'}
            onPlayAgain={handlePlayAgain}
            onMenu={handleMainMenu}
          />
        )}
        {showTweaks && (
          <TweaksPanel cfgRef={cfgRef} onClose={() => setShowTweaks(false)} />
        )}
      </div>

      {screen === 'MENU'    && <MenuScreen    onCreateRoom={handleCreateRoom} onJoinRoom={() => setScreen('JOIN')} />}
      {screen === 'CREATE'  && <CreateScreen  roomCode={roomCode} selPreset={selPreset} onSelPreset={setSelPreset} onBack={handleBack} />}
      {screen === 'JOIN'    && <JoinScreen    onJoin={handleJoinRoom} onBack={() => setScreen('MENU')} />}
      {screen === 'WAITING' && <WaitingScreen roomCode={roomCode} onCancel={handleBack} />}
    </div>
  );
}
