import React from 'react';
import type { Exercise } from '../types';

interface ExerciseModalProps {
  exercise: Exercise;
  onClose: () => void;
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

const CloseIcon: React.FC<{className?: string}> = ({ className }) => (
    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className={className}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
    </svg>
);

const ExerciseModal: React.FC<ExerciseModalProps> = ({ exercise, onClose }) => {
  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <div 
        className="bg-gray-800 rounded-lg overflow-hidden shadow-2xl max-w-4xl w-full max-h-[90vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()} // Prevent closing modal when clicking inside
      >
        <img src={exercise.imageUrl} alt={exercise.mainMoveEnglish} className="w-full md:w-1/2 h-64 md:h-auto object-cover" />
        
        <div className="p-6 flex-1 flex flex-col overflow-y-auto">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h2 className="text-2xl font-bold text-cyan-400">{exercise.mainMoveFarsi}</h2>
              <p className="text-gray-400">{exercise.mainMoveEnglish}</p>
            </div>
            <button onClick={onClose} className="text-gray-400 hover:text-white transition-colors">
              <CloseIcon className="w-7 h-7" />
            </button>
          </div>

          <div className="flex-grow space-y-4 text-gray-300">
            <div>
              <h4 className="font-semibold text-cyan-300 mb-1">روش انجام:</h4>
              <p>{exercise.instructions}</p>
            </div>

            {exercise.altMoveEnglish !== '—' && (
               <div>
                 <h4 className="font-semibold text-cyan-300 mb-1">حرکت جایگزین:</h4>
                 <p>{exercise.altMoveFarsi} ({exercise.altMoveEnglish})</p>
               </div>
            )}
          </div>
          
          <div className="mt-6 pt-4 border-t border-gray-700 space-y-3 text-lg">
           <div className="flex items-center">
             <RepsIcon className="w-6 h-6 me-3 text-cyan-400" />
             <span className="font-semibold">{exercise.setsReps}</span>
           </div>
           <div className="flex items-center">
             <MuscleIcon className="w-6 h-6 me-3 text-cyan-400" />
             <span>{exercise.muscles}</span>
           </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExerciseModal;