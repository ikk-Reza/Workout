import React from 'react';
import type { Exercise } from '../types';

interface ExerciseCardProps {
  exercise: Exercise;
  onSelect: (exercise: Exercise) => void;
}

const MuscleIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12.75 19.5v-.75a7.5 7.5 0 0 0-7.5-7.5H4.5m0-6.75h.75c7.87 0 14.25 6.38 14.25 14.25v.75M6 18.75a.75.75 0 1 1-1.5 0 .75.75 0 0 1 1.5 0Z" />
    </svg>
);

const RepsIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 5.25v13.5m-7.5-13.5v13.5" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 5.25h-15a.75.75 0 0 0-.75.75v11.5c0 .414.336.75.75.75h15a.75.75 0 0 0 .75-.75V6a.75.75 0 0 0-.75-.75Z" />
    </svg>
);

const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, onSelect }) => {
  return (
    <div 
      className="bg-gray-800 rounded-lg overflow-hidden shadow-xl transform hover:-translate-y-1 transition-transform duration-300 flex flex-col cursor-pointer"
      onClick={() => onSelect(exercise)}
    >
      <div className="relative">
        <img src={exercise.imageUrl} alt={exercise.mainMoveEnglish} className="w-full h-48 object-cover" />
      </div>
      
      <div className="p-5 flex-grow flex flex-col">
        <div className="flex-grow">
          <h3 className="text-xl font-bold text-cyan-400">{exercise.mainMoveFarsi}</h3>
          <p className="text-gray-400 mb-3 text-sm">{exercise.mainMoveEnglish}</p>
          
          <p className="text-gray-300 text-sm mb-4">{exercise.instructions}</p>
          
          {exercise.altMoveEnglish !== '—' && (
            <div className="mb-4 p-3 bg-gray-700/50 rounded-lg text-sm">
                <p className="text-gray-400">حرکت جایگزین:</p>
                <p className="font-semibold text-cyan-300">{exercise.altMoveFarsi} <span className="text-gray-400 font-normal">({exercise.altMoveEnglish})</span></p>
            </div>
          )}
        </div>

        <div className="mt-auto pt-4 border-t border-gray-700 space-y-3 text-sm">
           <div className="flex items-center">
             <RepsIcon className="w-5 h-5 me-2 text-cyan-400" />
             <span className="font-semibold text-gray-300">{exercise.setsReps}</span>
           </div>
           <div className="flex items-center">
             <MuscleIcon className="w-5 h-5 me-2 text-cyan-400" />
             <span className="text-gray-300">{exercise.muscles}</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ExerciseCard;