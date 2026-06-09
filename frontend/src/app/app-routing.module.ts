import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { FlashcardsComponent } from './pages/flashcards/flashcards.component';
import { LevelA1Component } from './pages/level-a1/level-a1.component';
import { LevelA2Component } from './pages/level-a2/level-a2.component';
import { LevelB1Component } from './pages/level-b1/level-b1.component';
import { RegisterComponent } from './pages/register/register.component';
import { LoginComponent } from './pages/login/login.component';
import { A1GrammatikAktivComponent } from './pages/a1-grammatik-aktiv/a1-grammatik-aktiv.component';
import { A1NetzwerkCoursebookComponent } from './pages/a1-netzwerk-coursebook/a1-netzwerk-coursebook.component';
import { A1NetzwerkExercisebookComponent } from './pages/a1-netzwerk-exercisebook/a1-netzwerk-exercisebook.component';
import { A2GrammatikAktivComponent } from './pages/a2-grammatik-aktiv/a2-grammatik-aktiv.component';
import { A2NetzwerkCoursebookComponent } from './pages/a2-netzwerk-coursebook/a2-netzwerk-coursebook.component';
import { A2NetzwerkExercisebookComponent } from './pages/a2-netzwerk-exercisebook/a2-netzwerk-exercisebook.component';
import { B1GrammatikAktivComponent } from './pages/b1-grammatik-aktiv/b1-grammatik-aktiv.component';
import { B1NetzwerkCoursebookComponent } from './pages/b1-netzwerk-coursebook/b1-netzwerk-coursebook.component';
import { B1NetzwerkExercisebookComponent } from './pages/b1-netzwerk-exercisebook/b1-netzwerk-exercisebook.component';
import { AusbildungComponent } from './pages/ausbildung/ausbildung.component';
import { UniversityStudyComponent } from './pages/university-study/university-study.component';
import { PathwaysGermanyComponent } from './pages/pathways-germany/pathways-germany.component';
import { AusbildungApplicationComponent } from './pages/ausbildung-application/ausbildung-application.component';
import { AusbildungBasicsComponent } from './pages/ausbildung-basics/ausbildung-basics.component';
import { AusbildungRequirementsComponent } from './pages/ausbildung-requirements/ausbildung-requirements.component';
import { UniversityStudyApplicationComponent } from './pages/university-study-application/university-study-application.component';
import { UniversityStudyBasicsComponent } from './pages/university-study-basics/university-study-basics.component';
import { UniversityStudyRequirementsComponent } from './pages/university-study-requirements/university-study-requirements.component';

const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'flashcards', component: FlashcardsComponent },
  { path: 'level/a1', component: LevelA1Component },
  { path: 'level/a2', component: LevelA2Component },
  { path: 'level/b1', component: LevelB1Component },
  { path: 'register', component: RegisterComponent },
{ path: 'login', component: LoginComponent },
{ path: 'level/a1/netzwerk-coursebook', component: A1NetzwerkCoursebookComponent },
  { path: 'level/a1/netzwerk-exercisebook', component: A1NetzwerkExercisebookComponent },
  { path: 'level/a1/grammatik-aktiv', component: A1GrammatikAktivComponent },
  { path: 'level/a2/netzwerk-coursebook', component: A2NetzwerkCoursebookComponent },
{ path: 'level/a2/netzwerk-exercisebook', component: A2NetzwerkExercisebookComponent },
{ path: 'level/a2/grammatik-aktiv', component: A2GrammatikAktivComponent },
{ path: 'level/b1/netzwerk-coursebook', component: B1NetzwerkCoursebookComponent },
{ path: 'level/b1/netzwerk-exercisebook', component: B1NetzwerkExercisebookComponent },
{ path: 'level/b1/grammatik-aktiv', component: B1GrammatikAktivComponent },
 { path: 'ausbildung', component: AusbildungComponent },
  { path: 'university-study', component: UniversityStudyComponent },
  { path: 'pathways-germany', component: PathwaysGermanyComponent },
  { path: 'ausbildung/basics', component: AusbildungBasicsComponent },
{ path: 'ausbildung/requirements', component: AusbildungRequirementsComponent },
{ path: 'ausbildung/application', component: AusbildungApplicationComponent },
{ path: 'university-study/basics', component: UniversityStudyBasicsComponent },
{ path: 'university-study/requirements', component: UniversityStudyRequirementsComponent },
{ path: 'university-study/application', component: UniversityStudyApplicationComponent },
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
