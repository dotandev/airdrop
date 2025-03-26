import {
    Transaction,
    SystemProgram,
    Connection,
    Keypair,
    LAMPORTS_PER_SOL,
    sendAndConfirmTransaction,
    PublicKey
} from "@solana/web3.js";
import wallet from "./dev-wallet.json"; 

const from = Keypair.fromSecretKey(new Uint8Array(wallet));

const pubKey = process.env.SECOND_WALLET_PUBKEY as string;

const to = new PublicKey(pubKey);

const connection = new Connection("https://api.devnet.solana.com");

(async () => {
    try {
        console.log("🔄 Fetching latest blockhash...");
        const { blockhash } = await connection.getLatestBlockhash("confirmed");

        const transaction = new Transaction().add(
            SystemProgram.transfer({
                fromPubkey: from.publicKey,
                toPubkey: to,
                lamports: LAMPORTS_PER_SOL / 10, 
            })
        );

        transaction.recentBlockhash = blockhash;
        transaction.feePayer = from.publicKey;

        console.log("✍️ Signing and sending transaction...");
        
        const signature = await sendAndConfirmTransaction(connection, transaction, [from]);

        console.log(`Success! Check out your TX here:
        https://explorer.solana.com/tx/${signature}?cluster=devnet`);
    } catch (e) {
        console.error(`Oops, something went wrong: ${e}`);
    }
})();
