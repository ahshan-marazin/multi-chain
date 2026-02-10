const bip39 = require('bip39');
const bitcoin = require('bitcoinjs-lib');
const ecc = require('tiny-secp256k1');
const { BIP32Factory } = require('bip32');
const { ethers } = require('ethers');
const { TronWeb } = require('tronweb');

const bip32 = BIP32Factory(ecc);

async function generateWallets() {
  const mnemonic = bip39.generateMnemonic();
  const seed = await bip39.mnemonicToSeed(mnemonic);

  // BTC Testnet
  const btcNetwork = bitcoin.networks.testnet;
  const btcRoot = bip32.fromSeed(seed, btcNetwork);
  const btcChild = btcRoot.derivePath("m/44'/1'/0'/0/0");
  const btcAddress = bitcoin.payments.p2pkh({
    pubkey: btcChild.publicKey,
    network: btcNetwork,
  }).address;

  // ETH Sepolia (default path m/44'/60'/0'/0/0)
  const ethWallet = ethers.Wallet.fromPhrase(mnemonic);

  // TRON Nile
  const tronRoot = bip32.fromSeed(seed);
  const tronChild = tronRoot.derivePath("m/44'/195'/0'/0/0");
  const tronPrivateKey = tronChild.privateKey.toString('hex');

  const tronWeb = new TronWeb({
    fullHost: 'https://nile.trongrid.io',
  });

  const tronAddress = tronWeb.address.fromPrivateKey(tronPrivateKey);

  return {
    mnemonic,
    btcTestnet: btcAddress,
    ethSepolia: ethWallet.address,
    tronNile: tronAddress,
  };
}

generateWallets()
  .then(console.log)
  .catch(console.error);

module.exports = generateWallets;