import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { FlashcardsComponent } from './pages/flashcards/flashcards.component';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { LevelB1Component } from './pages/level-b1/level-b1.component';
import { ExamPreparationComponent } from './pages/exam-preparation/exam-preparation.component';
import { RegisterComponent } from './pages/register/register.component';
import { LoginComponent } from './pages/login/login.component';
import { HttpClientModule } from '@angular/common/http';
import { B1NetzwerkCoursebookComponent } from './pages/b1-netzwerk-coursebook/b1-netzwerk-coursebook.component';
import { B1NetzwerkExercisebookComponent } from './pages/b1-netzwerk-exercisebook/b1-netzwerk-exercisebook.component';
import { B1GrammatikAktivComponent } from './pages/b1-grammatik-aktiv/b1-grammatik-aktiv.component';
import { AusbildungComponent } from './pages/ausbildung/ausbildung.component';
import { UniversityStudyComponent } from './pages/university-study/university-study.component';

@NgModule({
  declarations: [
    AppComponent,
    FlashcardsComponent,
    NavbarComponent,
    LevelB1Component,
    ExamPreparationComponent,
    RegisterComponent,
    LoginComponent,
    B1NetzwerkCoursebookComponent,
    B1NetzwerkExercisebookComponent,
    B1GrammatikAktivComponent,
    AusbildungComponent,
    UniversityStudyComponent,
  ],
  imports: [BrowserModule, AppRoutingModule, HttpClientModule],
  providers: [],
  bootstrap: [AppComponent],
})
export class AppModule {}
