import { Menu } from "ngx-sfz";

// Aqui ssera montado o json para a criação do menu da sua aplicação
export class MenuItems {
    menu: Menu[] = 
        [
            {
                title: "Produtos",
                route: "",
                hasSubRoute: false,
                subRoute: [],
            },
            {
                title: "Funcionalidades",
                route: "funcionalidades",
                hasSubRoute: false,
                subRoute: [],
            },
            {
                title: "Pessoas",
                route: "pessoas",
                hasSubRoute: false,
                subRoute: [],
            }
        ];
}