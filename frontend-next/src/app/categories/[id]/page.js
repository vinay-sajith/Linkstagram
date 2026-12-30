import Link from "next/link";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import ResourceCard from "../../components/ResourceCard";
import styles from "./page.module.css";
export default async function CategoryPage({ params }) {

  const { id } = await params;
const cookieStore = await cookies();

const resourceResponse = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/categories/${id}`,
    {
        headers: {
            Cookie: cookieStore.toString(),
        },
        cache: "no-store",
    }
);  if (
    resourceResponse.status === 401
  ) {
    redirect("/login");
  }

  if (!resourceResponse.ok) {
    throw new Error("Failed to fetch category data");
  }

  const data = await resourceResponse.json();
  const category=data.category;
  const resources = data.resources;
  const categories = data.categories;



  return (
    <main className={styles.categoryPage}>

        <div className={styles.container}>

            {/* Back navigation */}
            <Link href="/" className={styles.backLink}>
                ← Back to collections
            </Link>

            {/* Category heading */}
            <header className={styles.categoryHeader}>

                <div>
                    <p className={styles.eyebrow}>
                        YOUR COLLECTION
                    </p>

                    <h1>{category.name}</h1>

                    <p className={styles.resourceCount}>
                        {resources.length}{" "}
                        {resources.length === 1 ? "resource" : "resources"}
                    </p>
                </div>

                

            </header>

            {/* Resource list */}
            <section className={styles.resourceList}>

                {resources.length === 0 ? (
                    <div className={styles.emptyState}>
                        <h2>No resources yet</h2>
                        <p>
                            Add a link from your homepage to start
                            building this collection.
                        </p>

                        <Link href="/" className={styles.addLink}>
                            Add a resource ↗
                        </Link>
                    </div>
                ) :   (
                    resources.map((resource) => (
                        <ResourceCard
                            key={resource.id}
                            resource={resource}
                            categories={categories}
                            isLastResource={resources.length === 1}
                        />
                        
                    ))
                   
                )}

            </section>

        </div>

    </main>
);
}