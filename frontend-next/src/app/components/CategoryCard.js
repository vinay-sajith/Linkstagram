import Link from "next/link";
import FolderArtwork from "./FolderArtwork";
import styles from "./CategoryCard.module.css";

export default function CategoryCard({ category }) {
    return (
            <>

        <Link
            href={`/categories/${category.id}`}
            className={styles.card}
        >
            <FolderArtwork
                faviconUrl={category.first_resource_favicon}
            />

            <div className={styles.info}>
                <h3>{category.name}</h3>
                <p>{category.count} resources</p>
            </div>
        </Link>
        
                </>

    );
}