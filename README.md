# 📘 Frontend DNDA – Angular 20 + MVVM + Signals

## 1. Introducción
Este proyecto corresponde al **Frontend DNDA**, desarrollado en **Angular 20** bajo el patrón **MVVM (Model–View–ViewModel)**.  
La arquitectura está diseñada para ser **modular, auditable y escalable**, cumpliendo con los estándares institucionales de portabilidad y trazabilidad.

---

## 2. Tecnologías utilizadas

- **Angular 20** → Framework principal para construcción del frontend.
- **Angular Signals** → Gestión de estado reactivo nativa.
- **TypeScript** → Tipado estricto y contratos de datos.
- **RxJS** → Operadores reactivos complementarios.
- **Mermaid** → Diagramas de arquitectura en documentación.
- **CSS institucional** → Variables centralizadas para branding DNDA.
- **Git** → Control de versiones con flujos auditables.
- **Jest / Karma** → Pruebas unitarias.
- **Playwright / Cypress** → Pruebas end-to-end.

---

## 3. Estructura del proyecto

```plaintext
dnda-frontend/
├── src/
│   ├── app/
│   │   ├── core/                # Servicios globales, interceptores
│   │   ├── shared/              # Componentes reutilizables, estilos institucionales
│   │   ├── auth/                # Módulo de autenticación
│   │   │   ├── model/           # Modelos de usuario
│   │   │   ├── state/           # Signals de autenticación
│   │   │   ├── services/        # AuthService
│   │   │   ├── components/      # LoginForm (View)
│   │   │   └── containers/      # LoginPage (ViewModel)
│   │   ├── dashboard/           # Módulo de correspondencia
│   │   │   ├── model/           # Modelos de correspondencia
│   │   │   ├── state/           # Signals de correspondencia
│   │   │   ├── services/        # CorrespondenciaService
│   │   │   ├── components/      # RadicarForm, KPIs, tablas (Views)
│   │   │   └── containers/      # CorrespondenciaBoardPage (ViewModel)
│   │   └── layout/              # Layout principal y rutas
│   └── assets/                  # Recursos estáticos
├── .gitignore                   # Ignorar node_modules, ejecutables, scripts locales
├── package.json                 # Dependencias y scripts
└── README.md                    # Documento técnico

##4. Patrón MVVM + Signals
flowchart TD
    Model --> ViewModel
    Service --> ViewModel
    ViewModel --> View
    View --> ViewModel
    ViewModel --> Signal
    Signal --> View

##5. Ejemplos de implementación
##5.1 Model

export enum EstadoCorrespondencia {
  Pendiente = 'pendiente',
  EnTramite = 'enTramite',
  Cerrado = 'cerrado'
}

export interface Correspondencia {
  id: string;
  tipo: string;
  asunto: string;
  descripcion: string;
  estado: EstadoCorrespondencia;
  creadoEn: string; // ISO-8601
}
##5.2 Signals

import { signal, computed } from '@angular/core';
import { Correspondencia, EstadoCorrespondencia } from '../model/correspondencia.model';

export const correspondencia = signal<Correspondencia[]>([]);

export const pendientes = computed(() =>
  correspondencia().filter(c => c.estado === EstadoCorrespondencia.Pendiente)
);

export const kpis = computed(() => ({
  pendientes: pendientes().length,
  enTramite: correspondencia().filter(c => c.estado === EstadoCorrespondencia.EnTramite).length,
  cerrados: correspondencia().filter(c => c.estado === EstadoCorrespondencia.Cerrado).length
}));


##5.3 Servicio

@Injectable({ providedIn: 'root' })
export class CorrespondenciaService {
  constructor(private api: ApiClientService) {}

  async cargarListado() {
    const data = await firstValueFrom(this.api.get<Correspondencia[]>('/api/correspondencia'));
    correspondencia.set(data);
  }

  async radicar(payload: Pick<Correspondencia, 'tipo' | 'asunto' | 'descripcion'>) {
    const nuevo = await firstValueFrom(this.api.post<Correspondencia>('/api/correspondencia', payload));
    correspondencia.update(arr => [nuevo, ...arr]);
  }
}

##5.4 View (RadicarFormComponent)

@Component({
  selector: 'dnda-radicar-form',
  standalone: true,
  template: `
    <form (ngSubmit)="submitForm()">
      <input [(ngModel)]="tipo" name="tipo" required />
      <input [(ngModel)]="asunto" name="asunto" required />
      <textarea [(ngModel)]="descripcion" name="descripcion"></textarea>
      <button type="submit">Radicar</button>
    </form>
  `
})
export class RadicarFormComponent {
  @Output() submit = new EventEmitter<{ tipo: string; asunto: string; descripcion: string }>();
  tipo = ''; asunto = ''; descripcion = '';
  submitForm() { this.submit.emit({ tipo: this.tipo, asunto: this.asunto, descripcion: this.descripcion }); }
}

##5.5 ViewModel (CorrespondenciaBoardPage)

@Component({
  selector: 'dnda-correspondencia-board-page',
  standalone: true,
  imports: [RadicarFormComponent],
  template: `
    <dnda-radicar-form (submit)="onRadicar($event)"></dnda-radicar-form>
    <dnda-correspondencia-table [items]="items()"></dnda-correspondencia-table>
  `
})
export class CorrespondenciaBoardPage implements OnInit {
  items = correspondencia;
  constructor(private svc: CorrespondenciaService) {}
  ngOnInit() { this.svc.cargarListado(); }
  async onRadicar(p: { tipo: string; asunto: string; descripcion: string }) {
    await this.svc.radicar(p);
  }
}

##5.6 Rutas

export const routes: Routes = [
  { path: 'login', component: LoginPage },
  { path: 'dashboard/correspondencia', component: CorrespondenciaBoardPage },
  { path: '', redirectTo: 'login', pathMatch: 'full' }
];

##5.7 Estilos institucionales

:root {
  --primary: #004a8f;
  --accent: #00a0df;
  --bg: #f6f8fb;
  --text: #1c1c1c;
}
body {
  margin: 0;
  font-family: 'Segoe UI', Roboto, Arial;
  background: var(--bg);
  color: var(--text);
}

##6. Checklists operativos
##✅ Antes de commit
Tipos estrictos (no any)

.Estado gestionado con set() o update()

.Computed para derivados

.Views sin acceso a servicios

.Servicios con respuestas tipadas

.Rutas validadas

##✅ Antes de deploy
.Lint sin errores

.Tests unitarios y e2e verdes

.Bundle optimizado

.Auditoría de dependencias

.Evidencia institucional generada (JSON/PDF si aplica)
