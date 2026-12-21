import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { FlashcardsComponent } from './pages/flashcards/flashcards.component';
import { LevelB1Component } from './pages/level-b1/level-b1.component';
import { ExamPreparationComponent } from './pages/exam-preparation/exam-preparation.component';
import { RegisterComponent } from './pages/register/register.component';
import { LoginComponent } from './pages/login/login.component';
import { B1GrammatikAktivComponent } from './pages/b1-grammatik-aktiv/b1-grammatik-aktiv.component';
import { B1NetzwerkCoursebookComponent } from './pages/b1-netzwerk-coursebook/b1-netzwerk-coursebook.component';
import { B1NetzwerkExercisebookComponent } from './pages/b1-netzwerk-exercisebook/b1-netzwerk-exercisebook.component';
import { AusbildungComponent } from './pages/ausbildung/ausbildung.component';
import { UniversityStudyComponent } from './pages/university-study/university-study.component';

const routes: Routes = [
  {
    path: '',
    pathMatch: 'full',
    loadComponent: () =>
      import('./pages/home/home.component').then(
        (module) => module.HomeComponent,
      ),
  },
  { path: 'flashcards', component: FlashcardsComponent },
  { path: 'level/b1', component: LevelB1Component },
  { path: 'level/b1/exam-preparation', component: ExamPreparationComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'login', component: LoginComponent },
  {
    path: 'level/b1/netzwerk-coursebook',
    component: B1NetzwerkCoursebookComponent,
  },
  {
    path: 'level/b1/netzwerk-exercisebook',
    component: B1NetzwerkExercisebookComponent,
  },
  { path: 'level/b1/grammatik-aktiv', component: B1GrammatikAktivComponent },
  { path: 'ausbildung', component: AusbildungComponent, pathMatch: 'full' },
  {
    path: 'university-study',
    component: UniversityStudyComponent,
    pathMatch: 'full',
  },
  {
    path: 'pathways-germany',
    loadComponent: () =>
      import('./pages/pathways-germany/pathways-germany.component').then(
        (module) => module.PathwaysGermanyComponent,
      ),
  },
  {
    path: 'ausbildung/basics',
    redirectTo: '/ausbildung?section=basics',
    pathMatch: 'full',
  },
  {
    path: 'ausbildung/requirements',
    redirectTo: '/ausbildung?section=requirements',
    pathMatch: 'full',
  },
  {
    path: 'ausbildung/application',
    redirectTo: '/ausbildung?section=application',
    pathMatch: 'full',
  },
  {
    path: 'university-study/basics',
    redirectTo: '/university-study?section=basics',
    pathMatch: 'full',
  },
  {
    path: 'university-study/requirements',
    redirectTo: '/university-study?section=requirements',
    pathMatch: 'full',
  },
  {
    path: 'university-study/application',
    redirectTo: '/university-study?section=application',
    pathMatch: 'full',
  },
  { path: '**', redirectTo: '' },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}
