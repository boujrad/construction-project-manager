'use client';
import { Gantt, Task, ViewMode } from 'gantt-task-react';
import 'gantt-task-react/dist/index.css';
export default function ProjectGantt(){
  const tasks: Task[] = [
    { id:'1', name:'Préparation terrain', start:new Date('2024-06-01'), end:new Date('2024-06-15'), progress:100, type:'task' },
    { id:'2', name:'Fondations Villa A', start:new Date('2024-06-16'), end:new Date('2024-07-15'), progress:45, type:'task', dependencies:['1'] },
    { id:'3', name:'Réception provisoire', start:new Date('2025-12-15'), end:new Date('2025-12-15'), progress:0, type:'milestone', dependencies:['2'] }
  ];
  return <Gantt tasks={tasks} viewMode={ViewMode.Month} />;
}
