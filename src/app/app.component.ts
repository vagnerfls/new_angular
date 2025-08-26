import { Component, OnInit } from '@angular/core';
import { MenuItems } from './core/menu/menu-items';
import { HeaderService, Menu, SfzLoadingInterceptorService } from 'ngx-sfz';
import { environment } from 'src/environments/environment';

@Component({
    selector: 'app-root',
    templateUrl: './app.component.html',
    styleUrls: ['./app.component.css'],
    standalone: false
})
export class AppComponent implements OnInit {
  
 
  // mudar o titulo e mudar no spec.ts
  title = 'Template Angular';

  constructor(
    private readonly headerService: HeaderService,
    private readonly menuItems: MenuItems,
    public sfzLoadingInterceptorService: SfzLoadingInterceptorService
  ) {}

  menu: Menu[] = this.menuItems.menu;

  ngOnInit(): void {
    // Ao iniciar, informa o ambiente ao HeaderService atraves da variavel de ambiente
    this.headerService.ambiente = environment.ambiente;
  }
}
