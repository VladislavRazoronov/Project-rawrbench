import Image from "next/image";
import Link from "next/link";

export default async function misc() {
    return (
        <main className="bg-zinc-50 dark:bg-blue">
            <div>
                <h2>Drawings and other</h2>
                <div>
                    <h4>Drawing of my modded oblivion character</h4>
                    <Image
                    src="/artworks/Nope.png"
                    alt="image1"
                    height={300}
                    width={400}
                    />
                </div>
                <div>
                    <h4>My first ever drawing of my character and FutaraDragon hugging</h4>
                    <Image
                    src="/artworks/hug.png"
                    alt="image2"
                    height={300}
                    width={400}
                    />
                </div>
                <div>
                    <h4>Reference art of my character Dave Ragon, done by Nebula from RITF discord</h4>
                    <Image
                    src="/artworks/ref.png"
                    alt="image3"
                    height={300}
                    width={400}
                    />
                </div>
                <div>
                    <h4>My version of popular meme featuring FutaraDragon</h4>
                    <Image
                    src="/artworks/dergmeme.png"
                    alt="image4"
                    height={300}
                    width={400}
                    />
                </div>
                <div>
                    <h4>Another popular meme redrawn to feature FutaraDragon</h4>
                    <Image
                    src="/artworks/futara-ponder.png"
                    alt="image5"
                    height={300}
                    width={400}
                    />
                </div>
                <div>
                    <h4>Drawing of my character and my friend дракон</h4>
                    <Image
                    src="/artworks/dergs.png"
                    alt="image6"
                    height={300}
                    width={400}
                    />
                </div>
                <div>
                    <h4>Drawing of my character cheering</h4>
                    <Image
                    src="/artworks/ragon-yeah.png"
                    alt="image7"
                    height={300}
                    width={400}
                    />
                </div>
            </div>
            <div>
                <h2>Ready figura avatars</h2>
                <Link href="/avatars/dragon.zip" download>Red dragon</Link><br/>
                <Link href="/avatars/ender_dragon.zip" download>Ender-styled dragon</Link><br/>
                <Link href="/avatars/chinese_dragon.zip" download>Eastern dragon taur</Link><br/>
                <Link href="/avatars/scorp_edit.zip" download>Scorpion taur(edit of model)</Link><br/><br/>
                <Link className="text-3xl font-semibold tracking-tight text-purple" href="https://discord.gg/figuramc">Link to figura discord</Link>
            </div>
            <div>
                <h2>other stuff</h2>
                <Link href="/avatars/vintage_taurs0.0.3.zip" download>WIP Vintage Story taur mod</Link><br/>
                <Link href="https://neverwintervault.org/project/nwn1/model/dracotaur-phenotypes-humans">Neverwinter nights dracotaur mod</Link>
            </div>
        </main>
    );
}