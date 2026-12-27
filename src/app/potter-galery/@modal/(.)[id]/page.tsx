import Image from "next/image";
import { notFound } from "next/navigation";
import { movies } from "../../movies";
import Modal from "../../Modal";

export default async function MoviePage({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;

    const moviePhoto = movies.find((p) => p.id === id);
    if (!moviePhoto) {
        notFound();
    }
    return (
        <Modal>
            <h1 className="text-center text-xl font-bold mb-2">{moviePhoto.name}</h1>
            <Image
                alt={moviePhoto.name}
                src={moviePhoto.src}
                className="w-full aspect-2/3 object-cover rounded"
            />
            <p className="text-center font-semibold mt-3 text-gray-600">
                Rok premiery: {moviePhoto.year}
            </p>
        </Modal>
    )
}