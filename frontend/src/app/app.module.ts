import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home.component';
import { FlashcardsComponent } from './pages/flashcards/flashcards.component';
import { NavbarComponent } from './shared/navbar/navbar.component';
import { LevelA1Component } from './pages/level-a1/level-a1.component';
import { LevelA2Component } from './pages/level-a2/level-a2.component';
import { LevelB1Component } from './pages/level-b1/level-b1.component';
import { RegisterComponent } from './pages/register/register.component';
import { LoginComponent } from './pages/login/login.component';
import { A1NetzwerkCoursebookComponent } from './pages/a1-netzwerk-coursebook/a1-netzwerk-coursebook.component';
import { A1NetzwerkExercisebookComponent } from './pages/a1-netzwerk-exercisebook/a1-netzwerk-exercisebook.component';
import { A1GrammatikAktivComponent } from './pages/a1-grammatik-aktiv/a1-grammatik-aktiv.component';
import { HttpClientModule } from '@angular/common/http';
import { A2NetzwerkCoursebookComponent } from './pages/a2-netzwerk-coursebook/a2-netzwerk-coursebook.component';
import { A2NetzwerkExercisebookComponent } from './pages/a2-netzwerk-exercisebook/a2-netzwerk-exercisebook.component';
import { A2GrammatikAktivComponent } from './pages/a2-grammatik-aktiv/a2-grammatik-aktiv.component';
import { B1NetzwerkCoursebookComponent } from './pages/b1-netzwerk-coursebook/b1-netzwerk-coursebook.component';
import { B1NetzwerkExercisebookComponent } from './pages/b1-netzwerk-exercisebook/b1-netzwerk-exercisebook.component';
import { B1GrammatikAktivComponent } from './pages/b1-grammatik-aktiv/b1-grammatik-aktiv.component';

@NgModule({
  declarations: [
    AppComponent,
    HomeComponent,
    FlashcardsComponent,
    NavbarComponent,
    LevelA1Component,
    LevelA2Component,
    LevelB1Component,
    RegisterComponent,
    LoginComponent,
    A1NetzwerkCoursebookComponent,
    A1NetzwerkExercisebookComponent,
    A1GrammatikAktivComponent,
    A2NetzwerkCoursebookComponent,
    A2NetzwerkExercisebookComponent,
    A2GrammatikAktivComponent,
    B1NetzwerkCoursebookComponent,
    B1NetzwerkExercisebookComponent,
    B1GrammatikAktivComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
