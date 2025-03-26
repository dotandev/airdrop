import { Connection, Keypair, PublicKey } from "@solana/web3.js"
import { Program, Wallet, AnchorProvider } from "@coral-xyz/anchor"
import { IDL, Turbin3Prereq } from "./programs/Turbin3_prereq";
import wallet from "./Turbin3-wallet.json"

const keypair = Keypair.fromSecretKey(new Uint8Array(wallet));

const connection = new Connection("https://api.devnet.solana.com", "confirmed");

const github_username = process.env.GH_USERNAME as string;

const github = Buffer.from(github_username, "utf8");

const provider = new AnchorProvider(connection, new Wallet(keypair), {
  commitment: "confirmed",
});

const program: Program<Turbin3Prereq> = new Program(IDL, provider);

const enrollmentSeeds = [Buffer.from("prereq"), keypair.publicKey.toBuffer()];
const [enrollmentKey] = PublicKey.findProgramAddressSync(enrollmentSeeds, program.programId);

(async () => {
  try {
    const txhash = await program.methods
      .submit(github) 
      .accounts({
        signer: keypair.publicKey, 
      })
      .signers([keypair])
      .rpc();

    console.log(`Success! Check out your TX here:`);
    console.log(`https://explorer.solana.com/tx/${txhash}?cluster=devnet`);
  } catch (e) {
    console.error(`Oops, something went wrong: ${e}`);
  }
})();
