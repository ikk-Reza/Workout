export interface Exercise {
  mainMoveFarsi: string;
  mainMoveEnglish: string;
  altMoveFarsi: string;
  altMoveEnglish: string;
  instructions: string;
  setsReps: string;
  muscles: string;
  imageUrl: string;
}

export interface WorkoutDay {
  id: string;
  titleFarsi: string;
  titleEnglish: string;
  exercises: Exercise[];
}