import * as React from "react";
import * as styles from "./plugin_div.module.scss";
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import {faPython} from "@fortawesome/free-brands-svg-icons";
import {faHome} from "@fortawesome/free-solid-svg-icons";
import {Link} from "gatsby";

export default function PluginDiv({element}) {
    let date1 = element.urls[0].upload_time_iso_8601;
    return (
        <li className={styles.liList}>
            <Link to={`/plugins/${element.info.name}`}>
                <div className={styles.pluginInfoDiv}>
                    <div className={styles.pluginTitleDiv}>
                        <h4 className={styles.pluginTitle}>
                            {element.info.name}
                        </h4>
                    </div>
                    <p className={styles.pluginDescription}>
                        {element.info.summary || "No description provided."}
                    </p>
                </div>
            </Link>
        </li>
    );
}
