import { Component, Input } from '@angular/core';

@Component({
  selector: 'manager-blocks',
  standalone: false,
  templateUrl: './blocks.html',
  styleUrl: './blocks.scss',
})
export class Blocks {
  @Input() public blocks: Array<any> = [];
}
