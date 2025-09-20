export interface DBTask {
  id: string;
  userId: string;
  text: string;
  timerDuration: number;
  isSaved: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface DBTomorrowTask {
  id: string;
  userId: string;
  text: string;
  plannedTime: number;
  createdAt: Date;
}