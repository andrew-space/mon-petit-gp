'use client';

import { useState, useEffect } from 'react';
import { getNextRace, getRaceStatus } from '@/lib/domain/races';
import { getActiveDrivers } from '@/lib/domain/drivers';
import { readPredictionDraft, writePredictionDraft } from '@/lib/storage/local-draft';
import { Prediction } from '@/types/game';
import { Driver, Race } from '@/types/f1';
import { TrackPreview } from '@/components/races/track-preview';
import { DriverPickerGrid } from '@/components/predictions/driver-picker-grid';

const DEMO_PLAYER_ID = 'demo-player';
const DEMO_LEAGUE_ID = 'demo-league';

export function PredictionsPro() {
  const [drivers, setDrivers] = useState<Driver[]>([]);
  const [nextRace, setNextRace] = useState<Race | null>(null);
  const [activePick, setActivePick] = useState<'p1' | 'p2' | 'p3' | 'pole' | 'fastest'>('p1');
  const [p1, setP1] = useState('');
  const [p2, setP2] = useState('');
  const [p3, setP3] = useState('');
  const [pole, setPole] = useState('');
  const [fastest, setFastest] = useState('');
  const [saved, setSaved] = useState(false);
  const [locked, setLocked] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const race = getNextRace();
    setNextRace(race || null);
    setDrivers(getActiveDrivers());

    if (race) {
      const draft = readPredictionDraft(race.id);
      if (draft) {
        setP1(draft.podium[0] || '');
        setP2(draft.podium[1] || '');
        setP3(draft.podium[2] || '');
        setPole(draft.poleDriverId || '');
        setFastest(draft.fastestLapDriverId || '');
      }

      const status = getRaceStatus(race, new Date());
      setLocked(status !== 'open');
    }
  }, []);

  const getDriverName = (driverId: string) => {
    return drivers.find((d) => d.id === driverId)?.displayName || '?';
  };

  const handleSelectDriver = (driverId: string) => {
    if (activePick === 'p1') {
      setP1(p1 === driverId ? '' : driverId);
    } else if (activePick === 'p2') {
      setP2(p2 === driverId ? '' : driverId);
    } else if (activePick === 'p3') {
      setP3(p3 === driverId ? '' : driverId);
    } else if (activePick === 'pole') {
      setPole(pole === driverId ? '' : driverId);
    } else if (activePick === 'fastest') {
      setFastest(fastest === driverId ? '' : driverId);
    }
  };

  const disabledPodiumDrivers = [p1, p2, p3].filter(Boolean);
  const podium = [p1, p2, p3].filter(Boolean);
  const hasDuplicates = new Set(podium).size !== podium.length;
  const isComplete = p1 && p2 && p3 && pole && fastest;

  const handleSave = () => {
    setError('');
    if (!nextRace) {
      setError('Aucune course trouvée.');
      return;
    }

    if (hasDuplicates) {
      setError('Chaque pilote ne peut être sélectionné qu\'une fois sur le podium.');
      return;
    }

    if (!isComplete) {
      setError('Veuillez compléter tous les champs.');
      return;
    }

    const prediction: Prediction = {
      raceId: nextRace.id,
      playerId: DEMO_PLAYER_ID,
      leagueId: DEMO_LEAGUE_ID,
      podium: [p1, p2, p3],
      poleDriverId: pole,
      fastestLapDriverId: fastest,
      source: 'local',
      submittedAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      locked: false,
    };

    writePredictionDraft(prediction);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  if (!nextRace || drivers.length === 0) {
    return <div className="p-4 text-center text-gray-400">Chargement...</div>;
  }

  return (
    <div className="w-full max-w-5xl mx-auto p-4 space-y-6">
      {/* Race Header */}
      <div className="bg-gradient-to-br from-red-900/20 to-black/40 border border-red-900 rounded-lg p-6">
        <h2 className="text-3xl font-bold text-red-500 mb-2">{nextRace.name}</h2>
        <p className="text-gray-300 mb-1">
          🏁 {nextRace.circuit} • {nextRace.countryCode}
        </p>
        <p className="text-sm text-gray-400">
          {new Date(nextRace.raceAt).toLocaleDateString('fr-FR', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          })}
        </p>
      </div>

      {/* Track Preview */}
      {nextRace && <TrackPreview race={nextRace} className="w-full" />}

      {locked && (
        <div className="bg-red-900/30 border border-red-700 rounded p-4">
          <p className="text-red-300 font-semibold">⏱️ Les pronostics sont verrouillés pour cette course.</p>
        </div>
      )}

      {/* Prediction Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        {[
          { key: 'p1', label: '🥇 P1', value: p1 },
          { key: 'p2', label: '🥈 P2', value: p2 },
          { key: 'p3', label: '🥉 P3', value: p3 },
          { key: 'pole', label: '⚡ Pôle', value: pole },
          { key: 'fastest', label: '🔴 Tour', value: fastest },
        ].map((item) => (
          <button
            key={item.key}
            onClick={() => setActivePick(item.key as any)}
            disabled={locked}
            className={`p-3 rounded-lg transition-all ${
              activePick === item.key
                ? 'bg-red-600 border-2 border-red-400'
                : 'bg-gray-800 border border-gray-700 hover:border-red-600'
            } ${locked ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            <p className="text-xs font-bold text-gray-300">{item.label}</p>
            <p className="text-xs font-bold text-white mt-1 truncate">
              {item.value ? getDriverName(item.value) : '-'}
            </p>
          </button>
        ))}
      </div>

      {/* Driver Grid */}
      <div className="space-y-2">
        <p className="text-sm text-gray-400">
          Sélectionne le pilote pour : <span className="text-red-400 font-bold">{activePick.toUpperCase()}</span>
        </p>
        <div className="bg-gray-900 border border-gray-700 rounded-lg p-4">
          <DriverPickerGrid
            drivers={drivers}
            selectedDriverIds={activePick.startsWith('p') ? [eval(activePick)] : [eval(activePick)]}
            disabledDriverIds={activePick.startsWith('p') ? disabledPodiumDrivers : []}
            onSelectDriver={handleSelectDriver}
          />
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-900/30 border border-red-700 rounded">
          <p className="text-red-300 text-sm">{error}</p>
        </div>
      )}

      {saved && (
        <div className="p-4 bg-green-900/30 border border-green-700 rounded">
          <p className="text-green-300 text-sm">✅ Prono sauvegardé!</p>
        </div>
      )}

      <div className="flex gap-2">
        <button
          onClick={handleSave}
          disabled={locked || hasDuplicates || !isComplete}
          className="flex-1 px-4 py-3 bg-red-600 hover:bg-red-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white font-semibold rounded transition-colors"
        >
          💾 Sauvegarder
        </button>
        <a
          href="/resultats"
          className="flex-1 px-4 py-3 bg-gray-800 hover:bg-gray-700 text-white font-semibold rounded text-center transition-colors"
        >
          📊 Résultats
        </a>
      </div>
    </div>
  );
}
