import React from 'react';
import type { WorkoutDay as WorkoutDayType, Exercise } from '../types';
import ExerciseCard from './ExerciseCard';

interface WorkoutDayProps {
  workout: WorkoutDayType;
  onExerciseSelect: (exercise: Exercise) => void;
}

const WorkoutDay: React.FC<WorkoutDayProps> = ({ workout, onExerciseSelect }) => {
  return (
    <div className="space-y-6">
      <h2 className="text-3xl font-bold text-center text-white mb-4">{workout.titleEnglish}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {workout.exercises.map((exercise, index) => (
          <ExerciseCard key={index} exercise={exercise} onSelect={onExerciseSelect} />
        ))}
      </div>
    </div>
  );
};

export default WorkoutDay;