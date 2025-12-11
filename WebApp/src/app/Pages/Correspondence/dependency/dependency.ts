import { ChangeDetectionStrategy, Component } from '@angular/core';

@Component({
  selector: 'app-dependency',
  imports: [],
  templateUrl: './dependency.html',
  styleUrl: './dependency.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class Dependency {

}
