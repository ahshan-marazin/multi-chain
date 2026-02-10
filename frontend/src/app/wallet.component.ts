import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { WalletService, Wallets } from './wallet.service';

@Component({
  selector: 'app-wallet',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wallet.component.html',
  styleUrls: ['./wallet.component.css']
})
export class WalletComponent {
  wallets?: Wallets;

  constructor(private walletService: WalletService) {}

  fetchWallets() {
    this.walletService.getWallets().subscribe(data => {
      this.wallets = data;
    });
  }
}
