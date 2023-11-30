import * as React from "react";
import {graphql} from "gatsby";
import PluginDiv from "../components/plugin_div.js";
import NavBar from "../components/navbar.js";
import {Footer} from "../components/footer.js";
import SearchPlugins from "../components/SearchPlugins.js";

import * as styles from "./plugins.module.scss";

export const query = graphql`
    query {
        allContentJson(sort: {info: {name: ASC}}) {
            nodes {
                info {
                    author
                    author_email
                    name
                    version
                    summary
                    license
                    home_page
                    project_url
                    package_url
                }
                urls {
                    upload_time_iso_8601(formatString: "MMM D, yyyy")
                }
            }
        }
    }
`;

const IndexPage = props => {
    const {pageContent} = props.pageContext;
    const {data} = props;

    return (
        <div>
            {pageContent ? (
                <title>{pageContent.info.name} | Manim Community</title>
            ) : (
                <title>Manim Community Plugin Library</title>
            )}
            <NavBar />
            <div className={styles.emptyDivSpace} aria-hidden={true} />
            <div className={styles.flexLayoutMain}>
                <nav className={styles.navDiv} aria-label="Plugin Navigation">
                    <div className={styles.searchRoot}>
                        <SearchPlugins />
                        <ul className={styles.ulList}>
                            {pageContent ? (
                                <>
                                    <PluginDiv element={pageContent} />
                                    {data.allContentJson.nodes.map(
                                        (element, key) => {
                                            if (
                                                pageContent.info.name ===
                                                element.info.name
                                            ) {
                                                return null;
                                            }
                                            return (
                                                <PluginDiv
                                                    element={element}
                                                    key={key}
                                                />
                                            );
                                        }
                                    )}
                                </>
                            ) : (
                                <>
                                    {data.allContentJson.nodes.map(
                                        (element, key) => (
                                            <PluginDiv
                                                element={element}
                                                key={key}
                                            />
                                        )
                                    )}
                                </>
                            )}
                        </ul>
                    </div>
                </nav>
                <main className={styles.mainDiv}>
                    {pageContent ? (
                        <>
                            <div>
                                <div
                                    className="plugin-info-div"
                                    dangerouslySetInnerHTML={{
                                        __html: pageContent.info.description
                                    }}
                                />
                            </div>
                        </>
                    ) : (
                        <div className={styles.welcomeScreen}>
                            <h1 className={styles.welcomeTitle}>
                                Welcome to the{" "}
                                <span>Manim Community Plugin Library</span>
                            </h1>
                            <div className={styles.welcomeTextDiv}>
                                <p className={styles.welcomeText}>
                                    Add functionality and extend Manim with
                                    plugins built by our amazing developer
                                    community.
                                </p>
                            </div>
                        </div>
                    )}
                </main>
            </div>
            <Footer />
        </div>
    );
};

export default IndexPage;
