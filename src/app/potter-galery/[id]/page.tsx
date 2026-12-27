import Image from "next/image";
import { notFound } from "next/navigation";
import { movies } from "../movies";

export default async function MoviePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const moviePhoto = movies.find((p) => p.id === id);
    if (!moviePhoto) {
        notFound();
    }
    return (
        <div className="container mx-auto my-10">
            <div className="w-1/2 mx-auto">
                <div>
                    <h1 className="text-center text-xl font-bold my-4">{moviePhoto.name}</h1>
                    <p className="text-center font-bold my-4">{moviePhoto.year}</p>
                </div>
                <Image
                    alt={moviePhoto.name}
                    src={moviePhoto.src}
                    className="w-full object-cover aspect-square"
                />
            </div>
        </div>
    )
}
