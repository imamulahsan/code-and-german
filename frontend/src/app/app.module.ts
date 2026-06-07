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
    A1GrammatikAktivComponent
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
