"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import styles from "./ResourceCard.module.css"
export default function ResourceCard({ resource, categories , isLastResource }) {
    const [isEditing, setIsEditing] = useState(false);
    const [title, setTitle] = useState(resource.title);
    const [category, setCategory] = useState(resource.category);    
    const router = useRouter();
    async function handleDelete(){
            const response=await fetch(`/api/resource/${resource.id}`,
              {  
                method:"DELETE"
                
              });
              if (response.ok) {
    if (isLastResource) {
        router.replace("/");
        return;
    }

    router.refresh();
}
            

  }
  async function handleSave() {
      const updatedData = {
    title: title,
    category: category,
  };
    const response=await fetch((`/api/resource/${resource.id}`),
    
    {
        method:"PATCH",
    headers:{
      "Content-Type": "application/json"

    },
      body: JSON.stringify(updatedData),

  })
  if (response.ok) {
  setIsEditing(false);
  router.refresh();
} else {
  console.error("Failed to update resource");
}

  


  }
      function handleCancel() {
  setTitle(resource.title);
  setCategory(resource.category);

  setIsEditing(false);
}


    
 return (
    <article className={styles.resourceCard}>

        {isEditing ? (

            // Edit mode
            <div className={styles.editForm}>
                <h3>Edit Resource</h3>

                <label>Title</label>
                <input
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                />

                <label>Category</label>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                >
                    {categories.map((item) => (
                        <option key={item.id} value={item.name}>
                            {item.name}
                        </option>
                    ))}
                </select>

                <button type="button" onClick={handleSave}>
                    Save
                </button>

                <button type="button" onClick={handleCancel}>
                    Cancel
                </button>
            </div>

        ) : (

            // Normal display mode
            <div className={styles.resourceContent}>

                {/* Favicon */}
                <div className={styles.faviconWrapper}>
                    {resource.favicon_url ? (
                        <img
                            src={resource.favicon_url}
                            alt=""
                            className={styles.favicon}
                        />
                    ) : (
                        <svg viewBox="0 0 24 24" fill="none">
                            <circle
                                cx="12"
                                cy="12"
                                r="9"
                                stroke="currentColor"
                                strokeWidth="1.7"
                            />
                            <path
                                d="M3 12h18M12 3c3 3 3 15 0 18"
                                stroke="currentColor"
                                strokeWidth="1.5"
                            />
                        </svg>
                    )}
                </div>

                {/* Resource information */}
                <div className={styles.resourceInfo}>
                    <h3>{resource.title}</h3>

                   <a href={resource.url}target="_blank" rel="noopener noreferrer" className={styles.visitLink}
>Visit
</a>
                </div>

                {/* Action buttons */}
<div className={styles.actions}>

    {/* Edit */}
    <button
        type="button"
        className={styles.actionButton}
        onClick={() => setIsEditing(true)}
        aria-label="Edit resource"
        title="Edit"
    >
        <svg viewBox="0 0 24 24" fill="none">
            <path
                d="m16 4 4 4M4 20l4-.8L20 7a2.8 2.8 0 0 0-4-4L4 15l-.8 5Z"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    </button>

    {/* Delete */}
    <button
        type="button"
        className={`${styles.actionButton} ${styles.deleteButton}`}
        onClick={handleDelete}
        aria-label="Delete resource"
        title="Delete"
    >
        <svg viewBox="0 0 24 24" fill="none">
            <path
                d="M3 6h18M8 6V4h8v2m3 0-1 14H6L5 6m5 4v6m4-6v6"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
            />
        </svg>
    </button>

</div>
            </div>
        )}

    </article>
);}