import Link from "next/link";
import { movies } from "./movies";
import Image from "next/image";

export default function PotterGallery() {
    return (
        <main className="container mx-auto">
            <h1 className="text-center text-2xl font-semibold my-3">Hary Potter Movies</h1>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                {movies.map(({ id, src, name }) => (
                    <Link key={id} href={`/potter-galery/${id}`}>
                        <Image
                            alt={name}
                            src={src}
                            className="w-full object-cover aspect-square"
                        />
                    </Link>
                ))}
            </div>
        </main>
    )
}
