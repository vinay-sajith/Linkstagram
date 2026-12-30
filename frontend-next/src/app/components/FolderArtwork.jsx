
import { useId } from "react";
import styles from "./FolderArtwork.module.css";

export default function FolderArtwork({
    faviconUrl,
    
}) {
    const id = useId().replace(/:/g, "");

    return (
        <div className={styles.artwork}>

            <svg
                viewBox="0 0 320 260"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
            >
                <defs>
                    {/* Existing shadow */}
                    <filter
                        id={`${id}-shadow`}
                        x="-20%"
                        y="-20%"
                        width="140%"
                        height="150%"
                    >
                        <feDropShadow
                            dx="0"
                            dy="7"
                            stdDeviation="7"
                            floodColor="#41316F"
                            floodOpacity="0.18"
                        />
                    </filter>
                </defs>

                {/* Folder back */}
                <path
                    d="M36 105V91Q36 77 50 77H123L142 92H270Q286 92 286 108V218Q286 232 271 232H51Q36 232 36 217Z"
                    fill="#FFFFFF"
                    stroke="#000000"
                    strokeWidth="5"
                    strokeLinejoin="round"
                />

                {/* Paper behind the first resource */}
                <g filter={`url(#${id}-shadow)`}>

                    {/* Back sheet */}
                    <rect
                        x="125"
                        y="39"
                        width="96"
                        height="124"
                        rx="9"
                        fill="#EDEBF9"
                        stroke="#D8D4E9"
                    />

                    {/* Middle sheet */}
                    <rect
                        x="117"
                        y="45"
                        width="96"
                        height="124"
                        rx="9"
                        fill="#F6F5FC"
                        stroke="#DDD9ED"
                    />

                    {/* First resource sheet - front */}
                    <rect
                        x="109"
                        y="51"
                        width="104"
                        height="126"
                        rx="11"
                        fill="#FFFFFF"
                        stroke="#E5E3ED"
                    />

                </g>

                {/* Folder front */}
                <path
                    d="M37 122H111Q124 122 134 135L140 142H269Q286 142 286 159V216Q286 232 270 232H53Q37 232 37 216Z"
                    fill="#FFFFFF"
                    stroke="#000000"
                    strokeWidth="5"
                    strokeLinejoin="round"
                />

            </svg>

            {/* Website favicon on the protruding sheet */}
            {faviconUrl && (
                <img
                    src={faviconUrl}
                    alt=""
                    className={styles.favicon}
                />
            )}

       

        </div>
    );
}
