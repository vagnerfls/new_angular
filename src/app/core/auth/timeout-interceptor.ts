import { Injectable } from '@angular/core';
import { HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Observable } from 'rxjs';
import { catchError, timeout } from 'rxjs/operators';
import { ToastService } from 'src/app/shared/componentes/toast/toast-service';

/**
 * Classe responsavel por interceptar chamadas http feitas, para gerar erro de timeout caso passe do tempo determinado
 */
@Injectable()
export class TimeoutInterceptor implements HttpInterceptor {

  constructor(public toastService: ToastService,
    ) { }

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const timeoutValue = 30000; // 30 segundos

    const timeoutRequest = req.clone();

    return next.handle(timeoutRequest).pipe(
      timeout(timeoutValue),
      catchError(error => {
        if (error.name === 'TimeoutError') {
            this.toastService.show('Tempo de requisição excedido', { classname: 'bg-danger text-light', delay: 5000 });
        }
        throw error;
      })
    );
  }
}
