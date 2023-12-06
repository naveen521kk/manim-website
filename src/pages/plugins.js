import * as React from "react";
import {graphql} from "gatsby";
import NavBar from "../components/navbar.js";
import {Footer} from "../components/footer.js";
import PluginsSideBar from "../components/plugins-sidebar.js";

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
    const {location} = props;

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
                <PluginsSideBar data={data} pageContent={pageContent} location={location}/>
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
