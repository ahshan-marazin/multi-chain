
import { Component } from '@angular/core';
import { WalletComponent } from './wallet.component';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [WalletComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {}
