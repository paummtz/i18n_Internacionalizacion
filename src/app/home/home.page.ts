import { Component, OnInit, inject } from '@angular/core';
import { 
  IonHeader, IonToolbar, IonTitle, IonContent, 
  IonSelect, IonSelectOption, IonButton, IonText 
} from '@ionic/angular/standalone';
// Importamos TranslatePipe en lugar del módulo obsoleto
import { TranslateService, TranslatePipe } from '@ngx-translate/core';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [
    IonHeader, IonToolbar, IonTitle, IonContent, 
    IonSelect, IonSelectOption, IonButton, IonText,
    TranslatePipe // <--- Reemplazo directo en v18
  ],
})
export class HomePage implements OnInit {
  private translate = inject(TranslateService);

  languages = [
    { code: 'es', name: 'Español' },
    { code: 'en', name: 'English' }
  ];
  
  currentLang: string = 'es';

  ngOnInit() {
    // En v18 la función fue renombrada a 'setFallbackLang'
    this.translate.setFallbackLang('es');
    this.translate.use('es');
  }

  changeLanguage(event: any) {
    const selectedLang = event.detail.value;
    this.currentLang = selectedLang;
    this.translate.use(selectedLang);
  }
}