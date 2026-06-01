import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { FormsModule } from '@angular/forms';
import {MatButtonModule} from '@angular/material/button';
import {HttpClientModule} from '@angular/common/http';
import {MatIconModule} from '@angular/material/icon';
import {MatCardModule} from '@angular/material/card';
import {MatSnackBarModule} from '@angular/material/snack-bar';
import {MatDialogModule} from '@angular/material/dialog';
import { StudentsDashboardComponent } from './shared/components/students-dashboard/students-dashboard.component';
import { StudentsFormComponent } from './shared/components/students-form/students-form.component';
import { GetConfirmComponent } from './shared/components/get-confirm/get-confirm.component';
import { StudentsTableComponent } from './shared/components/students-table/students-table.component';
@NgModule({
  declarations: [
    AppComponent,
    StudentsDashboardComponent,
    StudentsFormComponent,
    GetConfirmComponent,
    StudentsTableComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    FormsModule,
    MatButtonModule,
    HttpClientModule,
    MatIconModule,
    MatCardModule,
MatSnackBarModule,
MatDialogModule


  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
