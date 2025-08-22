import React, { useState } from 'react';
import { WORKOUT_DATA } from './constants';
import type { WorkoutDay as WorkoutDayType, Exercise } from './types';
import WorkoutDay from './components/WorkoutDay';
import ExerciseModal from './components/ExerciseModal';

const App: React.FC = () => {
  const [activeDay, setActiveDay] = useState<string>(WORKOUT_DATA[0].id);
  const [selectedExercise, setSelectedExercise] = useState<Exercise | null>(null);

  const selectedWorkout = WORKOUT_DATA.find(day => day.id === activeDay);

  const handleExerciseSelect = (exercise: Exercise) => {
    setSelectedExercise(exercise);
  };

  const handleCloseModal = () => {
    setSelectedExercise(null);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-gray-100 p-4 md:p-8">
      <header className="text-center mb-8">
        <h1 className="text-4xl md:text-5xl font-bold text-cyan-400">برنامه ورزشی ۳ روزه</h1>
        <p className="text-gray-400 mt-2 text-lg">3-Day Split Workout Plan</p>
      </header>

      <nav className="flex justify-center mb-8 bg-gray-800 rounded-lg p-2 max-w-lg mx-auto shadow-lg">
        {WORKOUT_DATA.map((day: WorkoutDayType) => (
          <button
            key={day.id}
            onClick={() => setActiveDay(day.id)}
            className={`w-1/3 py-2 px-4 text-sm md:text-base font-semibold rounded-md transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-400 focus:ring-opacity-50 ${
              activeDay === day.id
                ? 'bg-cyan-500 text-white shadow-md'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            {day.titleFarsi}
          </button>
        ))}
      </nav>

      <main>
        {selectedWorkout && <WorkoutDay workout={selectedWorkout} onExerciseSelect={handleExerciseSelect} />}
      </main>

      {selectedExercise && (
        <ExerciseModal exercise={selectedExercise} onClose={handleCloseModal} />
      )}

      <footer className="text-center mt-12 text-gray-500 text-sm">
        <p>ساخته شده با 🧠 و 💪</p>
        <p>Built with Brains & Brawn</p>
      </footer>
    </div>
  );
};

export default App;