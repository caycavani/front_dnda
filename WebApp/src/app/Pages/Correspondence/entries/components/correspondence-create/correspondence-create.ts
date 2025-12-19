import { ChangeDetectionStrategy, Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-correspondence-create',
  imports: [],
  templateUrl: './correspondence-create.html',
  styleUrl: './correspondence-create.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CorrespondenceCreate implements OnInit {
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }
}
