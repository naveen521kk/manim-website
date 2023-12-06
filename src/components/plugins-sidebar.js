import React from "react";
import Fuse from "fuse.js";
import {navigate} from "gatsby";

import PluginDiv from "../components/plugin_div.js";
import useDebounce from "../hooks/use-debounce.js";
import * as styles from "./plugins-sidebar.module.scss";

const SearchBox = ({searchTerm, setSearchTerm, results}) => (
    <>
        <div id="search" role="search">
            <form
                className={styles.searchPluginsForm}
                onSubmit={e => {
                    e.preventDefault();
                    const formData = new FormData(e.target);
                    setSearchTerm(formData.get("search"));
                    e.target.focus();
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
                    value={searchTerm}
                    onChange={event => setSearchTerm(event.target.value)}
                />
                <button
                    type="submit"
                    title="Submit your search query."
                    className={styles.searchButton}
                >
                    <svg
                        className={styles.searchIcon}
                        xmlns="http://www.w3.org/2000/svg"
                        width="10"
                        height="10"
                        viewBox="0 0 40 40"
                    >
                        <path d="M26.804 29.01c-2.832 2.34-6.465 3.746-10.426 3.746C7.333 32.756 0 25.424 0 16.378 0 7.333 7.333 0 16.378 0c9.046 0 16.378 7.333 16.378 16.378 0 3.96-1.406 7.594-3.746 10.426l10.534 10.534c.607.607.61 1.59-.004 2.202-.61.61-1.597.61-2.202.004L26.804 29.01zm-10.426.627c7.323 0 13.26-5.936 13.26-13.26 0-7.32-5.937-13.257-13.26-13.257C9.056 3.12 3.12 9.056 3.12 16.378c0 7.323 5.936 13.26 13.258 13.26z"></path>
                    </svg>
                </button>
            </form>
            <div className={styles.searchInfo}>
                <p className={styles.stats}>{results.length} plugins found</p>
            </div>
        </div>
    </>
);

export default function PluginsSideBar({data, pageContent, location}) {
    const [searchTerm, setSearchTerm] = React.useState("");
    const debouncedSearchTerm = useDebounce(searchTerm, 300);
    const fuse = React.useRef(null);

    const allPlugins = React.useRef([]);
    const [results, setResults] = React.useState([]);

    React.useEffect(() => {
        // update the search term in the URL
        const searchParams = new URLSearchParams(location.search);
        const query = searchParams.get("q");
        if (debouncedSearchTerm && debouncedSearchTerm !== query) {
            navigate(`?q=${debouncedSearchTerm}`, {replace: true});
        }
        if (!debouncedSearchTerm && query) {
            setSearchTerm(query);
        }
    }, [location, debouncedSearchTerm]);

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

            allPlugins.current = data.allContentJson.nodes.map(node => ({
                item: {
                    name: node.info.name,
                    summary: node.info.summary
                }
            }));
            // set results to all documents
            setResults(allPlugins.current);
        };
        loadIndex();
    }, []);

    React.useEffect(() => {
        if (!fuse.current) {
            return;
        }
        if (!debouncedSearchTerm) {
            setResults(allPlugins.current);
            return;
        }
        const results = fuse.current.search(debouncedSearchTerm);
        setResults(results);
    }, [debouncedSearchTerm]);

    React.useEffect(() => {
        // if there's pageContent then sort the results so that the current
        // plugin is first
        if (
            pageContent &&
            results.length > 2 &&
            results[0].item.name !== pageContent.info.name
        ) {
            const newResults = results.filter(
                result => result.item.name !== pageContent.info.name
            );
            setResults([
                {
                    item: {
                        name: pageContent.info.name,
                        summary: pageContent.info.summary
                    }
                },
                ...newResults
            ]);
        }
    }, [pageContent, results]);

    return (
        <>
            <nav className={styles.navDiv} aria-label="Plugin Navigation">
                <div className={styles.searchRoot}>
                    <SearchBox
                        searchTerm={searchTerm}
                        setSearchTerm={setSearchTerm}
                        results={results}
                    />
                    <ul className={styles.ulList}>
                        {pageContent ? (
                            <>
                                {results.map((result, key) => (
                                    <PluginDiv
                                        element={result.item}
                                        key={key}
                                        name={result.item.name}
                                        summary={result.item.summary}
                                        current={
                                            result.item.name ===
                                            pageContent.info.name
                                        }
                                        location={location}
                                    />
                                ))}
                            </>
                        ) : (
                            <>
                                {results.map((result, key) => (
                                    <PluginDiv
                                        element={result.item}
                                        key={key}
                                        name={result.item.name}
                                        summary={result.item.summary}
                                        location={location}
                                    />
                                ))}
                            </>
                        )}
                    </ul>
                </div>
            </nav>
        </>
    );
}
