import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { DatePipe } from '@angular/common';
import { RouterModule } from '@angular/router';

import { MessageService, ConfirmationService } from 'primeng/api';

import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { TableModule } from 'primeng/table';
import { PanelModule } from 'primeng/panel';
import { ToastModule } from 'primeng/toast';
import { TagModule } from 'primeng/tag';
import { PasswordModule } from 'primeng/password';
import { InputMaskModule } from 'primeng/inputmask';
import { DialogModule } from 'primeng/dialog';
import { ConfirmDialogModule } from 'primeng/confirmdialog';
import { ChipModule } from 'primeng/chip';
import { SelectModule } from 'primeng/select';
import { TabsModule } from 'primeng/tabs';
import { TextareaModule } from 'primeng/textarea';
import { ConfirmPopupModule } from 'primeng/confirmpopup';
import { DatePickerModule } from 'primeng/datepicker';
import { BadgeModule } from 'primeng/badge';
import { EditorModule } from 'primeng/editor';
import { FileUploadModule } from 'primeng/fileupload';
import { DividerModule } from 'primeng/divider';
import { SelectButtonModule } from 'primeng/selectbutton';
import { ImageModule } from 'primeng/image';
import { AvatarModule } from 'primeng/avatar';
import { MessageModule } from 'primeng/message';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    DatePipe,
    RouterModule,
    ButtonModule,
    InputTextModule,
    TableModule,
    PanelModule,
    ToastModule,
    TagModule,
    PasswordModule,
    InputMaskModule,
    DialogModule,
    ConfirmDialogModule,
    ChipModule,
    SelectModule,
    TabsModule,
    TextareaModule,
    ConfirmPopupModule,
    DatePickerModule,
    BadgeModule,
    EditorModule,
    FileUploadModule,
    DividerModule,
    SelectButtonModule,
    ImageModule,
    AvatarModule,
    MessageModule
  ],
  exports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    DatePipe,
    RouterModule,
    ButtonModule,
    InputTextModule,
    TableModule,
    PanelModule,
    ToastModule,
    TagModule,
    PasswordModule,
    InputMaskModule,
    DialogModule,
    ConfirmDialogModule,
    ChipModule,
    SelectModule,
    TabsModule,
    TextareaModule,
    ConfirmPopupModule,
    DatePickerModule,
    BadgeModule,
    EditorModule,
    FileUploadModule,
    DividerModule,
    SelectButtonModule,
    ImageModule,
    AvatarModule,
    MessageModule
  ],
  providers: [
    MessageService,
    ConfirmationService,
    DatePipe,
  ]
})
export class SharedModule { }
