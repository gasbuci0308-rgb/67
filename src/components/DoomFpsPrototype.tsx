import React, { useEffect, useRef, useState, useCallback } from 'react';
import {
  Crosshair,
  Flashlight,
  RotateCcw,
  Volume2,
  VolumeX,
  Play,
  Pause,
  ShieldAlert,
  FileCheck,
  Award,
  Skull,
  Maximize2,
  Minimize2
} from 'lucide-react';
import { soundEngine } from '../audio/soundEngine';
import { createPixelSprites, PixelSpriteKey } from '../game/pixelSprites';
import { GAME_CONCEPT } from '../data/gddData';
import { unlockArchiveByPickup, unlockVictoryArchives } from '../utils/archiveUnlocks';

type GamePhase = 1 | 2 | 3 | 4 | 5 | 6 | 7;
type ScreenState = 'TITLE' | 'TRANSITION' | 'PLAYING' | 'PAUSED' | 'VICTORY' | 'GAMEOVER';
type WeaponId = 'pistol' | 'knife';

interface WeaponDef {
  id: WeaponId;
  slot: number;
  name: string;
  caliber: string;
  damage: number;
  pellets: number;
  spread: number;
  fireRate: number;
  magSize: number;
  recoil: number;
  noiseRadius: number;
}

const WEAPONS: Record<WeaponId, WeaponDef> = {
  pistol: {
    id: 'pistol',
    slot: 1,
    name: 'Ballester-Molina',
    caliber: '.45 ACP',
    damage: 42,
    pellets: 1,
    spread: 0.014,
    fireRate: 0.32,
    magSize: 7,
    recoil: 10,
    noiseRadius: 5.5
  },
  knife: {
    id: 'knife',
    slot: 2,
    name: 'Cuchillo Tramontina',
    caliber: 'Acero Inox',
    damage: 48,
    pellets: 1,
    spread: 0,
    fireRate: 0.38,
    magSize: 0,
    recoil: 16,
    noiseRadius: 0
  }
};

type SpriteKind =
  | 'patota'
  | 'silenciado'
  | 'ojo'
  | 'falcon'
  | 'evidence'
  | 'battery'
  | 'ammo'
  | 'prisoner';

interface WorldSprite {
  id: string;
  kind: SpriteKind;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  alive: boolean;
  alerted: boolean;
  attackCooldown: number;
  patrolDir: number;
  originX: number;
  originY: number;
  label: string;
  lore?: string;
  collected?: boolean;
  rescued?: boolean;
  hitFlash: number;
}

interface PhaseConfig {
  phase: GamePhase;
  year: string;
  title: string;
  subtitle: string;
  outdoor: boolean;
  map: number[][];
  startX: number;
  startY: number;
  startAngle: number;
  exitX: number;
  exitY: number;
  unlockAllWeapons: boolean;
  sprites: Omit<WorldSprite, 'hitFlash'>[];
  introMessage: string;
  transitionTitle: string;
  transitionLore: string;
}

const PHASE_MAPS: Record<GamePhase, PhaseConfig> = {
  1: {
    phase: 1,
    year: 'SEPT. 1976',
    title: 'FASE 1 · LA NOCHE DE LOS LÁPICES (LA PLATA)',
    subtitle: 'Recuperá las 3 pruebas estudiantiles entre las calles cortadas y ganá el refugio de Diagonal 74',
    outdoor: true,
    startX: 1.5,
    startY: 7.5,
    startAngle: 0,
    exitX: 14.5,
    exitY: 7.5,
    unlockAllWeapons: false,
    introMessage:
      'La Plata, 16 de septiembre de 1976. Juntá el petitorio, las credenciales y el croquis antes de llegar al refugio.',
    transitionTitle: 'ACTA 01 · LA NOCHE DE LOS LÁPICES',
    transitionLore:
      'Madrugada del 16 de septiembre de 1976 en La Plata. Siete meses después de la desaparición de Lucía, Martín Sosa viaja al casco urbano bajo lluvia cuando grupos de tareas irrumpen en casas y colegios para secuestrar a los estudiantes secundarios que reclamaron por el Boleto Estudiantil. Hay que rescatar los petitorios y carnets antes de que la patota borre cada rastro.',
    map: [
      [12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 13],
      [12, 0, 0, 0, 12, 0, 0, 0, 0, 0, 13, 0, 0, 0, 0, 13],
      [12, 0, 12, 0, 12, 0, 7, 0, 0, 0, 0, 0, 13, 0, 0, 13],
      [12, 0, 12, 0, 0, 0, 0, 0, 13, 0, 0, 0, 13, 7, 0, 13],
      [12, 0, 0, 0, 12, 0, 0, 0, 13, 0, 7, 0, 0, 0, 0, 13],
      [12, 7, 0, 12, 12, 0, 13, 0, 0, 0, 0, 0, 13, 13, 0, 13],
      [12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13],
      [12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 13],
      [12, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 7, 0, 0, 0, 13],
      [12, 0, 0, 0, 0, 0, 0, 13, 0, 0, 0, 0, 0, 0, 0, 13],
      [12, 7, 0, 12, 12, 0, 0, 13, 0, 0, 13, 13, 0, 7, 0, 13],
      [12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13],
      [12, 0, 12, 0, 7, 0, 0, 0, 0, 13, 0, 0, 0, 13, 0, 13],
      [12, 0, 0, 0, 0, 0, 13, 0, 0, 13, 0, 7, 0, 13, 0, 13],
      [12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13],
      [12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 13]
    ],
    sprites: [
      {
        id: 'ev-lap-1',
        kind: 'evidence',
        x: 3.5,
        y: 2.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 3.5,
        originY: 2.5,
        label: 'Petitorio Boleto Estudiantil Secundario',
        lore: 'Pliego original con cientos de firmas de secundarios platenses pidiendo el boleto gratuito antes del operativo nocturno.',
        collected: false
      },
      {
        id: 'ev-lap-2',
        kind: 'evidence',
        x: 13.5,
        y: 1.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 13.5,
        originY: 1.5,
        label: 'Credenciales y Cuadernos Escolares',
        lore: 'Carpetas de Bellas Artes y lápices caídos junto al portón escolar tras el paso de los autos sin patente.',
        collected: false
      },
      {
        id: 'ev-lap-3',
        kind: 'evidence',
        x: 11.5,
        y: 14.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 11.5,
        originY: 14.5,
        label: 'Croquis de Retenes (Diagonal 74)',
        lore: 'Plano escolar trazado a lápiz con los retenes de Plaza Moreno y una nota pidiendo no olvidar sus nombres.',
        collected: false
      },
      {
        id: 'ammo-0',
        kind: 'ammo',
        x: 5.5,
        y: 11.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 5.5,
        originY: 11.5,
        label: 'Munición .45 ACP',
        collected: false
      },
      {
        id: 'bat-0',
        kind: 'battery',
        x: 7.5,
        y: 6.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 7.5,
        originY: 6.5,
        label: 'Pila Eveready',
        collected: false
      },
      {
        id: 'falcon-0',
        kind: 'falcon',
        x: 9.5,
        y: 7.5,
        hp: 210,
        maxHp: 210,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 9.5,
        originY: 7.5,
        label: 'Ford Falcon Verde (Operativo La Plata)'
      },
      {
        id: 'pat-lap-1',
        kind: 'patota',
        x: 5.5,
        y: 3.5,
        hp: 85,
        maxHp: 85,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 5.5,
        originY: 3.5,
        label: 'Patota Nocturna (Escuela)'
      },
      {
        id: 'pat-lap-2',
        kind: 'patota',
        x: 5.5,
        y: 13.5,
        hp: 85,
        maxHp: 85,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: -1,
        originX: 5.5,
        originY: 13.5,
        label: 'Centinela de Diagonal'
      },
      {
        id: 'pat-lap-3',
        kind: 'patota',
        x: 12.5,
        y: 6.5,
        hp: 90,
        maxHp: 90,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 12.5,
        originY: 6.5,
        label: 'Custodia de Esquina'
      }
    ]
  },
  2: {
    phase: 2,
    year: '1977',
    title: 'FASE 2 · IMPRENTA CLANDESTINA (AVELLANEDA)',
    subtitle: 'Recuperá las 3 planchas y documentos sin alertar a la patota',
    outdoor: false,
    startX: 1.5,
    startY: 1.5,
    startAngle: 0,
    exitX: 14.5,
    exitY: 13.5,
    unlockAllWeapons: false,
    introMessage:
      'Avellaneda, 02:30 hs. Infiltrate entre las prensas, juntá las 3 pruebas y bajá por la compuerta trasera.',
    transitionTitle: 'ACTA 02 · EL APAGÓN EN AVELLANEDA',
    transitionLore:
      'Marzo de 1977. Seis meses después de la noche de La Plata, Martín Sosa sigue bajando al subsuelo bajo el depósito textil de Avellaneda con las credenciales estudiantiles en su morral. Afuera la patota corta la calle Pavón; adentro quedan las matrices de plomo todavía tibias con los nombres de los desaparecidos.',
    map: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 2, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 1],
      [1, 0, 2, 0, 2, 0, 3, 3, 3, 0, 2, 0, 2, 2, 0, 1],
      [1, 0, 2, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 2, 0, 1],
      [1, 0, 0, 0, 1, 0, 0, 0, 1, 1, 0, 2, 0, 0, 0, 1],
      [1, 2, 2, 0, 1, 0, 2, 0, 0, 1, 0, 2, 2, 0, 1, 1],
      [1, 0, 0, 0, 0, 0, 2, 0, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 3, 3, 0, 1, 1, 0, 1, 1, 0, 3, 3, 0, 0, 1],
      [1, 0, 3, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 2, 1],
      [1, 0, 0, 0, 2, 2, 0, 0, 0, 2, 2, 0, 0, 0, 2, 1],
      [1, 1, 0, 1, 1, 0, 0, 3, 0, 0, 1, 1, 0, 1, 1, 1],
      [1, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 2, 2, 0, 2, 0, 0, 0, 2, 0, 2, 2, 0, 0, 1],
      [1, 0, 0, 0, 0, 2, 0, 0, 0, 2, 0, 0, 0, 0, 4, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ],
    sprites: [
      {
        id: 'ev-1',
        kind: 'evidence',
        x: 7.5,
        y: 3.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 7.5,
        originY: 3.5,
        label: 'Planchas de Imprenta "Voz Obrera"',
        lore: 'Planchas de plomo todavía tibias. Llevan grabadas las denuncias por los delegados secuestrados en las fábricas del sur.',
        collected: false
      },
      {
        id: 'ev-2',
        kind: 'evidence',
        x: 1.5,
        y: 12.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 1.5,
        originY: 12.5,
        label: 'Volantes Democráticos Clandestinos',
        lore: 'Resmas impresas de madrugada bajo el título "Aparición con vida". Deben distribuirse en los buzones barriales antes del alba.',
        collected: false
      },
      {
        id: 'ev-3',
        kind: 'evidence',
        x: 14.5,
        y: 2.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 14.5,
        originY: 2.5,
        label: 'Nómina de Delegados Fabriles',
        lore: 'Cuaderno oculto tras las bobinas con fechas exactas de allanamientos y números de móviles verdes sin patente.',
        collected: false
      },
      {
        id: 'ammo-1',
        kind: 'ammo',
        x: 10.5,
        y: 8.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 10.5,
        originY: 8.5,
        label: 'Munición .45 ACP',
        collected: false
      },
      {
        id: 'bat-1',
        kind: 'battery',
        x: 5.5,
        y: 8.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 5.5,
        originY: 8.5,
        label: 'Pila Eveready',
        collected: false
      },
      {
        id: 'pat-1',
        kind: 'patota',
        x: 8.5,
        y: 6.5,
        hp: 95,
        maxHp: 95,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 8.5,
        originY: 6.5,
        label: 'Operativo Grupo de Tareas'
      },
      {
        id: 'pat-2',
        kind: 'patota',
        x: 6.5,
        y: 11.5,
        hp: 95,
        maxHp: 95,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: -1,
        originX: 6.5,
        originY: 11.5,
        label: 'Centinela Parapolicial'
      }
    ]
  },
  3: {
    phase: 3,
    year: '1978',
    title: 'FASE 3 · SÓTANO DEL CENTRO CLANDESTINO',
    subtitle: 'Recuperá las 2 pruebas del sótano, rescatá a Morales en Celda A-3 y escapá',
    outdoor: false,
    startX: 1.5,
    startY: 1.5,
    startAngle: 0,
    exitX: 14.5,
    exitY: 1.5,
    unlockAllWeapons: false,
    introMessage:
      'El sótano respira miedo. Juntá las 2 pruebas, frená a El Silenciado con la linterna, rescatá a Morales y ganá la salida.',
    transitionTitle: 'ACTA 03 · DESCENSO AL SÓTANO CLANDESTINO',
    transitionLore:
      'Mayo de 1978. Los desagües conducen bajo un edificio oficial en Zona Norte. Martín reconoce el zumbido de 50 Hz y las paredes húmedas donde todavía puede quedar Morales —el único enlace que vio con vida a varios compañeros antes de los traslados nocturnos—. En la penumbra, el miedo empieza a tomar cuerpo.',
    map: [
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 0, 0, 0, 5, 0, 0, 0, 0, 0, 5, 0, 0, 0, 4, 1],
      [1, 0, 3, 0, 5, 0, 1, 1, 1, 0, 5, 0, 3, 0, 0, 1],
      [1, 0, 3, 0, 0, 0, 0, 0, 1, 0, 0, 0, 3, 1, 0, 1],
      [1, 0, 0, 0, 1, 1, 0, 0, 1, 0, 1, 0, 0, 0, 0, 1],
      [1, 5, 5, 0, 1, 0, 0, 0, 0, 0, 1, 5, 5, 0, 1, 1],
      [1, 0, 0, 0, 0, 0, 3, 3, 0, 0, 0, 0, 0, 0, 0, 1],
      [1, 0, 1, 0, 1, 0, 3, 0, 0, 1, 0, 1, 0, 1, 0, 1],
      [1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 1, 0, 0, 0, 1],
      [1, 0, 0, 0, 5, 5, 0, 0, 0, 0, 0, 0, 0, 5, 0, 1],
      [1, 3, 3, 0, 5, 0, 0, 1, 1, 0, 3, 3, 0, 5, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 3, 0, 0, 0, 1],
      [1, 0, 1, 1, 0, 1, 1, 0, 1, 0, 0, 0, 0, 1, 0, 1],
      [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
      [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
    ],
    sprites: [
      {
        id: 'pris-1',
        kind: 'prisoner',
        x: 12.5,
        y: 12.5,
        hp: 100,
        maxHp: 100,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 12.5,
        originY: 12.5,
        label: 'Compañero Morales (Celda A-3)',
        lore: 'Morales sobrevivió tres semanas en el sótano memorizando los nombres de la cadena de mando para entregarlos a la prensa.',
        rescued: false
      },
      {
        id: 'ev-4',
        kind: 'evidence',
        x: 2.5,
        y: 13.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 2.5,
        originY: 13.5,
        label: 'Libro de Actas del Sótano',
        lore: 'Registro encuadernado en tela roja con ingresos clandestinos sin orden judicial, horarios de guardia y destinos de traslado.',
        collected: false
      },
      {
        id: 'ev-2b',
        kind: 'evidence',
        x: 7.5,
        y: 3.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 7.5,
        originY: 3.5,
        label: 'Nómina de Traslados Nocturnos',
        lore: 'Hoja sellada por la guardia nocturna detallando dieciocho traslados secretos realizados en camiones sin expediente.',
        collected: false
      },
      {
        id: 'ev-sot-3',
        kind: 'evidence',
        x: 3.5,
        y: 8.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 3.5,
        originY: 8.5,
        label: 'Informe Médico de Cautiverio',
        lore: 'Parte interno sobre condiciones sanitarias en celdas de aislamiento.',
        collected: false
      },
      {
        id: 'ev-sot-4',
        kind: 'evidence',
        x: 11.5,
        y: 9.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 11.5,
        originY: 9.5,
        label: 'Plano Eléctrico del Subsuelo',
        lore: 'Esquema de conexiones y tableros de control ocultos bajo el edificio.',
        collected: false
      },
      {
        id: 'ammo-2',
        kind: 'ammo',
        x: 6.5,
        y: 4.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 6.5,
        originY: 4.5,
        label: 'Caja de Cartuchos .45 ACP',
        collected: false
      },
      {
        id: 'bat-2',
        kind: 'battery',
        x: 7.5,
        y: 8.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 7.5,
        originY: 8.5,
        label: 'Pila Eveready',
        collected: false
      },
      {
        id: 'sil-1',
        kind: 'silenciado',
        x: 9.5,
        y: 6.5,
        hp: 135,
        maxHp: 135,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 9.5,
        originY: 6.5,
        label: 'El Silenciado'
      },
      {
        id: 'ojo-1',
        kind: 'ojo',
        x: 5.5,
        y: 11.5,
        hp: 115,
        maxHp: 115,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 5.5,
        originY: 11.5,
        label: 'El Ojo Estático'
      }
    ]
  },
  4: {
    phase: 4,
    year: 'JUNIO 1978',
    title: 'FASE 4 · AVENIDA CORRIENTES Y EL OBELISCO',
    subtitle: 'Recuperá el dossier SIDE con tu Ballester-Molina o el Tramontina y llegá a la Confitería Segura',
    outdoor: true,
    startX: 1.5,
    startY: 7.5,
    startAngle: 0,
    exitX: 14.5,
    exitY: 7.5,
    unlockAllWeapons: true,
    introMessage:
      'Avenida Corrientes bajo toque de queda. Cuidá cada bala .45 ACP o cortá en sigilo con el Tramontina: cada disparo atrae refuerzos.',
    transitionTitle: 'ACTA 04 · LA MÁSCARA DEL MUNDIAL 78',
    transitionLore:
      'Junio de 1978. Mientras los parlantes celebran los goles del Mundial entre vidrieras cerradas, Martín emerge por Avenida Corrientes con el abrigo empapado y el morral lleno de actas. Los Ford Falcon verdes cierran las esquinas rumbo al Obelisco; hay que abrir paso hasta la confitería segura y el último tramo hacia la emisora oficial.',
    map: [
      [6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6],
      [6, 0, 0, 0, 6, 0, 0, 0, 0, 0, 6, 0, 0, 0, 0, 6],
      [6, 0, 0, 0, 0, 0, 7, 0, 0, 0, 0, 0, 7, 0, 0, 6],
      [6, 0, 6, 0, 0, 0, 0, 0, 0, 7, 0, 0, 0, 0, 6, 6],
      [6, 0, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6],
      [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6],
      [6, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 7, 0, 0, 0, 6],
      [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 6],
      [6, 0, 0, 7, 0, 0, 0, 0, 0, 0, 0, 7, 0, 0, 0, 6],
      [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6],
      [6, 0, 6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 6],
      [6, 0, 6, 0, 0, 7, 0, 0, 0, 7, 0, 0, 6, 0, 0, 6],
      [6, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 6, 0, 0, 6],
      [6, 0, 0, 0, 6, 0, 0, 0, 0, 0, 6, 0, 0, 0, 0, 6],
      [6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6],
      [6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6, 6]
    ],
    sprites: [
      {
        id: 'falcon-1',
        kind: 'falcon',
        x: 9.5,
        y: 7.5,
        hp: 340,
        maxHp: 340,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 9.5,
        originY: 7.5,
        label: 'Ford Falcon Verde (Retén)'
      },
      {
        id: 'ev-5',
        kind: 'evidence',
        x: 8.5,
        y: 5.2,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 8.5,
        originY: 5.2,
        label: 'Dossier SIDE de Prensa Extranjera',
        lore: 'Carpeta sellada con fotografías de retenes clandestinos y cables diplomáticos interceptados, listos para filtrarse fuera del país.',
        collected: false
      },
      {
        id: 'ev-corr-2',
        kind: 'evidence',
        x: 3.5,
        y: 3.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 3.5,
        originY: 3.5,
        label: 'Parte de Tránsito y Toque de Queda',
        lore: 'Ordenanza de restricción peatonal en avenidas céntricas.',
        collected: false
      },
      {
        id: 'ev-corr-3',
        kind: 'evidence',
        x: 12.5,
        y: 3.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 12.5,
        originY: 3.5,
        label: 'Lista de Teatros y Librerías Censuradas',
        lore: 'Registro de locales intervenidos en Corrientes.',
        collected: false
      },
      {
        id: 'ev-corr-4',
        kind: 'evidence',
        x: 3.5,
        y: 12.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 3.5,
        originY: 12.5,
        label: 'Credencial de Periodista Extranjero',
        lore: 'Pase de prensa acreditado para cubrir el Mundial.',
        collected: false
      },
      {
        id: 'ev-corr-5',
        kind: 'evidence',
        x: 12.5,
        y: 12.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 12.5,
        originY: 12.5,
        label: 'Comunicado de la Resistencia en QTH',
        lore: 'Volante clandestino distribuido en quioscos cerrados.',
        collected: false
      },
      {
        id: 'ammo-3',
        kind: 'ammo',
        x: 4.5,
        y: 4.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 4.5,
        originY: 4.5,
        label: 'Munición .45 ACP',
        collected: false
      },
      {
        id: 'pat-3',
        kind: 'patota',
        x: 6.5,
        y: 9.5,
        hp: 115,
        maxHp: 115,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 6.5,
        originY: 9.5,
        label: 'Patrulla de Toque de Queda'
      },
      {
        id: 'pat-4',
        kind: 'patota',
        x: 11.5,
        y: 4.5,
        hp: 115,
        maxHp: 115,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: -1,
        originX: 11.5,
        originY: 4.5,
        label: 'Custodia de Avenida'
      },
      {
        id: 'sil-2',
        kind: 'silenciado',
        x: 12.5,
        y: 10.5,
        hp: 145,
        maxHp: 145,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 12.5,
        originY: 10.5,
        label: 'El Silenciado (Bruma Urbana)'
      }
    ]
  },
  5: {
    phase: 5,
    year: 'MUNDIAL 78',
    title: 'FASE 5 · PLANTA TV 78 Y CENSURA OFICIAL',
    subtitle: 'Infiltración en el centro de emisión del Mundial 78 bajo asedio militar y censura (Alta Dificultad)',
    outdoor: true,
    startX: 1.5,
    startY: 7.5,
    startAngle: 0,
    exitX: 14.5,
    exitY: 7.5,
    unlockAllWeapons: true,
    introMessage:
      'Planta TV 78, 25 de junio de 1978. Superá el cordón militar, neutraliza a los censores y asegura las cintas maestras.',
    transitionTitle: 'ACTA 05 · LA PANTALLA Y LA CENSURA',
    transitionLore:
      '25 de junio de 1978. Mientras las calles celebran la final del Mundial, la planta de transmisión oficial emite cadenas y recorta imágenes. Martín y Morales deben vulnerar el doble retén militar para filtrar la verdad al exterior.',
    map: [
      [10, 10, 10, 10, 10, 10, 10, 9, 9, 9, 9, 9, 9, 9, 9, 9],
      [10, 0, 0, 7, 7, 0, 0, 9, 0, 11, 0, 11, 0, 0, 0, 9],
      [10, 0, 7, 0, 0, 7, 0, 9, 0, 11, 0, 11, 7, 11, 0, 9],
      [10, 0, 7, 0, 7, 7, 0, 0, 0, 11, 0, 0, 0, 11, 0, 9],
      [10, 0, 0, 0, 0, 7, 0, 9, 0, 0, 0, 9, 0, 7, 0, 9],
      [10, 7, 0, 10, 10, 0, 0, 9, 9, 0, 9, 9, 9, 0, 9, 9],
      [10, 0, 0, 0, 0, 0, 7, 0, 0, 7, 0, 0, 0, 0, 0, 9],
      [10, 0, 7, 0, 0, 0, 0, 9, 0, 0, 11, 11, 0, 0, 8, 9],
      [10, 0, 0, 7, 0, 7, 0, 9, 0, 0, 11, 11, 0, 7, 0, 9],
      [10, 7, 0, 0, 0, 0, 0, 9, 0, 7, 0, 0, 0, 9, 0, 9],
      [10, 7, 0, 10, 10, 0, 0, 9, 9, 0, 9, 9, 0, 9, 0, 9],
      [10, 0, 0, 0, 0, 7, 0, 0, 0, 0, 0, 7, 0, 0, 0, 9],
      [10, 0, 7, 0, 7, 0, 0, 9, 0, 11, 0, 0, 0, 11, 0, 9],
      [10, 0, 0, 7, 7, 0, 0, 9, 0, 11, 0, 11, 0, 11, 0, 9],
      [10, 0, 0, 0, 0, 0, 7, 9, 0, 0, 0, 0, 0, 0, 0, 9],
      [10, 10, 10, 10, 10, 10, 10, 9, 9, 9, 9, 9, 9, 9, 9, 9]
    ],
    sprites: [
      {
        id: 'ev-6',
        kind: 'evidence',
        x: 5.5,
        y: 2.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 5.5,
        originY: 2.5,
        label: 'Planilla de Retenes del Perímetro',
        lore: 'Órdenes de bloqueo alrededor de la planta TV 78.',
        collected: false
      },
      {
        id: 'ev-7',
        kind: 'evidence',
        x: 14.5,
        y: 1.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 14.5,
        originY: 1.5,
        label: 'Cinta Maestra de Censura TV 78',
        lore: 'Directiva confidencial de censura televisiva.',
        collected: false
      },
      {
        id: 'ev-8',
        kind: 'evidence',
        x: 12.5,
        y: 14.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 12.5,
        originY: 14.5,
        label: 'Registro de Frecuencias de Emisión',
        lore: 'Parte técnico de cabina y frecuencias auxiliares.',
        collected: false
      },
      {
        id: 'ev-tv-4',
        kind: 'evidence',
        x: 3.5,
        y: 3.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 3.5,
        originY: 3.5,
        label: 'Directiva de Enlace Satelital',
        lore: 'Protocolo de transmisión internacional del canal oficial.',
        collected: false
      },
      {
        id: 'ev-tv-5',
        kind: 'evidence',
        x: 11.5,
        y: 2.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 11.5,
        originY: 2.5,
        label: 'Memorándum de Apagón Programado',
        lore: 'Instrucciones para cortar luz en zonas de protesta durante partidos.',
        collected: false
      },
      {
        id: 'ev-tv-6',
        kind: 'evidence',
        x: 8.5,
        y: 12.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 8.5,
        originY: 12.5,
        label: 'Credencial de Productor de Canal 7',
        lore: 'Pase autorizado de sala de máquinas y edición.',
        collected: false
      },
      {
        id: 'ammo-4',
        kind: 'ammo',
        x: 2.5,
        y: 13.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 2.5,
        originY: 13.5,
        label: 'Munición .45 ACP',
        collected: false
      },
      {
        id: 'bat-4',
        kind: 'battery',
        x: 8.5,
        y: 8.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 8.5,
        originY: 8.5,
        label: 'Pila Eveready',
        collected: false
      },
      {
        id: 'falcon-2',
        kind: 'falcon',
        x: 4.5,
        y: 7.5,
        hp: 360,
        maxHp: 360,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 4.5,
        originY: 7.5,
        label: 'Ford Falcon Verde (Retén Alpha)'
      },
      {
        id: 'falcon-3',
        kind: 'falcon',
        x: 11.5,
        y: 4.5,
        hp: 360,
        maxHp: 360,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: -1,
        originX: 11.5,
        originY: 4.5,
        label: 'Ford Falcon Verde (Retén Beta)'
      },
      {
        id: 'pat-5',
        kind: 'patota',
        x: 5.5,
        y: 11.5,
        hp: 140,
        maxHp: 140,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 5.5,
        originY: 11.5,
        label: 'Centinela de Retén Norte'
      },
      {
        id: 'pat-6',
        kind: 'patota',
        x: 10.5,
        y: 6.5,
        hp: 140,
        maxHp: 140,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: -1,
        originX: 10.5,
        originY: 6.5,
        label: 'Custodia de Cabina TV 78'
      },
      {
        id: 'pat-7',
        kind: 'patota',
        x: 7.5,
        y: 3.5,
        hp: 140,
        maxHp: 140,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 7.5,
        originY: 3.5,
        label: 'Infantería de Asalto'
      },
      {
        id: 'ojo-2',
        kind: 'ojo',
        x: 10.5,
        y: 3.5,
        hp: 160,
        maxHp: 160,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 10.5,
        originY: 3.5,
        label: 'El Ojo Estático (Señal Oficial)'
      },
      {
        id: 'sil-3',
        kind: 'silenciado',
        x: 10.5,
        y: 12.5,
        hp: 180,
        maxHp: 180,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 10.5,
        originY: 12.5,
        label: 'El Silenciado (Transmisores)'
      }
    ]
  },
  6: {
    phase: 6,
    year: '1982',
    title: 'FASE 6 · PLAZA DE MAYO Y LAS RONDAS',
    subtitle: 'Recuperá el Cassette de Mercedes Sosa y evade a múltiples agentes y entidades (Alta Dificultad)',
    outdoor: true,
    startX: 1.5,
    startY: 7.5,
    startAngle: 0,
    exitX: 14.5,
    exitY: 7.5,
    unlockAllWeapons: true,
    introMessage:
      'Plaza de Mayo, 1982. Laberinto de agentes encubiertos, patrullas y sombras acechando la vigilia.',
    transitionTitle: 'ACTA 06 · LAS RONDAS DE PLAZA DE MAYO',
    transitionLore:
      'Año 1982. El conflicto de Malvinas en la superficie y la represión latente. La plaza está cercada por agentes de inteligencia de civil y entidades espectrales que buscan quebrar la resistencia.',
    map: [
      [12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 13],
      [12, 0, 0, 12, 12, 0, 0, 0, 0, 0, 13, 0, 12, 12, 0, 13],
      [12, 0, 12, 0, 12, 0, 7, 0, 13, 0, 0, 0, 13, 0, 0, 13],
      [12, 0, 12, 0, 0, 0, 0, 0, 13, 0, 12, 0, 13, 7, 0, 13],
      [12, 0, 0, 0, 12, 0, 0, 0, 13, 0, 7, 0, 0, 0, 0, 13],
      [12, 7, 0, 12, 12, 0, 13, 0, 0, 0, 0, 0, 13, 13, 0, 13],
      [12, 0, 0, 12, 0, 0, 0, 0, 0, 0, 12, 0, 0, 12, 0, 13],
      [12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 13],
      [12, 0, 0, 7, 0, 0, 12, 0, 0, 12, 0, 7, 0, 0, 0, 13],
      [12, 0, 0, 0, 0, 0, 0, 13, 0, 0, 0, 0, 0, 0, 0, 13],
      [12, 7, 0, 12, 12, 0, 0, 13, 0, 0, 13, 13, 0, 7, 0, 13],
      [12, 0, 12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 12, 0, 13],
      [12, 0, 12, 0, 7, 0, 0, 0, 0, 13, 0, 0, 0, 13, 0, 13],
      [12, 0, 0, 12, 0, 0, 13, 0, 0, 13, 0, 7, 12, 13, 0, 13],
      [12, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 13],
      [12, 12, 12, 12, 12, 12, 12, 13, 13, 13, 13, 13, 13, 13, 13, 13]
    ],
    sprites: [
      {
        id: 'ev-easter-1',
        kind: 'evidence',
        x: 7.5,
        y: 7.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 7.5,
        originY: 7.5,
        label: 'Cassette de Mercedes Sosa (Gracias a la Vida)',
        lore: 'Huevo de Pascua I: Cinta clandestina con la voz de Mercedes Sosa.',
        collected: false
      },
      {
        id: 'ev-pmajo-2',
        kind: 'evidence',
        x: 2.5,
        y: 2.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 2.5,
        originY: 2.5,
        label: 'Informe de Inteligencia sobre las Madres',
        lore: 'Reporte de seguimiento de rondas en Plaza de Mayo.',
        collected: false
      },
      {
        id: 'ev-pmajo-3',
        kind: 'evidence',
        x: 13.5,
        y: 2.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 13.5,
        originY: 2.5,
        label: 'Parte de Operaciones Malvinas',
        lore: 'Documento sobre la manipulación informativa del conflicto.',
        collected: false
      },
      {
        id: 'ev-pmajo-4',
        kind: 'evidence',
        x: 2.5,
        y: 13.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 2.5,
        originY: 13.5,
        label: 'Volante de la Multipartidaria',
        lore: 'Convocatoria opositora exigiendo fin de la dictadura.',
        collected: false
      },
      {
        id: 'ev-pmajo-5',
        kind: 'evidence',
        x: 13.5,
        y: 13.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 13.5,
        originY: 13.5,
        label: 'Credencial de Prensa de Corresponsal',
        lore: 'Acreditación internacional para reportar las vigilias.',
        collected: false
      },
      {
        id: 'ev-pmajo-6',
        kind: 'evidence',
        x: 7.5,
        y: 2.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 7.5,
        originY: 2.5,
        label: 'Pancarta de Reclamo por Desaparecidos',
        lore: 'Tela pintada a mano con nombres y rostros de víctimas.',
        collected: false
      },
      {
        id: 'ev-pmajo-7',
        kind: 'evidence',
        x: 7.5,
        y: 13.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 7.5,
        originY: 13.5,
        label: 'Acta de Vigilia en la Pirámide',
        lore: 'Registro de asistencia a las rondas de los jueves.',
        collected: false
      },
      {
        id: 'ammo-5',
        kind: 'ammo',
        x: 3.5,
        y: 3.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 3.5,
        originY: 3.5,
        label: 'Munición .45 ACP',
        collected: false
      },
      {
        id: 'pat-carancho-1',
        kind: 'patota',
        x: 11.5,
        y: 11.5,
        hp: 150,
        maxHp: 150,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 11.5,
        originY: 11.5,
        label: 'El Carancho de Inteligencia A'
      },
      {
        id: 'pat-carancho-2',
        kind: 'patota',
        x: 4.5,
        y: 12.5,
        hp: 150,
        maxHp: 150,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: -1,
        originX: 4.5,
        originY: 12.5,
        label: 'El Carancho de Inteligencia B'
      },
      {
        id: 'zorro-1',
        kind: 'silenciado',
        x: 12.5,
        y: 3.5,
        hp: 160,
        maxHp: 160,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 12.5,
        originY: 3.5,
        label: 'El Zorro Gris (Fantasma Callejero)'
      }
    ]
  },
  7: {
    phase: 7,
    year: '10 DIC 1983',
    title: 'FASE 7 · AVENIDA DE MAYO (DEMOCRACIA)',
    subtitle: 'Recuperá el Sable Corvo de San Martín enfrentando la resistencia final del aparato (Alta Dificultad)',
    outdoor: true,
    startX: 1.5,
    startY: 7.5,
    startAngle: 0,
    exitX: 14.5,
    exitY: 7.5,
    unlockAllWeapons: true,
    introMessage:
      'Buenos Aires, 10 de diciembre de 1983. Última prueba antes de la libertad. Enfrentá a las unidades de élite remanentes.',
    transitionTitle: 'EPÍLOGO 07 · EL ÚLTIMO BASTIÓN DE LA NOCHE',
    transitionLore:
      'A pesar de la asunción democrática, células reacias del aparato represivo intentan sabotear la entrega de archivos en Avenida de Mayo. Hay que abrirse paso con plomo y acero hasta la reliquia final.',
    map: [
      [10, 10, 10, 10, 10, 10, 10, 1, 1, 1, 1, 1, 1, 1, 1, 10],
      [10, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 10],
      [10, 0, 1, 0, 1, 0, 8, 0, 1, 0, 1, 0, 1, 0, 0, 10],
      [10, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 8, 0, 10],
      [10, 0, 0, 1, 1, 0, 0, 0, 1, 0, 8, 0, 1, 1, 0, 10],
      [10, 8, 0, 1, 1, 0, 1, 0, 0, 0, 0, 0, 1, 1, 0, 10],
      [10, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 10],
      [10, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 8, 10],
      [10, 0, 0, 8, 0, 1, 0, 0, 0, 1, 0, 8, 0, 0, 0, 10],
      [10, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 10],
      [10, 8, 0, 1, 1, 0, 0, 1, 0, 0, 1, 1, 0, 8, 0, 10],
      [10, 0, 1, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 10],
      [10, 0, 1, 0, 8, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 10],
      [10, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 8, 1, 1, 0, 10],
      [10, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 10],
      [10, 10, 10, 10, 10, 10, 10, 1, 1, 1, 1, 1, 1, 1, 1, 10]
    ],
    sprites: [
      {
        id: 'ev-easter-2',
        kind: 'evidence',
        x: 7.5,
        y: 7.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 7.5,
        originY: 7.5,
        label: 'Sable Corvo del General San Martín',
        lore: 'Huevo de Pascua II: Reliquia sagrada de la patria recuperada.',
        collected: false
      },
      {
        id: 'ev-mayo-2',
        kind: 'evidence',
        x: 2.5,
        y: 2.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 2.5,
        originY: 2.5,
        label: 'Edición Especial de Diario con Tapa Histórica',
        lore: 'Portada anunciando el fin de la dictadura militar.',
        collected: false
      },
      {
        id: 'ev-mayo-3',
        kind: 'evidence',
        x: 13.5,
        y: 2.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 13.5,
        originY: 2.5,
        label: 'Acta de Traspaso Constitucional',
        lore: 'Documento oficial de jura y restauración de la ley.',
        collected: false
      },
      {
        id: 'ev-mayo-4',
        kind: 'evidence',
        x: 2.5,
        y: 13.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 2.5,
        originY: 13.5,
        label: 'Informe Preliminar CONADEP (1983)',
        lore: 'Primeras investigaciones sobre desapariciones forzadas.',
        collected: false
      },
      {
        id: 'ev-mayo-5',
        kind: 'evidence',
        x: 13.5,
        y: 13.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 13.5,
        originY: 13.5,
        label: 'Manifiesto de la Comisión de Familiares',
        lore: 'Llamado a la memoria, la verdad y la justicia sin olvido.',
        collected: false
      },
      {
        id: 'ev-mayo-6',
        kind: 'evidence',
        x: 7.5,
        y: 2.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 7.5,
        originY: 2.5,
        label: 'Partitura del Himno en el Cabildo',
        lore: 'Himno cantado por la multitud en la plaza histórica.',
        collected: false
      },
      {
        id: 'ev-mayo-7',
        kind: 'evidence',
        x: 7.5,
        y: 13.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 7.5,
        originY: 13.5,
        label: 'Credencial de Observador Internacional',
        lore: 'Pase diplomático para la asunción presidencial.',
        collected: false
      },
      {
        id: 'ev-mayo-8',
        kind: 'evidence',
        x: 4.5,
        y: 7.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 4.5,
        originY: 7.5,
        label: 'Sello Tipográfico Original de Martín Sosa',
        lore: 'El viejo sello de plomo dejado en herencia para la democracia.',
        collected: false
      },
      {
        id: 'bat-5',
        kind: 'battery',
        x: 4.5,
        y: 11.5,
        hp: 1,
        maxHp: 1,
        alive: true,
        alerted: false,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 4.5,
        originY: 11.5,
        label: 'Pila Eveready',
        collected: false
      },
      {
        id: 'pat-elite-1',
        kind: 'patota',
        x: 10.5,
        y: 10.5,
        hp: 180,
        maxHp: 180,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 10.5,
        originY: 10.5,
        label: 'Comando de Sabotaje Remanente'
      },
      {
        id: 'ojo-elite',
        kind: 'ojo',
        x: 4.5,
        y: 4.5,
        hp: 180,
        maxHp: 180,
        alive: true,
        alerted: true,
        attackCooldown: 0,
        patrolDir: 1,
        originX: 4.5,
        originY: 4.5,
        label: 'El Ojo Estático (Última Resistencia)'
      }
    ]
  }
};

// Procedural 64x64 Buenos Aires wall textures
function createWallTextures(): Record<number, HTMLCanvasElement> {
  const makeTex = (draw: (ctx: CanvasRenderingContext2D) => void) => {
    const c = document.createElement('canvas');
    c.width = 64;
    c.height = 64;
    const ctx = c.getContext('2d')!;
    draw(ctx);
    return c;
  };

  // 1: Brutalist damp concrete
  const tex1 = makeTex((ctx) => {
    ctx.fillStyle = '#26272b';
    ctx.fillRect(0, 0, 64, 64);
    for (let i = 0; i < 180; i++) {
      ctx.fillStyle = i % 2 === 0 ? 'rgba(0,0,0,0.22)' : 'rgba(255,255,255,0.04)';
      ctx.fillRect((i * 19) % 64, (i * 31) % 64, 2, 2);
    }
    ctx.fillStyle = '#151619';
    ctx.fillRect(0, 31, 64, 2);
    ctx.fillRect(31, 0, 2, 64);
    ctx.fillStyle = 'rgba(10, 15, 12, 0.35)';
    ctx.fillRect(10, 40, 18, 24);
  });

  // 2: Clandestine print shop stacks & ink stains
  const tex2 = makeTex((ctx) => {
    ctx.fillStyle = '#2b2824';
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = '#3d3932';
    ctx.fillRect(4, 6, 56, 16);
    ctx.fillRect(4, 26, 56, 16);
    ctx.fillRect(4, 46, 56, 14);
    ctx.fillStyle = '#8b8374';
    ctx.fillRect(8, 10, 48, 8);
    ctx.fillRect(8, 30, 48, 8);
    ctx.fillStyle = '#141416';
    ctx.fillRect(18, 12, 20, 4);
    ctx.fillRect(14, 32, 26, 3);
  });

  // 3: Grimy Subte / basement tiles
  const tex3 = makeTex((ctx) => {
    ctx.fillStyle = '#363d39';
    ctx.fillRect(0, 0, 64, 64);
    ctx.strokeStyle = '#141715';
    ctx.lineWidth = 2;
    for (let x = 0; x <= 64; x += 16) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 64);
      ctx.stroke();
    }
    for (let y = 0; y <= 64; y += 16) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(64, y);
      ctx.stroke();
    }
    ctx.fillStyle = 'rgba(0,0,0,0.28)';
    ctx.fillRect(16, 32, 16, 16);
    ctx.fillRect(48, 16, 16, 16);
  });

  // 4: Steel exit door (imprenta / sótano)
  const tex4 = makeTex((ctx) => {
    ctx.fillStyle = '#2d2322';
    ctx.fillRect(0, 0, 64, 64);
    ctx.strokeStyle = '#7f1d1d';
    ctx.lineWidth = 3;
    ctx.strokeRect(6, 4, 52, 56);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(18, 14, 28, 10);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(22, 17, 20, 4);
    ctx.fillStyle = '#d97706';
    ctx.fillRect(48, 34, 6, 4);
  });

  // 5: Detention center cell bars & damp concrete
  const tex5 = makeTex((ctx) => {
    ctx.fillStyle = '#1c1d20';
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = '#34363c';
    ctx.fillRect(0, 0, 64, 18);
    ctx.fillRect(0, 46, 64, 18);
    ctx.fillStyle = '#090a0c';
    ctx.fillRect(8, 18, 48, 28);
    ctx.fillStyle = '#52525b';
    for (let x = 12; x < 54; x += 9) {
      ctx.fillRect(x, 18, 3, 28);
    }
  });

  // 6: Buenos Aires Av. Corrientes closed metal shutters & posters
  const tex6 = makeTex((ctx) => {
    ctx.fillStyle = '#22242a';
    ctx.fillRect(0, 0, 64, 64);
    // Corrugated shutter
    for (let y = 14; y < 60; y += 5) {
      ctx.fillStyle = y % 10 === 0 ? '#30333b' : '#181a1f';
      ctx.fillRect(4, y, 56, 3);
    }
    // Faded theater marquee strip on top
    ctx.fillStyle = '#451a12';
    ctx.fillRect(0, 0, 64, 12);
    ctx.fillStyle = '#f59e0b';
    for (let x = 4; x < 60; x += 8) {
      ctx.fillRect(x, 4, 3, 3);
    }
    // Wheatpaste poster
    ctx.fillStyle = '#c8c0b0';
    ctx.fillRect(14, 26, 16, 20);
    ctx.fillStyle = '#7f1d1d';
    ctx.fillRect(16, 29, 12, 4);
    ctx.fillStyle = '#18181b';
    ctx.fillRect(16, 36, 12, 2);
  });

  // 7: Military barricade & wet cobblestones
  const tex7 = makeTex((ctx) => {
    ctx.fillStyle = '#272926';
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = '#3f4238';
    ctx.fillRect(2, 20, 60, 44);
    ctx.fillStyle = '#b45309';
    ctx.fillRect(0, 22, 64, 8);
    ctx.fillStyle = '#18181b';
    for (let x = 0; x < 64; x += 16) {
      ctx.fillRect(x, 22, 8, 8);
    }
  });

  // 8: Confitería Segura (Extraction door with warm amber glow)
  const tex8 = makeTex((ctx) => {
    ctx.fillStyle = '#2a1f18';
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = '#b45309';
    ctx.fillRect(10, 8, 44, 48);
    ctx.fillStyle = '#fbbf24';
    ctx.fillRect(15, 13, 34, 24);
    ctx.fillStyle = '#78350f';
    ctx.fillRect(30, 13, 4, 43);
    ctx.fillStyle = '#fef3c7';
    ctx.fillRect(18, 16, 10, 18);
  });

  // 9: TV 78 Broadcast Control Monitors Wall
  const tex9 = makeTex((ctx) => {
    ctx.fillStyle = '#1b1d22';
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = '#27272a';
    ctx.fillRect(4, 6, 26, 22);
    ctx.fillRect(34, 6, 26, 22);
    ctx.fillRect(4, 34, 56, 24);
    // CRT screens with static & test bars
    ctx.fillStyle = '#475569';
    ctx.fillRect(7, 9, 20, 14);
    ctx.fillRect(37, 9, 20, 14);
    ctx.fillStyle = '#94a3b8';
    ctx.fillRect(10, 12, 8, 6);
    ctx.fillRect(40, 12, 12, 5);
    // Red EN VIVO tally light
    ctx.fillStyle = '#dc2626';
    ctx.fillRect(28, 3, 8, 3);
    // Studio console dials
    ctx.fillStyle = '#09090b';
    ctx.fillRect(8, 38, 48, 16);
    ctx.fillStyle = '#f59e0b';
    for (let x = 12; x < 52; x += 8) {
      ctx.fillRect(x, 44, 4, 4);
    }
  });

  // 10: Mundial 78 Checkpoint Wall (concrete + hazard stripe + ripped light-blue bunting)
  const tex10 = makeTex((ctx) => {
    ctx.fillStyle = '#26282b';
    ctx.fillRect(0, 0, 64, 64);
    // Ripped Mundial 78 celeste & white bunting along top
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 4, 64, 4);
    ctx.fillStyle = '#e2e8f0';
    ctx.fillRect(0, 8, 64, 3);
    ctx.fillStyle = '#38bdf8';
    ctx.fillRect(0, 11, 64, 4);
    // Military checkpoint barrier stripe
    ctx.fillStyle = '#b45309';
    ctx.fillRect(0, 26, 64, 8);
    ctx.fillStyle = '#18181b';
    for (let x = 0; x < 64; x += 16) {
      ctx.fillRect(x, 26, 8, 8);
    }
    ctx.fillStyle = '#141517';
    ctx.fillRect(6, 42, 52, 18);
  });

  // 11: High-voltage Transmission Rack Wall
  const tex11 = makeTex((ctx) => {
    ctx.fillStyle = '#141619';
    ctx.fillRect(0, 0, 64, 64);
    ctx.fillStyle = '#2d3138';
    ctx.fillRect(6, 4, 22, 56);
    ctx.fillRect(36, 4, 22, 56);
    ctx.fillStyle = '#09090b';
    for (let y = 10; y < 52; y += 8) {
      ctx.fillRect(10, y, 14, 4);
      ctx.fillRect(40, y, 14, 4);
    }
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(20, 12, 3, 3);
    ctx.fillRect(50, 20, 3, 3);
    ctx.fillStyle = '#f59e0b';
    ctx.fillRect(20, 28, 3, 3);
    ctx.fillRect(50, 36, 3, 3);
  });

  // 12: La Plata Secondary School / Bellas Artes Facade (Noche de los Lápices)
  const tex12 = makeTex((ctx) => {
    ctx.fillStyle = '#312d28';
    ctx.fillRect(0, 0, 64, 64);
    // Tall dark barred school window
    ctx.fillStyle = '#17181c';
    ctx.fillRect(10, 8, 22, 34);
    ctx.fillStyle = '#3f3f46';
    for (let x = 14; x < 30; x += 5) {
      ctx.fillRect(x, 8, 2, 34);
    }
    // Boleto Estudiantil poster pinned on plaster
    ctx.fillStyle = '#d6cfc2';
    ctx.fillRect(38, 18, 18, 22);
    ctx.fillStyle = '#991b1b';
    ctx.fillRect(40, 21, 14, 4);
    ctx.fillStyle = '#27272a';
    ctx.fillRect(40, 28, 14, 2);
    ctx.fillRect(40, 32, 10, 2);
    // Lower damp stone plinth
    ctx.fillStyle = '#1f1e1c';
    ctx.fillRect(0, 48, 64, 16);
  });

  // 13: La Plata Night Street / Diagonal Shutters & Shadows
  const tex13 = makeTex((ctx) => {
    ctx.fillStyle = '#202327';
    ctx.fillRect(0, 0, 64, 64);
    for (let y = 12; y < 52; y += 5) {
      ctx.fillStyle = y % 10 === 0 ? '#2b2f36' : '#16181c';
      ctx.fillRect(8, y, 48, 3);
    }
    // Chalk inscription & streetlamp top band
    ctx.fillStyle = '#141a16';
    ctx.fillRect(0, 0, 64, 9);
    ctx.fillStyle = '#d4d4d8';
    ctx.fillRect(16, 55, 28, 2);
    ctx.fillStyle = '#b45309';
    ctx.fillRect(28, 2, 8, 3);
  });

  return {
    1: tex1,
    2: tex2,
    3: tex3,
    4: tex4,
    5: tex5,
    6: tex6,
    7: tex7,
    8: tex8,
    9: tex9,
    10: tex10,
    11: tex11,
    12: tex12,
    13: tex13
  };
}

export const DoomFpsPrototype: React.FC<{ onOpenArchives?: () => void }> = ({
  onOpenArchives
}) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [screen, setScreen] = useState<ScreenState>('TITLE');
  const [endingBeat, setEndingBeat] = useState(0);
  const [muted, setMuted] = useState(false);
  const [showCroquis, setShowCroquis] = useState(false);
  const [pointerLocked, setPointerLocked] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // HUD snapshot pushed at ~12Hz or on events
  const [hud, setHud] = useState({
    phase: 1 as GamePhase,
    phaseTitle: PHASE_MAPS[1].title,
    year: PHASE_MAPS[1].year,
    hp: 100,
    paranoia: 12,
    battery: 100,
    flashlightOn: true,
    weapon: 'pistol' as WeaponId,
    mag: { pistol: 7, knife: 0 },
    reserve: { pistol: 21, knife: 0 },
    unlockedWeapons: { pistol: true, knife: true },
    evidenceCount: 0,
    evidenceTotal: 3,
    prisonerRescued: false,
    exitUnlocked: false,
    reloading: false,
    statusMessage: PHASE_MAPS[1].introMessage,
    truthPercent: 0,
    paranoiaFloor: 5,
    deathReason: 'hp' as 'hp' | 'paranoia',
    collectedNotes: [] as { title: string; lore: string }[]
  });

  // Mutable 60fps simulation state in ref
  const simRef = useRef({
    phase: 1 as GamePhase,
    hp: 100,
    paranoia: 12,
    paranoiaFloor: 5,
    paranoiaTickAccum: 0,
    emergencyBatteryUsed: false,
    deathReason: 'hp' as 'hp' | 'paranoia',
    collectedNotes: [] as { title: string; lore: string }[],
    battery: 100,
    flashlightOn: true,
    playerX: 1.5,
    playerY: 1.5,
    angle: 0,
    bobPhase: 0,
    bobAmount: 0,
    weapon: 'pistol' as WeaponId,
    mag: { pistol: 7, knife: 0 },
    reserve: { pistol: 21, knife: 0 },
    unlockedWeapons: { pistol: true, knife: true },
    fireCooldown: 0,
    reloadingTimer: 0,
    recoilOffset: 0,
    muzzleFlashTimer: 0,
    damageFlashTimer: 0,
    hitstopTimer: 0,
    shakeTimer: 0,
    evidenceCount: 0,
    evidenceTotal: 3,
    totalTruthFound: 0,
    prisonerRescued: false,
    exitUnlocked: false,
    statusMessage: PHASE_MAPS[1].introMessage,
    statusTimer: 6,
    heartbeatTimer: 0,
    flickerTimer: 0,
    flickerLevel: 1,
    rainDrops: Array.from({ length: 85 }, () => ({
      x: Math.random() * 560,
      y: Math.random() * 315,
      len: 8 + Math.random() * 14,
      spd: 280 + Math.random() * 160
    })),
    sprites: [] as WorldSprite[],
    map: PHASE_MAPS[1].map,
    keys: {} as Record<string, boolean>,
    dragging: false,
    lastMouseX: 0
  });

  const texturesRef = useRef<Record<number, HTMLCanvasElement> | null>(null);
  const pixelSpritesRef = useRef<Record<PixelSpriteKey, HTMLCanvasElement> | null>(null);

  const loadPhase = useCallback((phaseNum: GamePhase, keepTruth = true) => {
    const cfg = PHASE_MAPS[phaseNum];
    const s = simRef.current;
    s.phase = phaseNum;
    s.map = cfg.map;
    s.playerX = cfg.startX;
    s.playerY = cfg.startY;
    s.angle = cfg.startAngle;
    s.sprites = cfg.sprites.map((sp) => ({ ...sp, hitFlash: 0 }));
    s.evidenceCount = 0;
    s.evidenceTotal = cfg.sprites.filter((sp) => sp.kind === 'evidence').length;
    s.prisonerRescued = phaseNum !== 3;
    s.exitUnlocked = false;
    s.statusMessage = cfg.introMessage;
    s.statusTimer = 7;
    s.fireCooldown = 0;
    s.reloadingTimer = 0;
    s.recoilOffset = 0;
    s.muzzleFlashTimer = 0;
    s.damageFlashTimer = 0;
    s.hitstopTimer = 0;
    s.shakeTimer = 0;
    s.dragging = false;
    s.keys = {};
    s.paranoiaTickAccum = 0;

    if (!keepTruth) {
      s.hp = 100;
      s.paranoia = 12;
      s.paranoiaFloor = 5;
      s.emergencyBatteryUsed = false;
      s.deathReason = 'hp';
      s.collectedNotes = [];
      s.battery = 100;
      s.flashlightOn = true;
      s.totalTruthFound = 0;
      s.weapon = 'pistol';
      s.mag = { pistol: 7, knife: 0 };
      s.reserve = { pistol: 21, knife: 0 };
      s.unlockedWeapons = { pistol: true, knife: true };
    }

    if (phaseNum === 3) {
      s.reserve.pistol = Math.max(s.reserve.pistol, 21);
    }
    if (cfg.unlockAllWeapons) {
      s.unlockedWeapons = { pistol: true, knife: true };
      s.reserve.pistol = Math.max(s.reserve.pistol, 28);
      s.weapon = s.weapon === 'knife' ? 'knife' : 'pistol';
    }
  }, []);

  const syncHud = useCallback(() => {
    const s = simRef.current;
    const cfg = PHASE_MAPS[s.phase];
    setHud({
      phase: s.phase,
      phaseTitle: cfg.title,
      year: cfg.year,
      hp: Math.max(0, Math.round(s.hp)),
      paranoia: Math.min(100, Math.max(0, Math.round(s.paranoia))),
      battery: Math.max(0, Math.round(s.battery)),
      flashlightOn: s.flashlightOn,
      weapon: s.weapon,
      mag: { ...s.mag },
      reserve: { ...s.reserve },
      unlockedWeapons: { ...s.unlockedWeapons },
      evidenceCount: s.evidenceCount,
      evidenceTotal: s.evidenceTotal,
      prisonerRescued: s.prisonerRescued,
      exitUnlocked: s.exitUnlocked,
      reloading: s.reloadingTimer > 0,
      statusMessage: s.statusMessage,
      truthPercent: Math.min(100, Math.round((s.totalTruthFound / 12) * 100)),
      paranoiaFloor: s.paranoiaFloor,
      deathReason: s.deathReason,
      collectedNotes: [...s.collectedNotes]
    });
  }, []);

  const startGame = useCallback(
    (initialPhase: GamePhase = 1, showBriefing = true) => {
      loadPhase(initialPhase, false);
      syncHud();
      setScreen(showBriefing ? 'TRANSITION' : 'PLAYING');
      if (!showBriefing) {
        soundEngine.startRainAmbience(0.05);
      }
      soundEngine.playFlashlightClick();
    },
    [loadPhase, syncHud]
  );

  const fireActiveWeapon = useCallback(() => {
    const s = simRef.current;
    if (s.fireCooldown > 0 || s.reloadingTimer > 0) return;

    const w = WEAPONS[s.weapon];

    if (s.weapon === 'knife') {
      s.fireCooldown = w.fireRate;
      s.recoilOffset = w.recoil;
      s.shakeTimer = 0.04;

      let bestTarget: WorldSprite | null = null;
      let bestDist = 1.95;

      for (const sp of s.sprites) {
        if (!sp.alive) continue;
        if (sp.kind !== 'patota' && sp.kind !== 'silenciado' && sp.kind !== 'ojo' && sp.kind !== 'falcon') {
          continue;
        }
        const dx = sp.x - s.playerX;
        const dy = sp.y - s.playerY;
        const dist = Math.hypot(dx, dy);
        if (dist > bestDist || dist < 0.2) continue;

        let angDiff = Math.atan2(dy, dx) - s.angle;
        while (angDiff > Math.PI) angDiff -= Math.PI * 2;
        while (angDiff < -Math.PI) angDiff += Math.PI * 2;

        if (Math.abs(angDiff) > 0.55) continue;

        // Verify no wall blocks the knife thrust
        const steps = Math.max(2, Math.ceil(dist * 6));
        let blocked = false;
        for (let k = 1; k < steps; k++) {
          const lx = s.playerX + (dx * k) / steps;
          const ly = s.playerY + (dy * k) / steps;
          const gx = Math.floor(lx);
          const gy = Math.floor(ly);
          if (gx < 0 || gy < 0 || gx >= 16 || gy >= 16 || s.map[gy][gx] > 0) {
            blocked = true;
            break;
          }
        }
        if (blocked) continue;

        bestDist = dist;
        bestTarget = sp;
      }

      soundEngine.playKnifeSlash(Boolean(bestTarget));

      if (bestTarget) {
        let dmg = w.damage;
        if ((bestTarget.kind === 'silenciado' || bestTarget.kind === 'ojo') && !s.flashlightOn) {
          dmg *= 0.65;
        }
        bestTarget.hp -= dmg;
        bestTarget.hitFlash = 0.14;
        bestTarget.alerted = true;
        s.hitstopTimer = 0.035;

        if (bestTarget.hp <= 0) {
          bestTarget.alive = false;
          s.statusMessage =
            bestTarget.kind === 'falcon'
              ? 'Retén del Falcon neutralizado con Tramontina'
              : `${bestTarget.label} neutralizado en silencio`;
          s.statusTimer = 3;
        }
      }
      return;
    }

    if (s.mag.pistol <= 0) {
      soundEngine.playEmptyClick();
      s.fireCooldown = 0.25;
      s.statusMessage = 'Cargador vacío — presioná R para recargar o usá el Tramontina (2)';
      s.statusTimer = 2.5;
      return;
    }

    s.mag.pistol -= 1;
    s.fireCooldown = w.fireRate;
    s.recoilOffset = w.recoil;
    s.muzzleFlashTimer = 0.08;
    s.shakeTimer = w.recoil * 0.008;
    soundEngine.playShot('pistol');

    // Acoustic alert to nearby patrols and entities
    s.sprites.forEach((sp) => {
      if (!sp.alive) return;
      if (sp.kind === 'patota' || sp.kind === 'silenciado' || sp.kind === 'falcon') {
        const dist = Math.hypot(sp.x - s.playerX, sp.y - s.playerY);
        if (dist <= w.noiseRadius) {
          sp.alerted = true;
        }
      }
    });

    // Hitscan pellet against visible enemies
    const pelletAngle = s.angle + (Math.random() - 0.5) * w.spread;
    const cos = Math.cos(pelletAngle);
    const sin = Math.sin(pelletAngle);

    let wallDist = 20;
    for (let d = 0.1; d < 18; d += 0.08) {
      const tx = Math.floor(s.playerX + cos * d);
      const ty = Math.floor(s.playerY + sin * d);
      if (tx < 0 || ty < 0 || tx >= 16 || ty >= 16 || s.map[ty][tx] > 0) {
        wallDist = d;
        break;
      }
    }

    let bestTarget: WorldSprite | null = null;
    let bestDist = wallDist;

    for (const sp of s.sprites) {
      if (!sp.alive) continue;
      if (sp.kind !== 'patota' && sp.kind !== 'silenciado' && sp.kind !== 'ojo' && sp.kind !== 'falcon') {
        continue;
      }
      const dx = sp.x - s.playerX;
      const dy = sp.y - s.playerY;
      const dist = Math.hypot(dx, dy);
      if (dist >= bestDist || dist < 0.25) continue;

      let angDiff = Math.atan2(dy, dx) - pelletAngle;
      while (angDiff > Math.PI) angDiff -= Math.PI * 2;
      while (angDiff < -Math.PI) angDiff += Math.PI * 2;

      const hitAngularHalfWidth = (sp.kind === 'falcon' ? 0.55 : 0.28) / Math.max(0.6, dist);
      if (Math.abs(angDiff) <= hitAngularHalfWidth) {
        bestDist = dist;
        bestTarget = sp;
      }
    }

    if (bestTarget) {
      let dmg = w.damage;
      if ((bestTarget.kind === 'silenciado' || bestTarget.kind === 'ojo') && !s.flashlightOn) {
        dmg *= 0.55;
      }
      bestTarget.hp -= dmg;
      bestTarget.hitFlash = 0.14;
      bestTarget.alerted = true;
      s.hitstopTimer = 0.025;

      if (bestTarget.hp <= 0) {
        bestTarget.alive = false;
        s.statusMessage =
          bestTarget.kind === 'falcon'
            ? 'Retén del Falcon neutralizado'
            : `${bestTarget.label} neutralizado`;
        s.statusTimer = 3;
      }
    }
  }, []);

  const triggerReload = useCallback(() => {
    const s = simRef.current;
    if (s.reloadingTimer > 0 || s.weapon === 'knife') return;
    const w = WEAPONS[s.weapon];
    const needed = w.magSize - s.mag[s.weapon];
    if (needed <= 0 || s.reserve[s.weapon] <= 0) return;
    s.reloadingTimer = 0.85;
    soundEngine.playReload();
    s.statusMessage = `Recargando ${w.name}...`;
    s.statusTimer = 1.5;
  }, []);

  const tryInteract = useCallback(() => {
    const s = simRef.current;
    const cfg = PHASE_MAPS[s.phase];

    // Check prisoner rescue or pickups within reach
    for (const sp of s.sprites) {
      if (!sp.alive) continue;
      const dist = Math.hypot(sp.x - s.playerX, sp.y - s.playerY);
      if (dist > 1.7) continue;

      if (sp.kind === 'prisoner' && !sp.rescued) {
        sp.rescued = true;
        s.prisonerRescued = true;
        if (sp.lore) {
          s.collectedNotes.push({ title: sp.label, lore: sp.lore });
        }
        const unlockedDoc = unlockArchiveByPickup(sp.id);
        soundEngine.playPickup();
        s.statusMessage = unlockedDoc
          ? `¡Morales liberado! Archivo desclasificado en Archivo (${unlockedDoc.codigo}).`
          : '¡Morales liberado! Entregó la clave de salida hacia Corrientes.';
        s.statusTimer = 6;
        if (s.evidenceCount >= s.evidenceTotal) {
          s.exitUnlocked = true;
        }
        syncHud();
        return;
      }
    }

    // Check exit door
    const distExit = Math.hypot(cfg.exitX - s.playerX, cfg.exitY - s.playerY);
    if (distExit < 1.9) {
      if (s.exitUnlocked) {
        soundEngine.playPickup();
        if (s.phase < 7) {
          loadPhase((s.phase + 1) as GamePhase, true);
          syncHud();
          setScreen('TRANSITION');
          soundEngine.stopRainAmbience();
        } else {
          unlockVictoryArchives();
          setEndingBeat(0);
          setScreen('VICTORY');
          soundEngine.stopRainAmbience();
        }
      } else {
        soundEngine.playEmptyClick();
        s.statusMessage =
          s.phase === 3 && !s.prisonerRescued
            ? 'Puerta trabada: recuperá las actas y rescatá a Morales primero.'
            : 'Faltan recuperar pruebas clave antes de evacuar el sector.';
        s.statusTimer = 3.5;
      }
    }
  }, [loadPhase, syncHud]);

  // Input & Pointer Lock Setup
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase();
      simRef.current.keys[key] = true;

      if (screen !== 'PLAYING') {
        if ((e.key === 'Enter' || e.key === ' ') && screen === 'TITLE') {
          e.preventDefault();
          startGame(1, true);
        } else if ((e.key === 'Enter' || e.key === ' ') && screen === 'TRANSITION') {
          e.preventDefault();
          setScreen('PLAYING');
          soundEngine.startRainAmbience(0.05);
          soundEngine.playFlashlightClick();
        }
        return;
      }

      if (key === 'f') {
        simRef.current.flashlightOn = !simRef.current.flashlightOn;
        soundEngine.playFlashlightClick();
        syncHud();
      } else if (key === 'r') {
        triggerReload();
      } else if (key === 'e') {
        tryInteract();
      } else if (key === 'tab') {
        e.preventDefault();
        setShowCroquis((prev) => !prev);
      } else if (key === 'p' || e.key === 'Escape') {
        setScreen('PAUSED');
        if (document.pointerLockElement) document.exitPointerLock();
      } else if (key === '1' && simRef.current.unlockedWeapons.pistol) {
        simRef.current.weapon = 'pistol';
        soundEngine.playClick(600);
        syncHud();
      } else if (key === '2' && simRef.current.unlockedWeapons.knife) {
        simRef.current.weapon = 'knife';
        soundEngine.playClick(760);
        syncHud();
      } else if (e.key === ' ') {
        e.preventDefault();
        fireActiveWeapon();
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      simRef.current.keys[e.key.toLowerCase()] = false;
    };

    const handleBlur = () => {
      simRef.current.keys = {};
      simRef.current.dragging = false;
    };

    const handlePointerLockChange = () => {
      setPointerLocked(document.pointerLockElement === canvasRef.current);
    };

    const handleMouseMove = (e: MouseEvent) => {
      if (screen !== 'PLAYING') return;
      if (document.pointerLockElement === canvasRef.current) {
        simRef.current.angle += e.movementX * 0.0026;
      } else if (simRef.current.dragging) {
        const dx = e.clientX - simRef.current.lastMouseX;
        simRef.current.lastMouseX = e.clientX;
        simRef.current.angle += dx * 0.0055;
      }
    };

    const handleMouseUp = () => {
      simRef.current.dragging = false;
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    window.addEventListener('blur', handleBlur);
    document.addEventListener('pointerlockchange', handlePointerLockChange);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      window.removeEventListener('blur', handleBlur);
      document.removeEventListener('pointerlockchange', handlePointerLockChange);
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [screen, startGame, syncHud, triggerReload, tryInteract, fireActiveWeapon]);

  // Main 60fps Doom Raycaster Simulation + Render Loop
  useEffect(() => {
    if (!texturesRef.current) {
      texturesRef.current = createWallTextures();
    }
    if (!pixelSpritesRef.current) {
      pixelSpritesRef.current = createPixelSprites();
    }

    if (screen !== 'PLAYING') return;

    let animId = 0;
    let lastTime = performance.now();
    let hudSyncAccum = 0;

    const canWalk = (x: number, y: number) => {
      const m = simRef.current.map;
      const pad = 0.22;
      const checks = [
        [x - pad, y - pad],
        [x + pad, y - pad],
        [x - pad, y + pad],
        [x + pad, y + pad]
      ];
      for (const [cx, cy] of checks) {
        const gx = Math.floor(cx);
        const gy = Math.floor(cy);
        if (gx < 0 || gy < 0 || gx >= 16 || gy >= 16) return false;
        if (m[gy][gx] > 0) return false;
      }
      return true;
    };

    const stepSimulation = (dt: number) => {
      const s = simRef.current;
      const cfg = PHASE_MAPS[s.phase];

      if (s.hitstopTimer > 0) {
        s.hitstopTimer -= dt;
        return;
      }

      // Timers
      s.fireCooldown = Math.max(0, s.fireCooldown - dt);
      s.muzzleFlashTimer = Math.max(0, s.muzzleFlashTimer - dt);
      s.damageFlashTimer = Math.max(0, s.damageFlashTimer - dt);
      s.shakeTimer = Math.max(0, s.shakeTimer - dt);
      s.recoilOffset = Math.max(0, s.recoilOffset - dt * 55);
      if (s.statusTimer > 0) s.statusTimer -= dt;

      // Fluorescent flicker
      s.flickerTimer -= dt;
      if (s.flickerTimer <= 0) {
        s.flickerTimer = 0.08 + Math.random() * 0.25;
        s.flickerLevel = Math.random() < 0.14 ? 0.45 : 1.0;
      }

      // Reload completion
      if (s.reloadingTimer > 0) {
        s.reloadingTimer -= dt;
        if (s.reloadingTimer <= 0) {
          const w = WEAPONS[s.weapon];
          const need = w.magSize - s.mag[s.weapon];
          const take = Math.min(need, s.reserve[s.weapon]);
          s.mag[s.weapon] += take;
          s.reserve[s.weapon] -= take;
          s.reloadingTimer = 0;
        }
      }

      // Movement & turning
      const sprint = Boolean(s.keys['shift']);
      const moveSpeed = sprint ? 3.5 : 2.3;
      const turnSpeed = 2.35;

      if (s.keys['arrowleft'] || s.keys['q']) s.angle -= turnSpeed * dt;
      if (s.keys['arrowright']) s.angle += turnSpeed * dt;

      let forward = 0;
      let strafe = 0;
      if (s.keys['w'] || s.keys['arrowup']) forward += 1;
      if (s.keys['s'] || s.keys['arrowdown']) forward -= 1;
      if (s.keys['a']) strafe -= 1;
      if (s.keys['d']) strafe += 1;

      const moving = forward !== 0 || strafe !== 0;
      if (moving) {
        const len = Math.hypot(forward, strafe);
        forward /= len;
        strafe /= len;
        const cos = Math.cos(s.angle);
        const sin = Math.sin(s.angle);
        const vx = (cos * forward - sin * strafe) * moveSpeed * dt;
        const vy = (sin * forward + cos * strafe) * moveSpeed * dt;

        if (canWalk(s.playerX + vx, s.playerY)) s.playerX += vx;
        if (canWalk(s.playerX, s.playerY + vy)) s.playerY += vy;

        s.bobPhase += dt * (sprint ? 13 : 9);
        s.bobAmount = Math.min(1, s.bobAmount + dt * 8);
      } else {
        s.bobAmount = Math.max(0, s.bobAmount - dt * 8);
      }

      // Flashlight battery & paranoia system
      if (s.flashlightOn && s.battery > 0) {
        s.battery = Math.max(0, s.battery - dt * 2.1);
        if (s.battery <= 0) {
          s.flashlightOn = false;
          s.statusMessage = '¡Batería agotada! En la oscuridad la paranoia escala rápido.';
          s.statusTimer = 4;
        }
        // Slowly calms paranoia down to the active floor (5% base or 50% locked)
        s.paranoia = Math.max(s.paranoiaFloor, s.paranoia - dt * 1.6);
      } else {
        // Rises +1% every 0.25s (4%/sec) in darkness
        s.paranoiaTickAccum += dt;
        while (s.paranoiaTickAccum >= 0.25) {
          s.paranoiaTickAccum -= 0.25;
          s.paranoia = Math.min(100, s.paranoia + 1);
        }
      }

      // Emergency +50% battery surge at >=50% paranoia & 0 battery, locking paranoia floor at 50%
      if (s.paranoia >= 50 && s.battery <= 0 && !s.emergencyBatteryUsed) {
        s.emergencyBatteryUsed = true;
        s.battery = 50;
        s.flashlightOn = true;
        s.paranoiaFloor = 50;
        soundEngine.playFlashlightClick();
        s.statusMessage =
          '¡Descarga de emergencia! +50% batería en la linterna, pero la paranoia no bajará de 50%.';
        s.statusTimer = 6;
      }

      // Heartbeat audio at high paranoia
      if (s.paranoia >= 65) {
        s.heartbeatTimer -= dt;
        if (s.heartbeatTimer <= 0) {
          soundEngine.playHeartbeat();
          s.heartbeatTimer = s.paranoia > 85 ? 0.65 : 1.05;
        }
      }

      // Death at 100% paranoia
      if (s.paranoia >= 100) {
        s.paranoia = 100;
        s.hp = 0;
        s.deathReason = 'paranoia';
        syncHud();
        setScreen('GAMEOVER');
        soundEngine.stopRainAmbience();
        return;
      }

      // Rain animation (Phase 3)
      if (cfg.outdoor) {
        for (const drop of s.rainDrops) {
          drop.y += drop.spd * dt;
          drop.x -= drop.spd * 0.22 * dt;
          if (drop.y > 315) {
            drop.y = -15;
            drop.x = Math.random() * 620;
          }
        }
      }

      // Automatic pickups + Exit proximity check
      for (const sp of s.sprites) {
        if (!sp.alive) continue;
        sp.hitFlash = Math.max(0, sp.hitFlash - dt);
        const dist = Math.hypot(sp.x - s.playerX, sp.y - s.playerY);

        if (sp.kind === 'evidence' && !sp.collected && dist < 0.78) {
          sp.collected = true;
          sp.alive = false;
          s.evidenceCount += 1;
          s.totalTruthFound += 1;
          s.paranoia = Math.max(s.paranoiaFloor, s.paranoia - 18);
          if (sp.lore) {
            s.collectedNotes.push({ title: sp.label, lore: sp.lore });
          }
          const unlockedDoc = unlockArchiveByPickup(sp.id);
          const unlockSuffix = unlockedDoc
            ? ` [Desclasificado: ${unlockedDoc.codigo}]`
            : '';
          soundEngine.playPickup();
          s.statusMessage = `${sp.label}: ${sp.lore || 'Archivo recuperado.'}${unlockSuffix}`;
          s.statusTimer = 7;
          if (s.evidenceCount >= s.evidenceTotal && s.prisonerRescued) {
            s.exitUnlocked = true;
            s.statusMessage = `¡Todas las pruebas aseguradas!${unlockSuffix} Buscá la puerta de salida.`;
            s.statusTimer = 7;
          }
        } else if (sp.kind === 'battery' && !sp.collected && dist < 0.78) {
          sp.collected = true;
          sp.alive = false;
          s.battery = Math.min(100, s.battery + 65);
          soundEngine.playPickup();
          s.statusMessage = 'Pila Eveready recuperada (+65% batería).';
          s.statusTimer = 3;
        } else if (sp.kind === 'ammo' && !sp.collected && dist < 0.78) {
          sp.collected = true;
          sp.alive = false;
          s.reserve.pistol += 14;
          s.statusMessage = 'Caja de munición .45 ACP recuperada (+14 proyectiles).';
          soundEngine.playPickup();
          s.statusTimer = 4;
        } else if (sp.kind === 'prisoner' && !sp.rescued && dist < 0.95) {
          sp.rescued = true;
          s.prisonerRescued = true;
          if (sp.lore) {
            s.collectedNotes.push({ title: sp.label, lore: sp.lore });
          }
          const unlockedDoc = unlockArchiveByPickup(sp.id);
          soundEngine.playPickup();
          s.statusMessage = unlockedDoc
            ? `¡Compañero Morales rescatado! Archivo desclasificado (${unlockedDoc.codigo}).`
            : '¡Compañero Morales rescatado! Te entregó la llave de salida y su testimonio.';
          s.statusTimer = 6;
          if (s.evidenceCount >= s.evidenceTotal) {
            s.exitUnlocked = true;
          }
        }

        const hasLOS = (x1: number, y1: number, x2: number, y2: number) => {
          const d = Math.hypot(x2 - x1, y2 - y1);
          const steps = Math.max(2, Math.ceil(d * 6));
          for (let k = 1; k < steps; k++) {
            const lx = x1 + ((x2 - x1) * k) / steps;
            const ly = y1 + ((y2 - y1) * k) / steps;
            const gx = Math.floor(lx);
            const gy = Math.floor(ly);
            if (gx < 0 || gy < 0 || gx >= 16 || gy >= 16 || s.map[gy][gx] > 0) {
              return false;
            }
          }
          return true;
        };

        // Enemy AI
        if (sp.kind === 'patota') {
          const detectRange = s.flashlightOn ? 7.0 : 3.4;
          const playerVisible = dist < detectRange && hasLOS(s.playerX, s.playerY, sp.x, sp.y);
          if (playerVisible && !sp.alerted) {
            sp.alerted = true;
            sp.attackCooldown = Math.max(sp.attackCooldown, 0.7);
            s.statusMessage = '¡Patota detectada! Buscá cobertura detrás de una pared.';
            s.statusTimer = 3;
          }

          if (sp.alerted) {
            const losToPlayer = dist < 7.5 && hasLOS(sp.x, sp.y, s.playerX, s.playerY);
            if (dist > 1.8 && dist < 11) {
              const nx = sp.x + ((s.playerX - sp.x) / dist) * 1.1 * dt;
              const ny = sp.y + ((s.playerY - sp.y) / dist) * 1.1 * dt;
              if (canWalk(nx, sp.y)) sp.x = nx;
              if (canWalk(sp.x, ny)) sp.y = ny;
            }
            sp.attackCooldown -= dt;
            if (losToPlayer && dist < 6.5 && sp.attackCooldown <= 0) {
              sp.attackCooldown = 1.65;
              soundEngine.playShot('smg');
              s.hp -= 9;
              s.damageFlashTimer = 0.22;
              soundEngine.playDamageHit();
            }
          } else {
            // Patrol horizontal
            const nx = sp.x + sp.patrolDir * 0.75 * dt;
            if (canWalk(nx, sp.y) && Math.abs(nx - sp.originX) < 2.2) {
              sp.x = nx;
            } else {
              sp.patrolDir *= -1;
            }
          }
        } else if (sp.kind === 'silenciado') {
          // Weakened & pushed back when player shines flashlight directly at it
          const dx = sp.x - s.playerX;
          const dy = sp.y - s.playerY;
          let angDiff = Math.atan2(dy, dx) - s.angle;
          while (angDiff > Math.PI) angDiff -= Math.PI * 2;
          while (angDiff < -Math.PI) angDiff += Math.PI * 2;

          const los = hasLOS(s.playerX, s.playerY, sp.x, sp.y);
          const litByFlashlight =
            los && s.flashlightOn && s.battery > 0 && Math.abs(angDiff) < 0.34 && dist < 6;
          if (litByFlashlight) {
            sp.hp -= dt * 15;
            sp.hitFlash = 0.05;
            if (sp.hp <= 0) {
              sp.alive = false;
              s.statusMessage = 'El haz de la linterna disipó a El Silenciado.';
              s.statusTimer = 3.5;
            }
          } else if (dist < 8.5) {
            const speed = s.flashlightOn ? 0.95 : 1.5;
            const nx = sp.x + ((s.playerX - sp.x) / dist) * speed * dt;
            const ny = sp.y + ((s.playerY - sp.y) / dist) * speed * dt;
            if (canWalk(nx, sp.y)) sp.x = nx;
            if (canWalk(sp.x, ny)) sp.y = ny;

            if (dist < 2.4 && los) {
              s.paranoia = Math.min(100, s.paranoia + dt * 14);
            }
            sp.attackCooldown -= dt;
            if (dist < 1.15 && los && sp.attackCooldown <= 0) {
              sp.attackCooldown = 1.25;
              s.hp -= 14;
              s.damageFlashTimer = 0.28;
              soundEngine.playDamageHit();
            }
          }
        } else if (sp.kind === 'ojo') {
          if (dist < 4.8 && hasLOS(s.playerX, s.playerY, sp.x, sp.y)) {
            s.paranoia = Math.min(100, s.paranoia + dt * 9);
            sp.attackCooldown -= dt;
            if (sp.attackCooldown <= 0) {
              sp.attackCooldown = 3.0;
              soundEngine.playAlarmBurst();
              s.sprites.forEach((other) => {
                if (other.kind === 'patota') other.alerted = true;
              });
            }
          }
        } else if (sp.kind === 'falcon') {
          if (dist < 6.2 && hasLOS(sp.x, sp.y, s.playerX, s.playerY)) {
            sp.attackCooldown -= dt;
            if (sp.attackCooldown <= 0) {
              sp.attackCooldown = 2.1;
              soundEngine.playAlarmBurst();
              s.hp -= 9;
              s.damageFlashTimer = 0.2;
            }
          }
        }
      }

      // Auto-advance if walking right into unlocked exit
      const distToExit = Math.hypot(cfg.exitX - s.playerX, cfg.exitY - s.playerY);
      if (distToExit < 1.18 && s.exitUnlocked) {
        soundEngine.playPickup();
        if (s.phase < 7) {
          loadPhase((s.phase + 1) as GamePhase, true);
          syncHud();
          setScreen('TRANSITION');
          soundEngine.stopRainAmbience();
        } else {
          unlockVictoryArchives();
          setEndingBeat(0);
          setScreen('VICTORY');
          soundEngine.stopRainAmbience();
        }
      }

      if (s.hp <= 0) {
        s.hp = 0;
        s.deathReason = 'hp';
        syncHud();
        setScreen('GAMEOVER');
        soundEngine.stopRainAmbience();
      }
    };

    const renderFrame = () => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const W = canvas.width;
      const H = canvas.height;
      const s = simRef.current;
      const cfg = PHASE_MAPS[s.phase];
      const textures = texturesRef.current!;
      const pixelSprites = pixelSpritesRef.current!;
      ctx.imageSmoothingEnabled = false;

      const shakeX = s.shakeTimer > 0 ? (Math.random() - 0.5) * 6 : 0;
      const shakeY = s.shakeTimer > 0 ? (Math.random() - 0.5) * 6 : 0;
      const horizonY = H / 2 + Math.sin(s.bobPhase) * 6 * s.bobAmount + shakeY;

      // 1. CEILING / BUENOS AIRES NIGHT SKYBOX
      if (cfg.outdoor) {
        const skyGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
        skyGrad.addColorStop(0, '#040508');
        skyGrad.addColorStop(0.65, '#0b0e17');
        skyGrad.addColorStop(1, '#1a1816');
        ctx.fillStyle = skyGrad;
        ctx.fillRect(0, 0, W, horizonY);

        const obeliskWorldAngle = 0; // Due East down Avenida Corrientes
        let angleDiff = obeliskWorldAngle - s.angle;
        while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
        while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;
        const fov = Math.PI / 3;
        if (Math.abs(angleDiff) < fov * 0.85) {
          const obX = W / 2 + (angleDiff / (fov / 2)) * (W / 2);
          // Porteño buildings silhouette
          ctx.fillStyle = '#0c0d12';
          ctx.fillRect(obX - 130, horizonY - 46, 36, 46);
          ctx.fillRect(obX - 88, horizonY - 68, 42, 68);
          ctx.fillRect(obX + 32, horizonY - 58, 48, 58);
          ctx.fillRect(obX + 86, horizonY - 42, 38, 42);

          // Tiny warm apartment windows
          ctx.fillStyle = 'rgba(217, 119, 6, 0.35)';
          ctx.fillRect(obX - 80, horizonY - 54, 4, 5);
          ctx.fillRect(obX - 66, horizonY - 42, 4, 5);
          ctx.fillRect(obX + 46, horizonY - 40, 4, 5);

          // El Obelisco de Buenos Aires
          ctx.fillStyle = '#14161c';
          ctx.beginPath();
          ctx.moveTo(obX - 9, horizonY);
          ctx.lineTo(obX - 6, horizonY - 105);
          ctx.lineTo(obX, horizonY - 118);
          ctx.lineTo(obX + 6, horizonY - 105);
          ctx.lineTo(obX + 9, horizonY);
          ctx.closePath();
          ctx.fill();

          // Pulsing red beacon on top of Obelisco
          if (Math.floor(performance.now() / 600) % 2 === 0) {
            ctx.fillStyle = '#ef4444';
            ctx.fillRect(obX - 1.5, horizonY - 121, 3, 3);
          }
        }
      } else {
        // Indoor concrete ceiling with damp gradient
        const ceilGrad = ctx.createLinearGradient(0, 0, 0, horizonY);
        ceilGrad.addColorStop(0, '#070709');
        ceilGrad.addColorStop(1, '#131417');
        ctx.fillStyle = ceilGrad;
        ctx.fillRect(0, 0, W, horizonY);
      }

      // Wet floor / rain-slicked cobblestones
      const floorGrad = ctx.createLinearGradient(0, horizonY, 0, H);
      floorGrad.addColorStop(0, cfg.outdoor ? '#111216' : '#0d0d0f');
      floorGrad.addColorStop(1, cfg.outdoor ? '#1c1d22' : '#181715');
      ctx.fillStyle = floorGrad;
      ctx.fillRect(0, horizonY, W, H - horizonY);

      // 2. RAYCAST WALLS
      const fov = Math.PI / 3;
      const zBuffer = new Float32Array(W);
      const dirX = Math.cos(s.angle);
      const dirY = Math.sin(s.angle);
      const planeScale = Math.tan(fov / 2);
      const planeX = -dirY * planeScale;
      const planeY = dirX * planeScale;

      for (let x = 0; x < W; x += 2) {
        const cameraX = (2 * x) / W - 1;
        const rayDirX = dirX + planeX * cameraX;
        const rayDirY = dirY + planeY * cameraX;

        let mapX = Math.floor(s.playerX);
        let mapY = Math.floor(s.playerY);

        const deltaDistX = rayDirX === 0 ? 1e30 : Math.abs(1 / rayDirX);
        const deltaDistY = rayDirY === 0 ? 1e30 : Math.abs(1 / rayDirY);

        let stepX = 0;
        let stepY = 0;
        let sideDistX = 0;
        let sideDistY = 0;

        if (rayDirX < 0) {
          stepX = -1;
          sideDistX = (s.playerX - mapX) * deltaDistX;
        } else {
          stepX = 1;
          sideDistX = (mapX + 1.0 - s.playerX) * deltaDistX;
        }

        if (rayDirY < 0) {
          stepY = -1;
          sideDistY = (s.playerY - mapY) * deltaDistY;
        } else {
          stepY = 1;
          sideDistY = (mapY + 1.0 - s.playerY) * deltaDistY;
        }

        let hit = 0;
        let side = 0;
        let steps = 0;
        while (hit === 0 && steps < 42) {
          steps++;
          if (sideDistX < sideDistY) {
            sideDistX += deltaDistX;
            mapX += stepX;
            side = 0;
          } else {
            sideDistY += deltaDistY;
            mapY += stepY;
            side = 1;
          }
          if (mapX < 0 || mapY < 0 || mapX >= 16 || mapY >= 16) {
            hit = 1;
            break;
          }
          if (s.map[mapY][mapX] > 0) {
            hit = s.map[mapY][mapX];
          }
        }

        const perpWallDist =
          side === 0
            ? Math.max(0.1, sideDistX - deltaDistX)
            : Math.max(0.1, sideDistY - deltaDistY);

        zBuffer[x] = perpWallDist;
        zBuffer[x + 1] = perpWallDist;

        const lineHeight = Math.floor(H / perpWallDist);
        const drawStart = Math.floor(-lineHeight / 2 + horizonY);

        let wallX =
          side === 0 ? s.playerY + perpWallDist * rayDirY : s.playerX + perpWallDist * rayDirX;
        wallX -= Math.floor(wallX);

        const tex = textures[hit] || textures[1];
        const texX = Math.max(0, Math.min(63, Math.floor(wallX * 64)));

        ctx.drawImage(tex, texX, 0, 1, 64, x + shakeX, drawStart, 2, lineHeight);

        // Lighting calculation: distance fog + flashlight cone + muzzle flash + flicker
        const centerDist = Math.abs(cameraX);
        let light = Math.max(0.08, 1 - perpWallDist / (cfg.outdoor ? 12 : 8.5));
        if (s.flashlightOn && s.battery > 0) {
          const coneBoost = Math.max(0, 1 - centerDist * 1.9) * Math.max(0, 1 - perpWallDist / 9);
          light = Math.min(1, light + coneBoost * 0.85);
        } else {
          light *= 0.42;
        }
        if (s.muzzleFlashTimer > 0 && perpWallDist < 7.5) {
          light = Math.min(1, light + 0.75);
        }
        if (s.phase === 2) {
          light *= s.flickerLevel;
        }
        if (side === 1) {
          light *= 0.78;
        }

        const darkness = Math.max(0, Math.min(0.94, 1 - light));
        if (darkness > 0.02) {
          ctx.fillStyle = `rgba(6, 7, 10, ${darkness.toFixed(2)})`;
          ctx.fillRect(x + shakeX, drawStart, 2, lineHeight);
        }
      }

      // 3. Z-SORTED BILLBOARD SPRITES
      const sortedSprites = s.sprites
        .filter((sp) => sp.alive)
        .map((sp) => ({
          sp,
          distSq: (sp.x - s.playerX) ** 2 + (sp.y - s.playerY) ** 2
        }))
        .sort((a, b) => b.distSq - a.distSq);

      const invDet = 1.0 / (planeX * dirY - dirX * planeY);

      for (const { sp } of sortedSprites) {
        const spriteX = sp.x - s.playerX;
        const spriteY = sp.y - s.playerY;

        const transformX = invDet * (dirY * spriteX - dirX * spriteY);
        const transformY = invDet * (-planeY * spriteX + planeX * spriteY);
        if (transformY <= 0.22) continue;

        const drawDist = Math.max(0.35, transformY);
        const spriteScreenX = Math.floor((W / 2) * (1 + transformX / transformY));
        const spriteHeight = Math.abs(Math.floor(H / drawDist));
        const isWide = sp.kind === 'falcon';
        const spriteWidth = isWide ? Math.floor(spriteHeight * 1.45) : Math.floor(spriteHeight * 0.65);

        const drawStartY = Math.floor(horizonY - spriteHeight / 2);
        const drawStartX = Math.floor(spriteScreenX - spriteWidth / 2);

        // Visibility check across strip against ZBuffer
        let visibleCols = 0;
        const startCheck = Math.max(0, drawStartX & ~1);
        const endCheck = Math.min(W - 2, drawStartX + spriteWidth);
        for (let cx = startCheck; cx <= endCheck; cx += 4) {
          if (transformY < zBuffer[cx]) {
            visibleCols++;
            break;
          }
        }
        if (visibleCols === 0) continue;

        ctx.save();
        ctx.beginPath();
        for (let cx = startCheck; cx <= endCheck; cx += 2) {
          if (transformY < zBuffer[cx]) {
            ctx.rect(cx, 0, 2, H);
          }
        }
        ctx.clip();

        const sx = drawStartX + shakeX;
        const sy = drawStartY;
        const sw = spriteWidth;
        const sh = spriteHeight;

        const nowMs = performance.now();
        let spriteImg: HTMLCanvasElement;
        let yOffset = 0;

        if (sp.kind === 'evidence') {
          if (sp.id === 'ev-1' || sp.id === 'ev-2' || sp.id === 'ev-8') {
            spriteImg = pixelSprites.evidence_plate;
          } else if (sp.id === 'ev-4' || sp.id === 'ev-2b' || sp.id === 'ev-7') {
            spriteImg = pixelSprites.evidence_ledger;
          } else {
            spriteImg = pixelSprites.evidence_folder;
          }
          // Subtle warm amber beacon pulse beneath clue so it reads cleanly in the dark
          const pulse = 0.16 + 0.1 * Math.sin(nowMs * 0.005);
          ctx.fillStyle = `rgba(245, 158, 11, ${pulse.toFixed(2)})`;
          ctx.beginPath();
          ctx.ellipse(sx + sw / 2, sy + sh * 0.88, sw * 0.42, sh * 0.08, 0, 0, Math.PI * 2);
          ctx.fill();
        } else if (sp.kind === 'battery') {
          spriteImg = pixelSprites.battery;
        } else if (sp.kind === 'ammo') {
          spriteImg = pixelSprites.ammo;
        } else if (sp.kind === 'prisoner') {
          spriteImg = pixelSprites.prisoner;
        } else if (sp.kind === 'patota') {
          const isFiringOrStriding =
            sp.alerted && (sp.attackCooldown > 1.25 || Math.floor(nowMs / 240) % 2 === 1);
          spriteImg = isFiringOrStriding ? pixelSprites.patota_1 : pixelSprites.patota_0;
        } else if (sp.kind === 'silenciado') {
          spriteImg = pixelSprites.silenciado;
          yOffset = Math.sin(nowMs * 0.004) * (sh * 0.03);
        } else if (sp.kind === 'ojo') {
          spriteImg = Math.floor(nowMs / 160) % 2 === 0 ? pixelSprites.ojo_0 : pixelSprites.ojo_1;
          yOffset = Math.sin(nowMs * 0.006) * (sh * 0.05);
        } else {
          spriteImg = pixelSprites.falcon;
        }

        ctx.drawImage(spriteImg, sx, sy + yOffset, sw, sh);

        // Hit flash highlight when struck by gunfire or flashlight burn
        if (sp.hitFlash > 0) {
          ctx.fillStyle = sp.kind === 'silenciado' ? 'rgba(254, 240, 138, 0.45)' : 'rgba(239, 68, 68, 0.45)';
          ctx.fillRect(sx, sy + yOffset, sw, sh);
        } else if (
          transformY > 6.2 &&
          !s.flashlightOn &&
          (sp.kind === 'patota' || sp.kind === 'silenciado' || sp.kind === 'prisoner')
        ) {
          // Subtle darkness attenuation only when flashlight is off at long range
          const shade = Math.min(0.45, (transformY - 6.2) * 0.1);
          ctx.fillStyle = `rgba(6, 7, 10, ${shade.toFixed(2)})`;
          ctx.fillRect(sx, sy + yOffset, sw, sh);
        }

        // Diegetic proximity prompt for clues & prisoner
        if (sp.kind === 'evidence' && transformY < 3.6) {
          ctx.fillStyle = '#fbbf24';
          ctx.font = 'bold 9px monospace';
          ctx.fillText('PRUEBA', sx + sw * 0.15, sy + sh * 0.25);
        } else if (sp.kind === 'prisoner' && !sp.rescued && transformY < 3.5) {
          ctx.fillStyle = '#fbbf24';
          ctx.font = 'bold 10px monospace';
          ctx.fillText('[E] RESCATAR', sx, sy + sh * 0.08);
        }

        // Subtle health bar when damaged or alerted
        if (
          (sp.kind === 'patota' || sp.kind === 'silenciado' || sp.kind === 'ojo' || sp.kind === 'falcon') &&
          (sp.hp < sp.maxHp || sp.alerted)
        ) {
          const barW = Math.max(18, Math.min(48, sw * 0.6));
          const barX = sx + sw / 2 - barW / 2;
          const barY = sy + sh * 0.04;
          ctx.fillStyle = 'rgba(0,0,0,0.75)';
          ctx.fillRect(barX, barY, barW, 4);
          ctx.fillStyle = '#dc2626';
          ctx.fillRect(barX, barY, barW * Math.max(0, sp.hp / sp.maxHp), 4);
        }

        ctx.restore();
      }

      // 4. BUENOS AIRES FALLING RAIN (Phase 3)
      if (cfg.outdoor) {
        ctx.strokeStyle = 'rgba(203, 213, 225, 0.28)';
        ctx.lineWidth = 1;
        ctx.beginPath();
        for (const drop of s.rainDrops) {
          ctx.moveTo(drop.x, drop.y);
          ctx.lineTo(drop.x - 3, drop.y + drop.len);
        }
        ctx.stroke();
      }

      // 5. DOOM-STYLE FIRST-PERSON WEAPON VIEWMODEL
      const wBobX = Math.cos(s.bobPhase * 0.5) * 8 * s.bobAmount;
      const wBobY = Math.abs(Math.sin(s.bobPhase)) * 10 * s.bobAmount;
      const reloadDrop = s.reloadingTimer > 0 ? Math.sin((s.reloadingTimer / 0.85) * Math.PI) * 55 : 0;
      const wx = W / 2 + wBobX + shakeX;
      const wy = H + wBobY + s.recoilOffset + reloadDrop;

      // Muzzle flash behind barrel (only pistol)
      if (s.muzzleFlashTimer > 0 && s.weapon === 'pistol') {
        ctx.fillStyle = 'rgba(251, 191, 36, 0.88)';
        ctx.beginPath();
        ctx.moveTo(wx, wy - 138);
        ctx.lineTo(wx - 24, wy - 115);
        ctx.lineTo(wx - 8, wy - 102);
        ctx.lineTo(wx + 24, wy - 118);
        ctx.closePath();
        ctx.fill();
      }

      if (s.weapon === 'pistol') {
        // Ballester-Molina .45
        ctx.fillStyle = '#18181b';
        ctx.fillRect(wx - 11, wy - 96, 22, 64);
        ctx.fillStyle = '#3f3f46';
        ctx.fillRect(wx - 9, wy - 94, 18, 42);
        ctx.fillStyle = '#78350f';
        ctx.fillRect(wx - 10, wy - 38, 20, 40);
      } else {
        // Cuchillo Tramontina (wooden handle + brass rivets + serrated stainless blade)
        const swing = s.recoilOffset / 16;
        ctx.save();
        ctx.translate(wx + 34 - swing * 52, wy - 10 - swing * 22);
        ctx.rotate(-0.34 - swing * 0.62);

        // Wooden handle
        ctx.fillStyle = '#78350f';
        ctx.fillRect(-9, -46, 18, 56);
        ctx.fillStyle = '#451a03';
        ctx.fillRect(-9, -46, 5, 56);
        // Brass rivets
        ctx.fillStyle = '#d97706';
        ctx.fillRect(-2, -34, 4, 4);
        ctx.fillRect(-2, -16, 4, 4);

        // Brushed stainless steel blade
        ctx.fillStyle = '#cbd5e1';
        ctx.beginPath();
        ctx.moveTo(-6, -46);
        ctx.lineTo(-7, -124);
        ctx.lineTo(0, -142);
        ctx.lineTo(7, -118);
        ctx.lineTo(6, -46);
        ctx.closePath();
        ctx.fill();

        // Highlight edge + Tramontina serrations
        ctx.fillStyle = '#f8fafc';
        ctx.fillRect(2, -122, 3, 74);
        ctx.fillStyle = '#475569';
        for (let tooth = -114; tooth < -52; tooth += 8) {
          ctx.fillRect(4, tooth, 3, 3);
        }

        ctx.restore();
      }

      // 6. PARANOIA VHS DISTORTION & DAMAGE FLASH
      if (s.paranoia > 55) {
        const intensity = (s.paranoia - 55) / 45;
        ctx.fillStyle = `rgba(185, 28, 28, ${(intensity * 0.14).toFixed(2)})`;
        ctx.fillRect(0, 0, W, H);
        // Horizontal static tear bars
        const bars = Math.floor(intensity * 6);
        for (let b = 0; b < bars; b++) {
          ctx.fillStyle = 'rgba(231, 226, 216, 0.14)';
          ctx.fillRect(0, Math.random() * H, W, 1 + Math.random() * 2);
        }
      }

      if (s.damageFlashTimer > 0) {
        ctx.fillStyle = `rgba(185, 28, 28, ${(s.damageFlashTimer * 1.4).toFixed(2)})`;
        ctx.fillRect(0, 0, W, H);
      }

      // Cinematic Noir Vignette
      const vig = ctx.createRadialGradient(W / 2, H / 2, H * 0.28, W / 2, H / 2, W * 0.65);
      vig.addColorStop(0, 'rgba(0, 0, 0, 0)');
      vig.addColorStop(1, 'rgba(5, 5, 7, 0.56)');
      ctx.fillStyle = vig;
      ctx.fillRect(0, 0, W, H);

      // Crosshair
      ctx.strokeStyle = 'rgba(231, 226, 216, 0.72)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(W / 2 - 7, H / 2);
      ctx.lineTo(W / 2 - 2, H / 2);
      ctx.moveTo(W / 2 + 2, H / 2);
      ctx.lineTo(W / 2 + 7, H / 2);
      ctx.moveTo(W / 2, H / 2 - 7);
      ctx.lineTo(W / 2, H / 2 - 2);
      ctx.moveTo(W / 2, H / 2 + 2);
      ctx.lineTo(W / 2, H / 2 + 7);
      ctx.stroke();
    };

    const loop = (now: number) => {
      const rawDt = (now - lastTime) / 1000;
      lastTime = now;
      const dt = Math.min(rawDt, 0.05);

      stepSimulation(dt);
      renderFrame();

      hudSyncAccum += dt;
      if (hudSyncAccum >= 0.09) {
        hudSyncAccum = 0;
        syncHud();
      }

      animId = requestAnimationFrame(loop);
    };

    animId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(animId);
  }, [screen, fireActiveWeapon, loadPhase, syncHud]);

  const toggleMute = () => {
    const next = !muted;
    setMuted(next);
    soundEngine.setMuted(next);
    if (!next && screen === 'PLAYING') {
      soundEngine.startRainAmbience(0.05);
    }
  };

  const toggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full bg-[#070709] border border-stone-800 overflow-hidden select-none"
    >
      {/* Top Noir Field Header */}
      <div className="flex flex-wrap items-center justify-between gap-4 px-5 py-3 bg-[#101013] border-b border-stone-800/80 text-xs font-mono">
        <div className="flex items-center gap-4 min-w-0">
          <span className="text-red-500 font-semibold tracking-widest whitespace-nowrap">
            {hud.year}
          </span>
          <span className="text-stone-600" aria-hidden="true">
            ·
          </span>
          <span className="text-stone-200 font-medium truncate">{hud.phaseTitle}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => setShowCroquis((c) => !c)}
            className="px-2.5 py-1 border border-stone-700 text-stone-300 hover:text-white hover:border-stone-500 transition-colors"
            title="Mostrar/ocultar croquis táctico (Tab)"
          >
            Croquis (Tab)
          </button>
          <button
            onClick={toggleMute}
            className="p-1.5 border border-stone-700 text-stone-300 hover:text-white transition-colors"
            title={muted ? 'Activar sonido' : 'Silenciar'}
          >
            {muted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
          </button>
          <button
            onClick={toggleFullscreen}
            className="p-1.5 border border-stone-700 text-stone-300 hover:text-white transition-colors"
            title="Pantalla completa"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          {screen === 'PLAYING' && (
            <button
              onClick={() => setScreen('PAUSED')}
              className="px-2.5 py-1 border border-stone-700 text-stone-300 hover:text-white transition-colors flex items-center gap-1.5"
            >
              <Pause className="w-3.5 h-3.5" /> Pausa
            </button>
          )}
        </div>
      </div>

      {/* Main First-Person Doom Viewport */}
      <div className="relative w-full aspect-video max-h-[68vh] bg-black flex items-center justify-center">
        <canvas
          ref={canvasRef}
          width={560}
          height={315}
          onMouseDown={(e) => {
            if (screen !== 'PLAYING') return;
            (document.activeElement as HTMLElement | null)?.blur?.();
            simRef.current.dragging = true;
            simRef.current.lastMouseX = e.clientX;
            if (!pointerLocked && canvasRef.current?.requestPointerLock) {
              try {
                const maybePromise = canvasRef.current.requestPointerLock() as unknown as Promise<void> | undefined;
                if (maybePromise && typeof maybePromise.catch === 'function') {
                  maybePromise.catch(() => {});
                }
              } catch {
                // Drag look fallback stays active
              }
            }
            if (e.button === 0) {
              fireActiveWeapon();
            }
          }}
          className="w-full h-full object-contain cursor-crosshair block"
          style={{ imageRendering: 'pixelated' }}
        />

        {/* Optional Corner Paper Croquis (Tab) */}
        {screen === 'PLAYING' && showCroquis && (
          <div className="absolute top-4 right-4 p-2.5 bg-[#111114]/95 border border-stone-700 pointer-events-none">
            <div className="text-[10px] font-mono text-stone-400 mb-1.5">CROQUIS DEL SECTOR</div>
            <div
              className="grid gap-0"
              style={{ gridTemplateColumns: 'repeat(16, 7px)', gridTemplateRows: 'repeat(16, 7px)' }}
            >
              {simRef.current.map.flatMap((row, ry) =>
                row.map((cell, rx) => {
                  const isPlayer =
                    Math.floor(simRef.current.playerX) === rx &&
                    Math.floor(simRef.current.playerY) === ry;
                  const hasEvidence = simRef.current.sprites.some(
                    (sp) =>
                      sp.alive &&
                      (sp.kind === 'evidence' || sp.kind === 'prisoner') &&
                      Math.floor(sp.x) === rx &&
                      Math.floor(sp.y) === ry
                  );
                  const hasEnemy = simRef.current.sprites.some(
                    (sp) =>
                      sp.alive &&
                      (sp.kind === 'patota' ||
                        sp.kind === 'silenciado' ||
                        sp.kind === 'ojo' ||
                        sp.kind === 'falcon') &&
                      Math.floor(sp.x) === rx &&
                      Math.floor(sp.y) === ry
                  );
                  return (
                    <div
                      key={`${rx}-${ry}`}
                      style={{
                        width: 7,
                        height: 7,
                        backgroundColor: isPlayer
                          ? '#38bdf8'
                          : hasEnemy
                          ? '#ef4444'
                          : hasEvidence
                          ? '#fbbf24'
                          : cell === 4 || cell === 8
                          ? '#b91c1c'
                          : cell > 0
                          ? '#3f3f46'
                          : '#09090b'
                      }}
                    />
                  );
                })
              )}
            </div>
          </div>
        )}

        {/* Radio / Objective Toast Overlay (Pointer-events-none) */}
        {screen === 'PLAYING' && hud.statusMessage && (
          <div className="absolute top-4 left-4 max-w-md px-3.5 py-2 bg-[#0c0c0e]/90 border border-stone-700/80 text-xs font-mono text-stone-200 pointer-events-none">
            {hud.statusMessage}
          </div>
        )}

        {/* TITLE SCREEN OVERLAY */}
        {screen === 'TITLE' && (
          <div className="absolute inset-0 bg-[#08080a]/95 flex flex-col items-center justify-center p-8 text-center">
            <div className="noir-stamp px-3 py-1 text-[11px] font-mono font-semibold mb-4">
              EXPEDIENTE ACTIVO · PRIMERA PERSONA
            </div>
            <h2 className="font-display text-4xl sm:text-5xl font-bold tracking-tight text-[#e7e2d8] uppercase">
              Sombra y Silencio
            </h2>
            <p className="text-stone-400 text-sm max-w-xl mt-3 leading-relaxed">
              En la piel de Martín Sosa (tipógrafo de Avellaneda que busca a su hermana
              desaparecida Lucía), recorré La Plata durante la Noche de los Lápices, la imprenta
              clandestina, el sótano de detención, Avenida Corrientes y la Planta TV 78 del Mundial.
            </p>

            <div className="mt-6 flex flex-wrap justify-center gap-4 text-xs font-mono text-stone-400">
              <span>WASD Mover</span>
              <span aria-hidden="true">·</span>
              <span>Mouse / ←→ Apuntar</span>
              <span aria-hidden="true">·</span>
              <span>Clic / Espacio Disparar</span>
              <span aria-hidden="true">·</span>
              <span>F Linterna</span>
              <span aria-hidden="true">·</span>
              <span>R Recargar</span>
              <span aria-hidden="true">·</span>
              <span>1–2 Pistola / Tramontina</span>
            </div>

            <button
              onClick={() => startGame(1, true)}
              className="mt-7 px-7 py-3 bg-[#991b1b] hover:bg-[#b91c1c] text-white font-display text-base tracking-wider uppercase transition-colors flex items-center gap-2.5 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" /> Iniciar Infiltración (Fase 1)
            </button>

            <div className="mt-4 flex flex-wrap justify-center gap-2 text-[11px] font-mono">
              <button
                onClick={() => startGame(1, true)}
                className="px-3 py-1 border border-stone-700 text-stone-300 hover:border-amber-500 hover:text-white transition-colors cursor-pointer"
              >
                Fase 1: Noche de los Lápices
              </button>
              <button
                onClick={() => startGame(2, true)}
                className="px-3 py-1 border border-stone-700 text-stone-300 hover:border-amber-500 hover:text-white transition-colors cursor-pointer"
              >
                Fase 2: Imprenta
              </button>
              <button
                onClick={() => startGame(3, true)}
                className="px-3 py-1 border border-stone-700 text-stone-300 hover:border-amber-500 hover:text-white transition-colors cursor-pointer"
              >
                Fase 3: Sótano
              </button>
              <button
                onClick={() => startGame(4, true)}
                className="px-3 py-1 border border-stone-700 text-stone-300 hover:border-amber-500 hover:text-white transition-colors cursor-pointer"
              >
                Fase 4: Av. Corrientes
              </button>
              <button
                onClick={() => startGame(5, true)}
                className="px-3 py-1 border border-stone-700 text-stone-300 hover:border-amber-500 hover:text-white transition-colors cursor-pointer"
              >
                Fase 5: TV 78 Mundial
              </button>
              <button
                onClick={() => startGame(6, true)}
                className="px-3 py-1 border border-stone-700 text-stone-300 hover:border-amber-500 hover:text-white transition-colors cursor-pointer"
              >
                Fase 6: Plaza de Mayo
              </button>
              <button
                onClick={() => startGame(7, true)}
                className="px-3 py-1 border border-stone-700 text-stone-300 hover:border-amber-500 hover:text-white transition-colors cursor-pointer"
              >
                Fase 7: Democracia 83
              </button>
            </div>
          </div>
        )}

        {/* LEVEL TRANSITION / LOADING LORE SCREEN */}
        {screen === 'TRANSITION' && (
          <div className="absolute inset-0 bg-[#08080a]/96 flex flex-col items-center justify-center p-6 sm:p-10 text-center overflow-y-auto">
            <div className="text-[11px] font-mono text-amber-500 tracking-widest uppercase">
              CARGANDO SECTOR · {PHASE_MAPS[hud.phase].year}
            </div>
            <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#e7e2d8] uppercase mt-2">
              {PHASE_MAPS[hud.phase].transitionTitle}
            </h3>
            <p className="text-stone-300 text-sm max-w-2xl mt-3 leading-relaxed">
              {PHASE_MAPS[hud.phase].transitionLore}
            </p>

            {hud.collectedNotes.length > 0 && (
              <div className="mt-5 w-full max-w-2xl bg-[#111114] border border-stone-800 p-4 text-left space-y-2.5 max-h-40 overflow-y-auto">
                <div className="text-[10px] font-mono text-red-500 uppercase tracking-wider">
                  Pruebas y Testimonios Leídos Hasta Ahora
                </div>
                {hud.collectedNotes.map((note, idx) => (
                  <div key={idx} className="text-xs border-t border-stone-800/70 pt-2">
                    <span className="font-mono text-amber-400 font-semibold">{note.title}: </span>
                    <span className="text-stone-300">{note.lore}</span>
                  </div>
                ))}
              </div>
            )}

            <button
              onClick={() => {
                setScreen('PLAYING');
                soundEngine.startRainAmbience(0.05);
                soundEngine.playFlashlightClick();
              }}
              className="mt-6 px-7 py-2.5 bg-[#991b1b] hover:bg-[#b91c1c] text-white font-display text-sm tracking-wider uppercase flex items-center gap-2 cursor-pointer"
            >
              <Play className="w-4 h-4 fill-current" /> Ingresar al Sector (Enter)
            </button>
          </div>
        )}

        {/* PAUSED OVERLAY */}
        {screen === 'PAUSED' && (
          <div className="absolute inset-0 bg-[#08080a]/90 flex flex-col items-center justify-center p-6 text-center">
            <h3 className="font-display text-3xl font-bold text-[#e7e2d8] uppercase">
              Operación en Pausa
            </h3>
            <p className="text-xs font-mono text-stone-400 mt-2">
              Hacé clic en el visor para capturar el puntero y apuntar libremente.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <button
                onClick={() => setScreen('PLAYING')}
                className="px-6 py-2.5 bg-[#991b1b] hover:bg-[#b91c1c] text-white text-sm font-medium transition-colors cursor-pointer"
              >
                Continuar
              </button>
              {onOpenArchives && (
                <button
                  onClick={onOpenArchives}
                  className="px-5 py-2.5 border border-amber-700/70 text-amber-400 hover:border-amber-500 text-sm transition-colors cursor-pointer"
                >
                  Ir a Archivos
                </button>
              )}
              <button
                onClick={() => startGame(1, true)}
                className="px-5 py-2.5 border border-stone-700 text-stone-300 hover:text-white text-sm transition-colors cursor-pointer"
              >
                Reiniciar desde Fase 1
              </button>
            </div>
          </div>
        )}

        {/* TRAGIC & DEMOCRATIC VICTORY EPILOGUE OVERLAY */}
        {screen === 'VICTORY' && (
          <div className="absolute inset-0 bg-[#08080a]/96 flex flex-col items-center justify-center p-6 sm:p-8 text-center overflow-y-auto">
            {(() => {
              const chapters = GAME_CONCEPT.finalTragico.capitulos;
              const currentCap = chapters[endingBeat] || chapters[0];
              const isLastBeat = endingBeat >= chapters.length - 1;
              return (
                <div className="max-w-2xl w-full space-y-5 my-auto">
                  <div className="flex flex-col items-center gap-2">
                    <Award
                      className={`w-9 h-9 ${
                        isLastBeat ? 'text-amber-400' : 'text-red-500'
                      }`}
                    />
                    <div className="text-[11px] font-mono text-amber-500 tracking-widest uppercase">
                      EPÍLOGO ({endingBeat + 1} / {chapters.length}) · {currentCap.fecha}
                    </div>
                    <h3 className="font-display text-3xl sm:text-4xl font-bold text-[#e7e2d8] uppercase leading-tight">
                      {currentCap.encabezado}
                    </h3>
                  </div>

                  <div
                    className={`border p-5 sm:p-6 text-left space-y-3 ${
                      endingBeat === 0
                        ? 'bg-[#150c0e] border-red-900/80'
                        : endingBeat === 2
                        ? 'bg-[#121310] border-amber-700/70'
                        : 'bg-[#121215] border-stone-800'
                    }`}
                  >
                    <p className="text-stone-200 text-sm sm:text-[15px] leading-relaxed">
                      {currentCap.texto}
                    </p>

                    {isLastBeat && (
                      <div className="pt-3 border-t border-stone-800 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono">
                        <span className="text-amber-400">
                          MEMORIA DE MARTÍN SOSA · 1949–1978
                        </span>
                        <span className="text-stone-400">
                          +2 Epílogos desbloqueados en la pestaña Archivos
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Beat selector indicators */}
                  <div className="flex items-center justify-center gap-2">
                    {chapters.map((cap, idx) => (
                      <button
                        key={cap.fecha}
                        onClick={() => setEndingBeat(idx)}
                        className={`px-3 py-1 text-[11px] font-mono border transition-colors cursor-pointer ${
                          endingBeat === idx
                            ? 'bg-[#991b1b] border-[#b91c1c] text-white'
                            : 'border-stone-700 text-stone-400 hover:text-white'
                        }`}
                      >
                        {idx === 0 ? '1978 · Caída' : idx === 1 ? '1980 · Exilio' : '1983 · Democracia'}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap justify-center gap-3 pt-1">
                    {!isLastBeat ? (
                      <button
                        onClick={() => setEndingBeat((b) => Math.min(chapters.length - 1, b + 1))}
                        className="px-6 py-2.5 bg-[#991b1b] hover:bg-[#b91c1c] text-white font-display text-sm tracking-wider uppercase cursor-pointer"
                      >
                        Continuar Crónica
                      </button>
                    ) : (
                      onOpenArchives && (
                        <button
                          onClick={onOpenArchives}
                          className="px-6 py-2.5 bg-[#991b1b] hover:bg-[#b91c1c] text-white text-sm font-medium cursor-pointer"
                        >
                          Escuchar Epílogos en Archivos
                        </button>
                      )
                    )}
                    <button
                      onClick={() => startGame(1, true)}
                      className="px-6 py-2.5 border border-stone-700 text-stone-200 hover:border-stone-500 text-sm font-medium flex items-center gap-2 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" /> Volver a Jugar
                    </button>
                  </div>
                </div>
              );
            })()}
          </div>
        )}

        {/* GAME OVER OVERLAY */}
        {screen === 'GAMEOVER' && (
          <div className="absolute inset-0 bg-[#0a0405]/95 flex flex-col items-center justify-center p-8 text-center">
            <Skull className="w-10 h-10 text-red-600 mb-3" />
            <h3 className="font-display text-4xl font-bold text-red-500 uppercase">
              {hud.deathReason === 'paranoia' ? 'Colapso por Paranoia (100%)' : 'Operativo Caído'}
            </h3>
            <p className="text-stone-400 text-sm max-w-md mt-2">
              {hud.deathReason === 'paranoia'
                ? 'La oscuridad y la persecución quebraron la cordura del enlace clandestino. Usá la linterna y las pruebas para mantener la lucidez.'
                : 'La patrulla o la oscuridad cerraron la vía de escape. Reintentá la incursión usando cobertura y sigilo.'}
            </p>
            <button
              onClick={() => startGame(simRef.current.phase, false)}
              className="mt-6 px-6 py-2.5 bg-[#991b1b] hover:bg-[#b91c1c] text-white text-sm font-medium flex items-center gap-2"
            >
              <RotateCcw className="w-4 h-4" /> Reintentar Fase {simRef.current.phase}
            </button>
          </div>
        )}
      </div>

      {/* Classic Doom-Inspired Noir Bottom Status Bar */}
      <div className="grid grid-cols-2 sm:grid-cols-5 bg-[#121215] border-t border-stone-800 divide-y sm:divide-y-0 sm:divide-x divide-stone-800 font-mono text-xs">
        <div className="px-4 py-3 flex flex-col justify-between">
          <span className="text-[10px] text-stone-500 uppercase tracking-wider">Integridad</span>
          <div className="flex items-baseline justify-between mt-1">
            <span
              className={`text-xl font-bold tabular-nums ${
                hud.hp <= 30 ? 'text-red-500' : 'text-[#e7e2d8]'
              }`}
            >
              {hud.hp}%
            </span>
            <span className="text-[10px] text-stone-500">
              {hud.hp > 60 ? 'ESTABLE' : hud.hp > 30 ? 'HERIDO' : 'CRÍTICO'}
            </span>
          </div>
        </div>

        <div className="px-4 py-3 flex flex-col justify-between">
          <span className="text-[10px] text-stone-500 uppercase tracking-wider">Paranoia</span>
          <div className="flex items-baseline justify-between mt-1">
            <span
              className={`text-xl font-bold tabular-nums ${
                hud.paranoia >= 65 ? 'text-red-400' : 'text-amber-400'
              }`}
            >
              {hud.paranoia}%
            </span>
            <span className="text-[10px] text-stone-500 flex items-center gap-1">
              <ShieldAlert className="w-3 h-3" />{' '}
              {hud.paranoia >= 65 ? 'PÁNICO' : hud.paranoiaFloor >= 50 ? 'MÍN 50%' : 'LÚCIDO'}
            </span>
          </div>
        </div>

        <div className="px-4 py-3 flex flex-col justify-between">
          <span className="text-[10px] text-stone-500 uppercase tracking-wider">Linterna (F)</span>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-xl font-bold tabular-nums text-[#e7e2d8]">{hud.battery}%</span>
            <button
              onClick={() => {
                simRef.current.flashlightOn = !simRef.current.flashlightOn;
                soundEngine.playFlashlightClick();
                syncHud();
              }}
              className={`text-[10px] px-2 py-0.5 border ${
                hud.flashlightOn
                  ? 'border-amber-600/70 text-amber-400'
                  : 'border-stone-700 text-stone-500'
              } flex items-center gap-1`}
            >
              <Flashlight className="w-3 h-3" /> {hud.flashlightOn ? 'ENCENDIDA' : 'APAGADA'}
            </button>
          </div>
        </div>

        <div className="px-4 py-3 flex flex-col justify-between">
          <span className="text-[10px] text-stone-500 uppercase tracking-wider">
            {WEAPONS[hud.weapon].name} · {WEAPONS[hud.weapon].caliber}
          </span>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-xl font-bold tabular-nums text-[#e7e2d8]">
              {hud.weapon === 'knife'
                ? 'ILIMITADO'
                : hud.reloading
                ? 'REC...'
                : `${hud.mag[hud.weapon]} / ${hud.reserve[hud.weapon]}`}
            </span>
            <div className="flex gap-1">
              {(['pistol', 'knife'] as WeaponId[]).map((wid, idx) => (
                <button
                  key={wid}
                  disabled={!hud.unlockedWeapons[wid]}
                  onClick={() => {
                    if (!hud.unlockedWeapons[wid]) return;
                    simRef.current.weapon = wid;
                    soundEngine.playClick(wid === 'knife' ? 760 : 600);
                    syncHud();
                  }}
                  className={`w-5 h-5 text-[10px] border transition-colors ${
                    hud.weapon === wid
                      ? 'bg-[#991b1b] border-[#b91c1c] text-white'
                      : hud.unlockedWeapons[wid]
                      ? 'border-stone-700 text-stone-300 hover:border-stone-500'
                      : 'border-stone-800 text-stone-700 cursor-not-allowed'
                  }`}
                  title={WEAPONS[wid].name}
                >
                  {idx + 1}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="col-span-2 sm:col-span-1 px-4 py-3 flex flex-col justify-between">
          <span className="text-[10px] text-stone-500 uppercase tracking-wider">
            Peso de la Verdad
          </span>
          <div className="flex items-baseline justify-between mt-1">
            <span className="text-xl font-bold tabular-nums text-amber-400">
              {hud.evidenceCount}/{hud.evidenceTotal}
            </span>
            <span className="text-[10px] text-stone-400 flex items-center gap-1">
              <FileCheck className="w-3 h-3" />
              {hud.exitUnlocked ? 'SALIDA ABIERTA' : 'BUSCANDO'}
            </span>
          </div>
        </div>
      </div>

      {/* Quick Action Bar for Touch / Non-Pointer-Lock Convenience */}
      <div className="px-5 py-2.5 bg-[#0c0c0e] border-t border-stone-800/80 flex flex-wrap items-center justify-between gap-3 text-[11px] font-mono text-stone-400">
        <span>
          Controles: <strong className="text-stone-200">WASD</strong> Mover ·{' '}
          <strong className="text-stone-200">Clic / Arrastrar / ←→</strong> Mirar ·{' '}
          <strong className="text-stone-200">E</strong> Interactuar / Salir ·{' '}
          <strong className="text-stone-200">1–2</strong> Pistola / Tramontina
        </span>
        <div className="flex items-center gap-2">
          <button
            onClick={(e) => {
              e.currentTarget.blur();
              fireActiveWeapon();
            }}
            className="px-3 py-1 bg-[#991b1b] hover:bg-[#b91c1c] text-white flex items-center gap-1.5"
          >
            <Crosshair className="w-3 h-3" /> {hud.weapon === 'knife' ? 'Acuchillar' : 'Disparar'}
          </button>
          <button
            disabled={hud.weapon === 'knife'}
            onClick={(e) => {
              e.currentTarget.blur();
              triggerReload();
            }}
            className={`px-3 py-1 border ${
              hud.weapon === 'knife'
                ? 'border-stone-800 text-stone-600 cursor-not-allowed'
                : 'border-stone-700 hover:border-stone-500 text-stone-200'
            }`}
          >
            Recargar (R)
          </button>
          <button
            onClick={(e) => {
              e.currentTarget.blur();
              tryInteract();
            }}
            className="px-3 py-1 border border-amber-700/70 hover:border-amber-500 text-amber-400"
          >
            Interactuar (E)
          </button>
        </div>
      </div>

      {/* Live Collected Evidence Lore Strip */}
      {hud.collectedNotes.length > 0 && (
        <div className="px-5 py-3 bg-[#0f0f12] border-t border-stone-800 space-y-2">
          <div className="text-[10px] font-mono text-amber-500 uppercase tracking-widest">
            Bitácora de Pruebas Recuperadas ({hud.collectedNotes.length})
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
            {hud.collectedNotes.map((note, idx) => (
              <div key={idx} className="bg-[#09090b] border border-stone-800/90 px-3 py-2">
                <div className="font-mono text-[11px] text-amber-400 font-semibold">{note.title}</div>
                <div className="text-stone-300 mt-0.5 leading-relaxed">{note.lore}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
