import bs58 from 'bs58';
import promptSync from 'prompt-sync';

const prompt = promptSync();

function base58ToWallet(base58Key: string): Uint8Array {
    try {
        const walletBytes = bs58.decode(base58Key);
        console.log("Decoded Wallet (Byte Array):", walletBytes);
        return walletBytes;
    } catch (error) {
        console.error("Invalid Base58 string. Error:", error);
        return new Uint8Array();
    }
}

function walletToBase58(walletBytes: Uint8Array): string {
    try {
        const base58Key = bs58.encode(walletBytes);
        console.log("Encoded Base58 Key:", base58Key);
        return base58Key;
    } catch (error) {
        console.error("Error encoding to Base58:", error);
        return "";
    }
}

const base58Key = prompt("Enter your Base58 private key to decode (or leave empty to test encoding): ");

if (base58Key) {
    base58ToWallet(base58Key);
} else {
    const exampleWalletBytes = new Uint8Array([42, 224, 139, 29, 211, 119, 61, 130, 126, 245, 7, 37, 18, 140, 184, 70, 85, 13, 108, 236, 134, 135, 63, 228, 43, 37, 99, 0, 182, 220, 34, 169, 11, 77, 183, 177, 135, 248, 189, 176, 148, 77, 135, 136, 149, 42, 123, 48, 134, 217, 119, 157, 181, 99, 187, 110, 84, 195, 152, 155, 201, 179, 243, 185]
    );

    walletToBase58(exampleWalletBytes);
}

