import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface Wallets {
  mnemonic: string;
  btcTestnet: string;
  ethSepolia: string;
  tronNile: string;
}

@Injectable({ providedIn: 'root' })
export class WalletService {
  private apiUrl = 'http://localhost:4000/api/wallets';

  constructor(private http: HttpClient) {}

  getWallets(): Observable<Wallets> {
    return this.http.get<Wallets>(this.apiUrl);
  }
}
