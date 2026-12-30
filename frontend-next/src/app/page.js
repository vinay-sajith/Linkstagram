import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import CategoryCard from "./components/CategoryCard";
import AddResourcePage from "./add/page";
import styles from "./page.module.css";
import Navbar from "./components/Navbar";

export default async function Home() {


  const cookieStore = await cookies();

const resourceResponse = await fetch(
    `${process.env.NEXT_PUBLIC_BASE_URL}/api/home/`,
    {
        headers: {
            Cookie: cookieStore.toString(),
        },
        cache: "no-store",
    })

if (resourceResponse.status === 401) {
    redirect("/login");
}

if (!resourceResponse.ok) {
    throw new Error("Failed to fetch categories");
}

const categories = await resourceResponse.json();

  if (!Array.isArray(categories)) {
    throw new Error("Invalid categories response");
  }


  return (
    <main className={styles.homePage}>


        <AddResourcePage />

        <section className={styles.categoriesSection}>
            <h2>Your collections</h2>

            {categories.length === 0 ? (
                <p>No categories found.</p>
            ) : (
                <div className={styles.categoriesGrid}>
                    {
                      categories.map((category, index) => (


                                <CategoryCard
                            key={category.id}
                            category={category}
                            
                        />
                      
                    ))}
                </div>
            )}

        </section>
      


    </main>
);
}