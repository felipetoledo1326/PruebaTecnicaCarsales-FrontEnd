import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((error: HttpErrorResponse) => {
      let errorMessage = 'Ocurrió un error inesperado.';

      if (error.error instanceof ErrorEvent) {
        // Error del lado del cliente
        errorMessage = `Error: ${error.error.message}`;
      } else {
        // Error del lado del servidor
        switch (error.status) {
          case 404:
            errorMessage = 'El recurso solicitado no fue encontrado (404).';
            break;
          case 500:
            errorMessage = 'Error interno del servidor BFF (500). Por favor, intenta más tarde.';
            break;
          case 0:
            errorMessage = 'No hay conexión con el servidor. Verifica tu internet.';
            break;
          default:
            errorMessage = `Error ${error.status}: ${error.message}`;
        }
      }

      console.error(`[GlobalErrorInterceptor]: ${errorMessage}`, error);
      
      // Aquí se podría integrar con un servicio de notificaciones tipo Toast
      // alert(errorMessage); // Simple para demostración, pero se prefiere algo más UX-friendly
      
      return throwError(() => new Error(errorMessage));
    })
  );
};
