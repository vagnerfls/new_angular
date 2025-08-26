# COM-TPL-FRONT-WEB

Front WEB

Esse projeto busca demonstrar o como funciona a construção de um Front-end em Angular. O intuito é ser um auxílio aos desenvolvedores para começar o desenvolvimento e conhecer os conceitos de forma aplicada. Para mais informações confira na nossa Wiki: [Construindo o Front-end](https://gitlab.sefaz.pe.gov.br/arquitetura-de-desenvolvimento/arquitetura-e-fisco/-/wikis/Construindo-o-frontend)

## Tecnologias utiliadas

![Angular](https://img.shields.io/badge/Angular-16.2.14-red)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.2.3-purple)
![ng-bootstrap](https://img.shields.io/badge/ng_bootstap-15.1.2-blue)

## Configuração de ambiente

Caso não tenha o ambiente configurado, siga o passo a passo da montagem: [Configração de ambiente](https://gitlab.sefaz.pe.gov.br/arquitetura-de-desenvolvimento/arquitetura-e-fisco/-/wikis/ambiente-desenvolvimento/Configurando-com-Rancher)

Clone o projeto no seu ambiente WSL. Recomenda-se criar uma pasta dentro de workspace e nomear como com-tpl e clonar o projeto dentro dela, para ter acesso mias fácil.

```
git clone https://gitlab.sefaz.pe.gov.br/GESA/com/tpl/com-tpl-front-web.git
```

## Como executar local

Com o ambiente montado e o projeto clonado. Abra o VS Code e conecte com o wsl. Após isso, abra a pasta do seu projeto e clique em "reopen in container". Com isso o VS Code irá ler o arquivo devcontainer e montará um container com o seu ambiente. Com o container finalizado a aplicação está pronta.
## URL da Aplicação
[https://efisco1.sefaz.pe.gov.br/com-tpl-front-web/](https://efisco1.sefaz.pe.gov.br/com-tpl-front-web/)

## Portas utilizadas
```
8080
```

## Projeto no ArgoCD:
[https://argo-gaqs.apps.ocp.sefaz.pe.gov.br/applications/argo-gaqs/tpl-int?resource=](https://argo-gaqs.apps.ocp.sefaz.pe.gov.br/applications/argo-gaqs/tpl-int?resource=)