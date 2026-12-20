import Image from "next/image";

export default async function About() {
    return(
        <main className="aboutPage bg-zinc-50 dark:bg-blue">
            <h2>About us</h2>
            <Image
            src="/me.jpg"
            alt="Vladyslav Razoronov"
            width={400}   
              height={500}  
            />
            <div>
                <p>
                    My name is Vladyslav Razoronov, I am creator of this website.
                    I discovered my obsession with dragons and really wanted to bring
                    them to the games I play, so I started learning how to use blockbench
                    and now I got pretty good with it I decided to make this website to
                    share my work with other people
                </p>
            </div>
            <Image
            src="/derg.jpg"
            alt="Dave Ragon"
            width={500}   
              height={400}  
            />
            <div>
                <p>
                And this is my personal character called Dave Ragon 
                (so abbreviates to D.Ragon with name and surname)
                </p>
            </div>
        </main>
    )
}