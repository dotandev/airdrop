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
        console.log("Fetching dev wallet balance...");
        const balance = await connection.getBalance(from.publicKey);
        
        if (balance === 0) {
            console.log("No SOL left to transfer.");
            return;
        }

        console.log(`Current balance: ${balance / LAMPORTS_PER_SOL} SOL`);

        let transaction = new Transaction().add(
            SystemProgram.transfer({
                fromPubkey: from.publicKey,
                toPubkey: to,
                lamports: balance, 
            })
        );

        const { blockhash } = await connection.getLatestBlockhash("confirmed");
        transaction.recentBlockhash = blockhash;
        transaction.feePayer = from.publicKey;

        const fee = (await connection.getFeeForMessage(transaction.compileMessage(), "confirmed")).value || 0;

        console.log(`Estimated transaction fee: ${fee} lamports`);

        if (balance <= fee) {
            console.log("Not enough SOL to cover transaction fees.");
            return;
        }

        transaction.instructions.pop();
        transaction.add(
            SystemProgram.transfer({
                fromPubkey: from.publicKey,
                toPubkey: to,
                lamports: balance - fee, 
            })
        );

        console.log("✍️ Signing and sending transaction...");

        const signature = await sendAndConfirmTransaction(connection, transaction, [from]);

        console.log(`Success! Dev wallet emptied. Check your TX here:
        https://explorer.solana.com/tx/${signature}?cluster=devnet`);
    } catch (e) {
        console.error(`Oops, something went wrong: ${e}`);
    }
})();
