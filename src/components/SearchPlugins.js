import React from "react";
import * as styles from "./search-plugin.module.scss";
import Fuse from "fuse.js";

const SearchPlugins = () => {
    const [query, setQuery] = React.useState("");
    const fuse = React.useRef(null);

    React.useEffect(() => {
        const loadIndex = async () => {
            try {
                // fetch index from /search-index.json
                const response = await fetch("/search-index.json");
                if (!response.ok) {
                    throw new Error("Failed to fetch search index");
                }
                const {documents, index, options} = await response.json();

                const fuseIndex = Fuse.parseIndex(index);
                fuse.current = new Fuse(documents, options, fuseIndex);
            } catch (error) {
                console.error(error);
                // Handle the error here
            }
        };
        loadIndex();
    }, []);

    React.useEffect(() => {
        if (!fuse.current) {
            return;
        }
        const results = fuse.current.search(query);
        console.log(results);
    }, [query]);

    return (
        <form
            className={styles.searchPluginsForm}
            onSubmit={e => {
                e.preventDefault();
            }}
        >
            <input
                type="search"
                placeholder="Search Manim Plugins"
                autoComplete="off"
                autoCorrect="off"
                autoCapitalize="none"
                spellCheck="false"
                required={false}
                maxLength="512"
                className={styles.searchBox}
                value={query}
                onChange={event => setQuery(event.target.value)}
            />
        </form>
    );
};

export default SearchPlugins;
